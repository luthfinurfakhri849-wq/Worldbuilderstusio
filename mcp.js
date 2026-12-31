// Server MCP (Streamable HTTP, stateless) + jembatan antrean perintah ke Studio. Butuh Upstash Redis.
const crypto = require('crypto');
const TOOLS = require('./_tools.js');
const URL_ = () => process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOK = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const COOKIE = '__Host-wbs_mcp', TTL = 604800;
async function redis(...cmds) {
  const r = await fetch(URL_() + '/pipeline', { method: 'POST', headers: { Authorization: 'Bearer ' + TOK() }, body: JSON.stringify(cmds) });
  const j = await r.json();
  if (!r.ok || j.some?.(x => x.error)) throw new Error('Database antrean bermasalah');
  return j.map(x => x.result);
}
const hash = t => crypto.createHash('sha256').update(t).digest('hex');
const schema = s => !s ? { type: 'object', properties: {} } : JSON.parse(JSON.stringify(s), (k, v) => k == 'type' && typeof v == 'string' ? v.toLowerCase() : v);
const LIST = [...TOOLS, { name: 'undo_action', description: 'Batalkan satu perubahan terakhir.' }].map(t => ({
  name: t.name, description: t.description, inputSchema: schema(t.parameters),
  annotations: { readOnlyHint: t.name == 'inspect_scene', destructiveHint: t.name == 'delete_objects' } }));

async function execute(h, name, args) {
  const [alive] = await redis(['GET', 'wbs:alive:' + h]);
  if (!alive) throw new Error('Studio tidak terbuka atau tidak aktif. Buka World Builder Studio dan biarkan tetap terbuka.');
  const id = crypto.randomUUID();
  await redis(['RPUSH', 'wbs:q:' + h, JSON.stringify({ id, name, args, at: Date.now() })], ['EXPIRE', 'wbs:q:' + h, 60]);
  for (let i = 0; i < 40; i++) {
    await new Promise(r => setTimeout(r, 1000));
    const [out] = await redis(['GET', `wbs:res:${h}:${id}`]);
    if (out) return JSON.parse(out);
  }
  throw new Error('Studio belum menjawab. Periksa scene dengan inspect_scene sebelum mengulang.');
}

module.exports = async (req, res) => {
  const send = (s, o) => { res.statusCode = s; res.setHeader('Cache-Control', 'no-store'); if (o === undefined) return res.end(); res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(o)); };
  try {
    const token = new URL(req.url, 'http://x').searchParams.get('t') || /^Bearer (\S+)$/i.exec(req.headers.authorization || '')?.[1];
    // klien AI berbasis web memakai token, bukan cookie, jadi CORS aman dibuka untuk jalur itu
    if (req.method == 'OPTIONS' || token) {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, Mcp-Session-Id, Mcp-Protocol-Version');
      res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
      if (req.method == 'OPTIONS') return send(204);
    }
    if (req.method != 'POST') return send(405, { error: 'Gunakan POST' });
    if (!URL_() || !TOK()) return send(500, { error: 'Database Upstash Redis belum dihubungkan di Vercel' });
    const b = typeof req.body == 'string' ? JSON.parse(req.body) : req.body || {};
    if (JSON.stringify(b).length > 200000) return send(413, { error: 'Terlalu besar' });

    if (token) { // sisi klien AI
      const h = hash(token), [ok, n] = await redis(['GET', 'wbs:tok:' + h], ['INCR', 'wbs:rl:' + h]);
      if (!ok) return send(401, { error: 'Token tidak berlaku. Hubungkan ulang dari Studio.' });
      if (n == 1) await redis(['EXPIRE', 'wbs:rl:' + h, 60]);
      if (n > 60) return send(429, { error: 'Terlalu banyak permintaan' });
      const { id, method, params } = b;
      if (id === undefined) return send(202);
      const reply = result => send(200, { jsonrpc: '2.0', id, result });
      if (method == 'initialize') return reply({ protocolVersion: params?.protocolVersion || '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'world-builder-studio', version: '1.0.0' } });
      if (method == 'ping') return reply({});
      if (method == 'tools/list') return reply({ tools: LIST });
      if (method == 'tools/call') {
        if (!LIST.some(t => t.name == params?.name)) return send(200, { jsonrpc: '2.0', id, error: { code: -32602, message: 'Tool tidak dikenal' } });
        let out; try { out = await execute(h, params.name, params.arguments || {}); } catch (e) { out = { error: e.message }; }
        return reply({ content: [{ type: 'text', text: JSON.stringify(out) }], isError: !!out.error });
      }
      return send(200, { jsonrpc: '2.0', id, error: { code: -32601, message: 'Metode tidak didukung' } });
    }

    // sisi Studio: hanya dari origin yang sama
    const origin = req.headers.origin;
    if (!origin || new URL(origin).host != req.headers.host || !/application\/json/.test(req.headers['content-type'] || '')) return send(403, { error: 'Ditolak' });
    const mine = (req.headers.cookie || '').split(/;\s*/).find(c => c.startsWith(COOKIE + '='))?.slice(COOKIE.length + 1);
    const cookie = (v, age) => res.setHeader('Set-Cookie', `${COOKIE}=${v}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${age}`);
    const forget = t => redis(['DEL', 'wbs:tok:' + hash(t), 'wbs:q:' + hash(t), 'wbs:alive:' + hash(t)]);
    if (b.action == 'connect') {
      if (mine) await forget(mine);
      const t = crypto.randomBytes(32).toString('base64url');
      await redis(['SET', 'wbs:tok:' + hash(t), 1, 'EX', TTL]); cookie(t, TTL);
      return send(200, { url: `https://${req.headers.host}/api/mcp?t=${t}` });
    }
    if (b.action == 'revoke') { if (mine) await forget(mine); cookie('', 0); return send(200, { connected: false }); }
    if (!mine) return send(401, { error: 'Belum terhubung' });
    const h = hash(mine);
    if (b.action == 'result') { await redis(['SET', `wbs:res:${h}:${String(b.id).slice(0, 40)}`, JSON.stringify(b.result), 'EX', 90]); return send(200, {}); }
    const [ok, , raw] = await redis(['GET', 'wbs:tok:' + h], ['SET', 'wbs:alive:' + h, 1, 'EX', 15], ['LPOP', 'wbs:q:' + h]);
    if (!ok) return send(401, { error: 'Sesi berakhir' });
    const cmd = raw ? JSON.parse(raw) : null;
    send(200, { command: cmd && Date.now() - cmd.at < 35000 ? cmd : null });
  } catch (e) { send(500, { error: 'Kesalahan server MCP' }); }
};
