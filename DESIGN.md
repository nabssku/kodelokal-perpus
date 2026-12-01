# DESIGN — Pustaka Lokal

Arah: **meja referensi perpustakaan** — tenang, terstruktur, banyak garis tipis dan angka mono,
bukan dashboard SaaS generik. Acuan warna/font dari `BRAND.md` KodeLokal.

## 1. Prinsip

1. Rak dulu, hiasan belakangan: tipografi dan grid membentuk hierarki; tidak ada ilustrasi dekoratif.
2. Angka selalu mono (JetBrains Mono), teks selalu Plus Jakarta Sans.
3. Satu aksen per layar. Biru untuk navigasi/aksi utama, oranye hanya untuk keterlambatan/denda.
4. Garis lebih penting daripada bayangan. Bayangan hanya untuk objek yang memang "diangkat" (sampul).
5. Cover buku digambar dengan CSS (gradien per kategori + tipografi), tanpa gambar eksternal.

## 2. Token

| Peran | Nilai |
|---|---|
| Kanvas | `#fafbfd` |
| Permukaan | `#ffffff` |
| Elevasi | `#f5f9fd` / `#edf5fc` |
| Garis | `#dce8f3` (halus), `#c2d7ea` (kuat) |
| Teks | `#102a43` / `#486581` / `#627d98` |
| Aksi | `#1d6fa8` (hover `#175a89`) |
| Aksen/denda | `#ea6c1f` / `#c95511` |
| Status | hijau `#eefaf2/#1c6b3d`, kuning `#fdf6e9/#8a5a09`, merah `#fdf0ee/#a33422` |
| Radius | 3/6/10/16 px — input & tombol 6 px, kartu 10 px, blok CTA 16 px |
| Font | Plus Jakarta Sans (400–800), JetBrains Mono (400–500) |

## 3. Tata letak

- `wrap`: maksimum 1180 px, padding 20 px (mobile) / 32 px (desktop).
- Beranda: hero asimetris 2 kolom (teks + komposisi sampul), strip statistik 4 kolom, grid 6 sampul, alur 3 langkah, daftar fitur, blok CTA navy.
- Katalog: sidebar filter 220 px + grid 2/3/4 kolom.
- Dashboard: sidebar 232 px (desktop) / nav horizontal scroll (mobile), konten maksimal lebar penuh dengan padding 16–32 px.
- Breakpoint: 640 / 768 / 1024 / 1280 px.

## 4. Komponen

- `.btn` varian primary (biru), accent (oranye), ghost (garis); tinggi 42 px, 34 px versi kecil.
- `.field` tinggi 42 px, fokus outline 2 px biru.
- `.badge` mono 11 px; varian ok/warn/danger untuk status.
- `.table`: header mono uppercase 11 px, baris 12 px padding, garis bawah 1 px.
- `BookCover`: rasio 3:4, gradien per kategori, spine bergaris, label rak.
- Notice: strip pesan sukses/error di atas konten dashboard.

## 5. Gerak

Hanya dua: hover sampul naik 4 px (200 ms) dan transisi warna tombol 150 ms.
`prefers-reduced-motion` mematikan keduanya. Tidak ada animasi masuk otomatis.

## 6. Aksesibilitas

- Kontras teks minimal 4.5:1 terhadap latar (token di atas sudah dicek).
- Fokus terlihat di semua elemen interaktif.
- Form selalu punya `<label>`; tombol ikon punya `aria-label`.
- Tabel memakai `<th>`; status tidak hanya dibedakan warna (ada teks).
- Struktur heading satu `h1` per halaman.

## 7. Antislop (v4.0.1)

Diterapkan mode *during*: tanpa gradien biru-ungu, tanpa glassmorphism berlapis, tanpa pill di semua elemen,
tanpa shadow lembut di semua kartu, tanpa statistik karangan (angka berasal dari database/seed),
copywriting konkret (tidak "revolusioner", "seamless"). Installer `npx antislop-ai` butuh TTY;
aturan dibaca dari folder `antislop/` dan diterapkan manual.