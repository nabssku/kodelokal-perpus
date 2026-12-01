# Pustaka Lokal — Sistem Manajemen Perpustakaan

Aplikasi perpustakaan untuk `perpus.kodelokal.store`: katalog publik, peminjaman/pengembalian,
anggota, stok, dan denda. Dashboard petugas dilindungi SSO KodeLokal.

Stack: Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Neon Postgres (`pg`) · SSO KodeLokal (`jose`).

## Menjalankan lokal

```bash
npm install
cp .env.example .env.local   # isi DATABASE_URL, SESSION_SECRET, DEMO_MODE
npm run seed                 # buat tabel + 18 buku, 10 anggota, 13 peminjaman demo
npm run dev                  # http://localhost:3000
```

`npm run seed` idempoten untuk data demo: tabel dibuat bila belum ada, lalu isi demo di-reset.
**Jangan jalankan seed di database produksi berisi data nyata** — perintah itu mengosongkan tabel.

## Environment

| Variabel | Keterangan |
|---|---|
| `DATABASE_URL` | Connection string Neon database `perpus` |
| `NEXT_PUBLIC_SITE_URL` | `https://perpus.kodelokal.store` |
| `SSO_ISSUER`, `SSO_DISCOVERY_URL` | Endpoint SSO KodeLokal |
| `SSO_CLIENT_ID`, `SSO_CLIENT_SECRET` | Dari admin SSO (belum terdaftar per 1 Des 2026) |
| `SSO_REDIRECT_URI` | `https://perpus.kodelokal.store/api/auth/callback/kodelokal` |
| `SESSION_SECRET` | Acak ≥32 karakter, beda per app |
| `SESSION_COOKIE_PREFIX` | `perpus` |
| `DEMO_MODE` | `1` = dashboard terbuka dengan data demo; set `0` setelah SSO aktif |

Tanpa `DATABASE_URL`, halaman publik memakai data demo dari `src/lib/demo.ts`.
Dengan `DATABASE_URL`, semua halaman membaca Neon; query yang gagal jatuh ke data demo
dan menulis pesan ke log server.

## Rute

| Rute | Akses | Isi |
|---|---|---|
| `/` | Publik | Beranda, statistik, koleksi pilihan |
| `/katalog` | Publik | Pencarian + filter kategori |
| `/katalog/[slug]` | Publik | Detail buku, JSON-LD `Book` |
| `/tentang` | Publik | Aturan pinjam & denda |
| `/dashboard` | SSO | Ringkasan operasional |
| `/dashboard/buku` | SSO | CRUD buku + stok |
| `/dashboard/anggota` | SSO | Anggota + status |
| `/dashboard/peminjaman` | SSO | Catat pinjam, kembalikan |
| `/dashboard/denda` | SSO | Denda + tandai lunas |
| `/sitemap.xml`, `/robots.txt` | Publik | SEO (dashboard di-disallow) |
| `/api/auth/*` | — | Login, callback, session, logout SSO |

## Struktur data

`books`, `members`, `loans` (lihat `PRD.md` §6). Skema dibuat oleh `scripts/seed.mjs`.
Mutasi stok memakai transaksi dan `SELECT … FOR UPDATE`.

## SSO

Kode integrasi disalin dari `sso-kit/` (root folder sprint). Dashboard dilindungi `src/proxy.ts`.
Hak akses memakai `app_role` dari SSO. Tombol **Masuk** mengarah ke `/api/auth/login?returnTo=/dashboard`.
Status: **kode siap, client belum terdaftar** — `DEMO_MODE=1` menjaga dashboard bisa dinilai.

## SEO / SMO

- Metadata per halaman + canonical.
- `app/sitemap.ts` (beranda, katalog, tentang, semua buku), `app/robots.ts`.
- JSON-LD: `SoftwareApplication` di root, `Book` di detail.
- OG/Twitter card `public/og.png` 1200×630.

## Antislop

`npx antislop-ai` v4.0.1 adalah installer skill interaktif (butuh TTY), bukan linter.
Aturan dibaca dari `antislop/` di folder sprint dan diterapkan manual saat membangun
(lihat `DESIGN.md` §7).

## Deploy

Target Vercel project `fs-kodelokal-perpus`, domain `perpus.kodelokal.store` (sudah terpasang).
Env diatur di project Vercel, bukan di repo.