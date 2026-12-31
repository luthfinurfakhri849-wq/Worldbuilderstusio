// Proxy + pembaca model Roblox. Perlu env ROBLOX_API_KEY (Open Cloud, scope legacy-asset:manage).
const zlib = require('zlib');
const MAX = 2000; // batas part per model

function lz4(src, size) {
  const out = Buffer.alloc(size); let i = 0, o = 0;
  const len = n => { if (n === 15) { let b; do { b = src[i++]; n += b; } while (b === 255); } return n; };
  while (i < src.length) {
    const t = src[i++], lit = len(t >> 4);
    src.copy(out, o, i, i + lit); i += lit; o += lit;
    if (i >= src.length) break;
    const off = src.readUInt16LE(i); i += 2;
    const m = len(t & 15) + 4;
    for (let k = 0; k < m; k++, o++) out[o] = out[o - off];
  }
  return out;
}

function parseRbxm(buf) {
  if (buf.subarray(0, 8).toString() !== '<roblox!') throw new Error('Format file bukan model biner Roblox (mungkin bukan aset Model).');
  const classes = {}, inst = {}, parent = {};
  let p = 32;
  while (p + 16 <= buf.length) {
    const name = buf.toString('latin1', p, p + 4), c = buf.readUInt32LE(p + 4), u = buf.readUInt32LE(p + 8);
    p += 16;
    if (u > 64e6) throw new Error('Model terlalu besar.');
    let d = buf.subarray(p, p + (c || u)); p += c || u;
    if (c) {
      if (d.readUInt32LE(0) === 0xFD2FB528) {
        if (!zlib.zstdDecompressSync) throw new Error('Server perlu Node 22 atau lebih baru.');
        d = zlib.zstdDecompressSync(d, { maxOutputLength: u });
      } else d = lz4(d, u);
    }
    if (name === 'END\0') break;
    let q = 0;
    const u8 = () => d[q++];
    const u32 = () => { const v = d.readUInt32LE(q); q += 4; return v; };
    const str = () => { const n = u32(), s = d.toString('utf8', q, q + n); q += n; return s; };
    const words = n => { const a = []; for (let i = 0; i < n; i++) a.push(((d[q + i] << 24) | (d[q + n + i] << 16) | (d[q + 2 * n + i] << 8) | d[q + 3 * n + i]) >>> 0); q += 4 * n; return a; };
    const zig = v => (v >>> 1) ^ -(v & 1);
    const floats = n => { const t = Buffer.alloc(4); return words(n).map(v => { t.writeUInt32BE(((v >>> 1) | (v << 31)) >>> 0); return t.readFloatBE(); }); };
    const vec3 = n => { const x = floats(n), y = floats(n), z = floats(n); return x.map((v, i) => [v, y[i], z[i]]); };
    const refs = n => { let s = 0; return words(n).map(v => (s += zig(v))); };
    if (name === 'INST') {
      const ci = u32(), cls = str(); u8(); const n = u32();
      classes[ci] = refs(n).map(r => (inst[r] = { cls, ref: r }));
    } else if (name === 'PROP') {
      const list = classes[u32()]; if (!list) continue;
      const prop = str(), type = u8(), n = list.length;
      let v = null;
      if (type === 0x01) v = list.map(() => str());
      else if (type === 0x04) v = floats(n);
      else if (type === 0x0B || type === 0x12) v = words(n);
      else if (type === 0x0E) v = vec3(n);
      else if (type === 0x0C) v = vec3(n);
      else if (type === 0x1A) v = list.map((_, i) => [d[q + i] / 255, d[q + n + i] / 255, d[q + 2 * n + i] / 255]);
      else if (type === 0x10) {
        const axis = k => { const a = [0, 0, 0]; a[k % 3] = k < 3 ? 1 : -1; return a; };
        const rot = list.map(() => {
          const id = u8();
          if (!id) { const m = []; for (let i = 0; i < 9; i++, q += 4) m.push(d.readFloatLE(q)); return m; }
          const x = axis(Math.floor((id - 1) / 6)), y = axis((id - 1) % 6);
          const z = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]];
          return [x[0], y[0], z[0], x[1], y[1], z[1], x[2], y[2], z[2]];
        });
        const pos = vec3(n);
        v = rot.map((r, i) => ({ r, p: pos[i] }));
      }
      if (v) list.forEach((o, i) => (o[prop] = v[i]));
    } else if (name === 'PRNT') {
      u8(); const n = u32(), kids = refs(n), pars = refs(n);
      kids.forEach((k, i) => (parent[k] = pars[i]));
    }
  }
  return { inst, parent };
}

