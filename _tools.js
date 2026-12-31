// Skema tool MCP (awalan _ agar tidak menjadi endpoint Vercel)
const S = o => ({ type: 'STRING', ...o }), N = { type: 'NUMBER' }, VEC = { type: 'ARRAY', items: N }, A = items => ({ type: 'ARRAY', items });
const O = (properties, required) => ({ type: 'OBJECT', properties, required });
const LOOK = { color: S({ description: '#rrggbb' }), material: S({ description: 'nama Bahan' }), glow: N, transparency: { type: 'NUMBER', description: '0 = padat (default), maks 0.85' }, roughness: N, metalness: N };
const TOOLS = [
  { name: 'inspect_scene', description: 'Baca daftar objek di scene (id, nama, tipe, posisi).' },
  { name: 'create_model', description: 'Buat model dari bentuk dasar. positions = titik tiap salinan. Posisi part relatif ke titik model; y=0 adalah tanah.',
    parameters: O({ name: S(), positions: A(VEC), parts: A(O({ name: S(), shape: S(), position: VEC, size: VEC, rotation: VEC, ...LOOK }, ['shape', 'position', 'size'])) }, ['name', 'positions', 'parts']) },
  { name: 'update_objects', description: 'Ubah objek. rotation dalam derajat. only = hanya part yang namanya mengandung teks ini.',
    parameters: O({ ids: A(S()), position: VEC, rotation: VEC, scale: N, only: S(), ...LOOK }, ['ids']) },
  { name: 'delete_objects', description: 'Hapus objek (pengguna diminta konfirmasi).', parameters: O({ ids: A(S()) }, ['ids']) },
  { name: 'create_prefab', description: 'Model 3D detail siap pakai. Utamakan ini untuk mobil, rumah, pohon, karakter, gunung, gedung.',
    parameters: O({ kind: S({ enum: ['mobil', 'rumah', 'pohon', 'karakter', 'gunung', 'gedung'] }), positions: A(VEC), color: S(), scale: N }, ['kind', 'positions']) },
  { name: 'animate_object', description: 'Animasi keyframe. position = offset dari posisi awal, rotation = offset derajat, scale = pengali.',
    parameters: O({ id: S(), duration: N, loop: { type: 'BOOLEAN' }, keys: A(O({ t: N, position: VEC, rotation: VEC, scale: VEC }, ['t'])) }, ['id', 'duration', 'keys']) }
];
module.exports = TOOLS;
