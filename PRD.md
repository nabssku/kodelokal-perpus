# PRD — Pustaka Lokal (Sistem Manajemen Perpustakaan)

Produk: `perpus.kodelokal.store` · Pemilik: KodeLokal · Builder: Dimas (Backend)

## 1. Masalah

Perpustakaan sekolah, kampus, dan ruang baca komunitas masih mencatat peminjaman di buku tulis atau spreadsheet. Akibatnya:

- Stok di catatan tidak sama dengan buku di rak.
- Tenggat kembali mudah terlewat karena tidak ada pengingat visual.
- Denda dihitung ulang manual dan sering salah.
- Riwayat anggota tidak bisa ditelusuri saat buku hilang.

## 2. Tujuan

1. Katalog publik yang bisa ditelusuri tanpa login.
2. Pencatatan peminjaman/pengembalian yang mengubah stok secara otomatis.
3. Perhitungan denda yang konsisten (Rp1.000/hari/buku).
4. Dashboard petugas di balik SSO KodeLokal.
5. Data demo realistis agar produk bisa dinilai tanpa input manual.

## 3. Pengguna

| Persona | Kebutuhan | Akses |
|---|---|---|
| Pengunjung | Cari buku, cek ketersediaan, baca sinopsis | Publik |
| Petugas perpustakaan | Catat pinjam/kembali, kelola anggota & stok, tandai denda lunas | Dashboard + SSO (`app_role: admin/member`) |
| Admin KodeLokal | Melihat operasional dan data | Dashboard + SSO |

## 4. Ruang lingkup (MVP)

### Publik
- Beranda: ringkasan stok, koleksi pilihan, alur peminjaman.
- Katalog: pencarian judul/penulis/ISBN, filter kategori, status ketersediaan.
- Detail buku: sinopsis, rak, ISBN, stok, tautan peminjaman.
- Halaman tentang: aturan pinjam dan denda.

### Dashboard (SSO)
- Ringkasan: judul, salinan, dipinjam, terlambat, denda berjalan, jatuh tempo terdekat.
- Buku: daftar + tambah buku + tambah/kurangi stok.
- Anggota: daftar, pencarian, tambah anggota, aktif/nonaktif.
- Peminjaman: catat pinjam (buku + anggota + masa pinjam), kembalikan, filter status.
- Denda: daftar keterlambatan, total belum dibayar, tandai lunas.

## 5. Aturan bisnis

- Masa pinjam bawaan 7 hari (1–30 hari saat mencatat).
- Denda Rp1.000 × hari terlambat × buku; berhenti saat buku kembali.
- Stok tersedia tidak boleh negatif; peminjaman ditolak bila stok 0.
- Anggota nonaktif tidak bisa meminjam.
- Pengembalian menambah stok maksimal sampai `stock_total`.
- Buku yang masih dipinjam tidak bisa dihapus (FK restrict).

## 6. Model data (Neon Postgres, database `perpus`)

```
books(id, slug unique, title, author, isbn, category, year,
      stock_total, stock_available, synopsis, shelf, created_at)
members(id, code unique, name, email, phone, joined_at, status, created_at)
loans(id, book_id→books, member_id→members, borrowed_at, due_at,
      returned_at, fine_paid, status, created_at)
```

## 7. Non-fungsional

- Next.js 16 App Router + TypeScript, render dinamis untuk halaman data.
- Responsif 360 px – 1440 px.
- SEO: metadata per halaman, sitemap, robots, JSON-LD `SoftwareApplication` + `Book`.
- OG/Twitter card 1200×630.
- Aksesibilitas: kontras AA, fokus terlihat, label form, navigasi keyboard.
- Mutasi stok memakai transaksi (`BEGIN … FOR UPDATE`) agar tidak balapan.

## 8. Di luar lingkup

- Reservasi/antrian buku, notifikasi WhatsApp/email, barcode scanner, denda pembayaran online, multi-cabang.
- Upload cover gambar (cover dibuat dari tipografi/CSS).

## 9. Ukuran keberhasilan

- Petugas bisa mencatat pinjam + kembali < 30 detik.
- Tidak ada stok negatif setelah 100 transaksi uji.
- Semua halaman publik punya metadata dan tampil baik di 360 px.