const idOf = s => (typeof s === 'string' && !s.startsWith('rbxasset:') && (s.match(/(\d+)\D*$/) || [])[1]) || undefined;

function toModel({ inst, parent }) {
  const all = Object.values(inst), special = {};
  all.filter(o => o.cls === 'SpecialMesh').forEach(m => (special[parent[m.ref]] = m));
  const solid = all.filter(o => o.CFrame && o.size && o.cls !== 'Terrain');
  const parts = solid.slice(0, MAX).map(o => {
    const sm = special[o.ref], a = o.Transparency || 0;
    const part = {
      name: o.Name || o.cls, cls: o.cls, p: o.CFrame.p, r: o.CFrame.r, s: o.size,
      color: o.Color3uint8 || o.Color || [0.64, 0.64, 0.64], alpha: a, mat: o.Material || 256,
      shape: o.cls === 'WedgePart' ? 3 : o.cls === 'CornerWedgePart' ? 4 : o.shape === undefined ? 1 : o.shape,
      mesh: idOf(o.MeshId || o.MeshID), tex: idOf(o.TextureID)
    };
    if (sm) {
      if (sm.MeshType === 5) { part.mesh = idOf(sm.MeshId); part.scale = sm.Scale || [1, 1, 1]; }
      else if (sm.MeshType === 3 || sm.MeshType === 0) part.shape = 0;
      part.tex = idOf(sm.TextureId); part.offset = sm.Offset;
    }
    return part;
  }).filter(x => x.alpha < 0.999);
  const root = all.find(o => o.cls === 'Model' && !inst[parent[o.ref]]);
  return { name: root && root.Name, parts, skipped: Math.max(0, solid.length - MAX), unions: parts.filter(x => x.cls === 'UnionOperation').length };
}

async function download(id, key) {
  const r = await fetch('https://apis.roblox.com/asset-delivery-api/v1/assetId/' + id, { headers: { 'x-api-key': key } });
  const j = await r.json().catch(() => ({}));
  if (!j.location) {
    const why = (j.errors && j.errors[0] && j.errors[0].message) || j.message || 'HTTP ' + r.status;
    throw new Error('Roblox menolak ID ' + id + ': ' + why);
  }
  const f = await fetch(j.location);
  if (!f.ok) throw new Error('Gagal mengunduh aset ' + id);
  let b = Buffer.from(await f.arrayBuffer());
  if (b[0] === 0x1f && b[1] === 0x8b) b = zlib.gunzipSync(b);
  return { b, type: j.assetTypeId };
}

module.exports = async (req, res) => {
  const fail = (code, error) => res.status(code).json({ error });
  const site = req.headers['sec-fetch-site'];
  if (site && site !== 'same-origin') return fail(403, 'Hanya untuk studio ini.');
  const key = process.env.ROBLOX_API_KEY;
  if (!key) return fail(500, 'ROBLOX_API_KEY belum diisi di Vercel.');
  const { id, raw } = req.query, want = String(raw || id || '');
  if (!/^\d{1,20}$/.test(want)) return fail(400, 'ID harus angka.');
  try {
    let { b, type } = await download(want, key);
    if (raw) {
      // ID tekstur kadang berupa Decal (XML) yang menunjuk ke gambar
      const head = b.toString('latin1', 0, 8);
      if (head.startsWith('<roblox') ) {
        const inner = b.toString('latin1').match(/<url>[^<]*?(\d+)<\/url>/);
        if (inner) b = (await download(inner[1], key)).b;
      }
      if (b.length > 4.4e6) return fail(413, 'Aset terlalu besar.');
      res.setHeader('Content-Type', 'application/octet-stream');
      return res.status(200).send(b);
    }
    const model = toModel(parseRbxm(b));
    if (!model.parts.length) return fail(422, 'Aset ini tidak berisi part (tipe aset ' + type + ').');
    return res.status(200).json(model);
  } catch (e) { return fail(502, e.message); }
};
module.exports.parseRbxm = parseRbxm;
module.exports.toModel = toModel;
module.exports.lz4 = lz4;
