World Builder Studio

- Script dijalankan di browser; belum tentu cocok dengan Roblox.
- Kode diekspor ke folder scripts/*.lua. Saat impor, kode dibaca dari project.json.
- Penanda error: nomor baris merah di editor.
- Jalankan lewat server web (mis. Netlify), perlu internet untuk memuat library saat pertama kali.

Lua: script.Parent punya Color, Material, Transparency, Opacity, Position, Rotation, Scale, Visible, CastShadow.
Method: Animate (posisi/ukuran tujuan), Move (geser relatif), Rotate (derajat relatif), Scale (pengali), Stop, PlayAnimation.
Event: OnStart, OnClick, OnUpdate, OnStop, OnAnimationComplete. OnTouch belum ada.
Script dan LocalScript berjalan sama (belum ada server/client). Runtime: Fengari (Lua 5.3), dimuat dari CDN.


Grafis (baru):
- Bloom: pilih part, geser "Cahaya (bloom)" di Properti, atau pakai material Neon.
- Pantulan: pilih part Block, centang "Cermin (sisi atas)". Maksimal 2 cermin aktif.
- Panel "Grafis" (bawah layar): nyala/mati bloom, kekuatan, radius, kualitas pantulan.

Material PBR (baru): pilih part > Properti > "Material PBR".
- Preset, metalness, roughness, tiling, serta impor albedo/normal/roughness/metalness/AO (diperkecil ke 512px).
- Normal map memakai format OpenGL (Y+). AO tidak mengikuti slider Tiling.
- Tekstur impor tersimpan di proyek dan ZIP. Sinkron cloud bisa gagal bila proyek terlalu besar (batas Firestore 1 MB per dokumen).

Kontrol dari AI lewat MCP:
1. Vercel > proyek > Storage > buat Upstash Redis > Connect ke proyek, lalu Redeploy.
2. Studio > tombol panah > Hubungkan. Salin URL.
3. Tambahkan URL di klien AI yang mendukung MCP jarak jauh (Streamable HTTP), autentikasi "No Authentication". Token juga bisa dikirim lewat header Authorization: Bearer.
4. Studio harus tetap terbuka dan aktif.
Klien yang mewajibkan OAuth belum didukung.
Tool: inspect_scene, create_model, create_prefab, update_objects, delete_objects, animate_object, undo_action.

================================================
CHANGELOG v20 — ULTIMATE TOOLBOX & FX ENGINE PRO
================================================
1) GRAFIS PRO (panel kiri-bawah) — 10 fitur rendering:
   • Noise Prosedural: bump / roughness / warna, terapkan ke pilihan
   • Lampu Praktikal: Softbox (RectAreaLight), lampu jaring/jarak/warna,
     kedip api, redup matahari; node baru: Softbox, Uap Panas, Berkas Cahaya
   • Bump Mapping: slider "Bump skala" di Material (PBR tersimpan di proyek)
   • Instance Scattering: sebar 4-400 instance dari pilihan (turun-ke-tanah,
     variasi skala/putar/seed), tombol Sebar / Hapus sebaran
   • Roughness Variation: mode rough pada Noise Prosedural
   • Permukaan Air: normal map bergelombang animasi untuk semua material Air
   • Depth of Field: fokus ke pilihan, bukaan, blur maks (WebGL2)
   • Color Grade: exposure/kontras/saturasi/suhu/vignette/grain + 6 preset
   • Preset kualitas: Hemat / Seimbang / Tinggi / Ultra
   • Uap & berkas cahaya volumetrik pada model lampu
2) TOOLBOX PRO: 74 model 3D — Karakter, Kendaraan, Bangunan, Environment,
   Furniture, Infrastruktur, Lampu. Pencarian, filter kategori, favorit (bintang),
   Terakhir dipakai, thumbnail 3D, pratinjau 3D berputar (ikon mata), drag & drop
   ke scene, satu-klik masuk, indikator muat.
3) 1× CLICK: tombol di kiri "Pilih" pada toolbar. ON (hijau) -> sentuh objek
   terpilih lalu geser: ghost biru mengikuti jari/mouse, lepas = duplikat
   permanen (bisa langsung diulang). Mendukung sentuh + mouse, undo/redo,
   menjaga hierarchy, material, dan transform.
4) AI/MCP: tool baru list_models; create_prefab kini memakai 74 model Toolbox.
Catatan: fitur API/MCP cloud (api/) hanya aktif saat di-host di Vercel;
hosting statis tetap berjalan normal tanpa panel MCP cloud.

IMPOR MODEL ROBLOX (Toolbox > ID model > Get)
1. create.roblox.com > Credentials > buat API key, izin legacy-asset:manage.
2. Vercel > Settings > Environment Variables > ROBLOX_API_KEY = key tadi, lalu Redeploy (Node 22).
- Hanya jalan di Vercel. Hanya aset yang boleh diakses akun pemilik key.
- Script, decal, terrain tidak diimpor. Union tampil sebagai kotak.
- Model Roblox bisa dipilih, dipindah, diputar; tidak bisa diduplikat atau dihapus (Undo masih bisa).
