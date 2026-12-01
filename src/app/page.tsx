import Link from "next/link";
import { BookCover } from "@/components/book-cover";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { demoMode } from "@/lib/auth";
import { nomor } from "@/lib/format";
import { getBooks, getCategories, getStats } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [stats, featured, categories] = await Promise.all([
    getStats(),
    getBooks({ limit: 6 }),
    getCategories(),
  ]);
  const demo = demoMode();
  const dashboardHref = demo ? "/dashboard" : "/api/auth/login?returnTo=/dashboard";

  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-line">
          <div className="wrap grid gap-14 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="eyebrow">Sistem manajemen perpustakaan</p>
              <h1 className="mt-4 max-w-[15ch] text-[40px] leading-[1.03] font-extrabold tracking-[-0.035em] sm:text-[54px] lg:text-[62px]">
                Katalog rapi, pinjam <span className="text-blue-deep">tanpa ribet.</span>
              </h1>
              <p className="mt-6 max-w-[46ch] text-[15.5px] leading-relaxed text-ink-2">
                Satu tempat untuk koleksi, anggota, peminjaman, pengembalian, dan denda.
                Dibuat untuk perpustakaan sekolah, kampus, dan ruang baca komunitas.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/katalog" className="btn btn-primary h-11 px-5">
                  Jelajahi katalog
                  <span aria-hidden>→</span>
                </Link>
                <a href={dashboardHref} className="btn btn-ghost h-11 px-5">
                  Lihat dashboard
                </a>
              </div>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-3">
                {nomor(stats.titles)} judul · {nomor(stats.copies)} salinan · {nomor(stats.members)} anggota aktif
              </p>
            </div>

            {/* Komposisi sampul + kartu data */}
            <div className="relative mx-auto w-full max-w-[440px]" aria-hidden>
              <div className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-subtle" />
              <div className="relative grid grid-cols-2 gap-4">
                {featured.slice(0, 2).map((book, i) => (
                  <div
                    key={book.id}
                    className={i === 0 ? "translate-y-5 -rotate-[3deg]" : "-translate-y-3 rotate-[2.5deg]"}
                  >
                    <BookCover book={book} className="shadow-[0_18px_40px_-24px_rgba(16,42,67,0.55)]" />
                  </div>
                ))}
              </div>
              <div className="card absolute -bottom-7 left-1/2 w-[240px] -translate-x-1/2 bg-surface/95 p-4 shadow-[0_20px_50px_-30px_rgba(16,42,67,0.6)] backdrop-blur-sm">
                <p className="eyebrow">Hari ini</p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-mono text-[28px] font-medium leading-none">{stats.active}</span>
                  <span className="text-[12px] text-ink-2">sedang dipinjam</span>
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-subtle">
                  <div
                    className="h-full bg-orange"
                    style={{ width: `${Math.min(100, stats.overdue * 14 + 22)}%` }}
                  />
                </div>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3">
                  {stats.overdue} terlambat · denda {stats.fines ? `Rp${nomor(stats.fines)}` : "nihil"}
                </p>
              </div>
            </div>
          </div>

          {/* Stat strip */}
          <div className="border-t border-line bg-surface">
            <div className="wrap grid grid-cols-2 divide-line sm:grid-cols-4 sm:divide-x">
              {[
                ["Judul", stats.titles, "dalam katalog"],
                ["Salinan", stats.copies, "siap dipinjam"],
                ["Anggota", stats.members, "terdaftar aktif"],
                ["Dipinjam", stats.active, "hari ini"],
              ].map(([label, value, note]) => (
                <div key={String(label)} className="border-b border-line px-1 py-5 sm:border-b-0 sm:px-5 first:pl-0">
                  <p className="eyebrow">{label}</p>
                  <p className="mt-1 font-mono text-[26px] leading-none tracking-tight">{nomor(Number(value))}</p>
                  <p className="mt-1 text-[11.5px] text-ink-3">{note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Koleksi pilihan */}
        <section className="wrap py-20">
          <div className="section-rule mb-8">
            <div>
              <p className="eyebrow">Rak pilihan</p>
              <h2 className="mt-2 text-[26px] font-bold tracking-tight sm:text-[32px]">Sedang banyak dibaca</h2>
            </div>
            <Link href="/katalog" className="shrink-0 text-[13px] font-semibold text-blue-deep hover:underline">
              Semua {stats.titles} judul →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-6">
            {featured.map((book) => (
              <Link key={book.id} href={`/katalog/${book.slug}`} className="group">
                <BookCover book={book} className="transition-transform duration-200 group-hover:-translate-y-1" />
                <p className="mt-3 text-[13px] font-semibold leading-snug group-hover:text-blue-deep">{book.title}</p>
                <p className="mt-0.5 text-[11.5px] text-ink-3">{book.author}</p>
                <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3">
                  {book.stock_available > 0 ? `${book.stock_available} tersedia` : "habis dipinjam"}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Alur */}
        <section id="alur" className="border-y border-line bg-surface">
          <div className="wrap py-20">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="eyebrow">Alur peminjaman</p>
                <h2 className="mt-3 text-[30px] font-bold leading-tight tracking-tight sm:text-[38px]">
                  Dari rak ke tas, <br className="hidden sm:block" />
                  dalam tiga langkah.
                </h2>
                <p className="mt-4 max-w-[38ch] text-[14.5px] leading-relaxed text-ink-2">
                  Petugas mencatat, sistem menghitung tenggat dan denda. Tidak ada lagi
                  kartu yang hilang atau catatan yang dobel.
                </p>
                <a href={dashboardHref} className="btn btn-accent mt-7">
                  Coba dashboard demo
                </a>
              </div>
              <ol className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-3">
                {[
                  ["01", "Cari & pilih", "Telusuri katalog berdasarkan judul, penulis, atau kategori. Stok terlihat langsung."],
                  ["02", "Catat pinjam", "Pilih anggota, tentukan tenggat tujuh hari. Stok berkurang otomatis."],
                  ["03", "Kembalikan", "Satu klik menandai kembali. Kalau lewat tenggat, denda dihitung per hari."],
                ].map(([no, title, text]) => (
                  <li key={no} className="bg-surface p-6">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-orange">{no}</span>
                    <h3 className="mt-3 text-[15.5px] font-bold">{title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-ink-2">{text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Fitur */}
        <section className="wrap py-20">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="eyebrow">Isi sistem</p>
              <h2 className="mt-3 max-w-[16ch] text-[30px] font-bold leading-tight tracking-tight sm:text-[38px]">
                Yang biasanya dicatat di buku tulis, sekarang satu tempat.
              </h2>
              <p className="mt-4 max-w-[44ch] text-[14.5px] leading-relaxed text-ink-2">
                Dashboard petugas memuat semua yang dibutuhkan untuk operasional harian,
                dengan angka yang selalu sesuai isi rak.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {categories.map((c) => (
                  <Link
                    key={c.category}
                    href={`/katalog?kategori=${encodeURIComponent(c.category)}`}
                    className="badge hover:border-blue hover:text-blue-deep"
                  >
                    {c.category} <span className="opacity-60">{c.total}</span>
                  </Link>
                ))}
              </div>
            </div>
            <dl className="divide-y divide-line border-y border-line">
              {[
                ["Katalog & stok", "Tambah judul, atur jumlah salinan, lihat yang sedang kosong."],
                ["Anggota", "Nomor anggota otomatis, status aktif atau nonaktif, riwayat pinjam."],
                ["Peminjaman", "Tenggat tujuh hari, pengembalian satu klik, stok menyesuaikan."],
                ["Denda", "Rp1.000 per hari terlambat, tercatat dan bisa ditandai lunas."],
                ["Laporan", "Ringkasan harian: yang dipinjam, yang telat, dan total denda berjalan."],
              ].map(([title, text], i) => (
                <div key={title} className="grid grid-cols-[36px_1fr] gap-4 py-5">
                  <span className="font-mono text-[11px] leading-6 text-ink-3">0{i + 1}</span>
                  <div>
                    <dt className="text-[14.5px] font-semibold">{title}</dt>
                    <dd className="mt-1 text-[13px] leading-relaxed text-ink-2">{text}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* CTA */}
        <section className="wrap">
          <div className="relative overflow-hidden rounded-lg bg-navy px-7 py-12 text-[#eef5fb] sm:px-12">
            <div
              className="pointer-events-none absolute -right-14 -top-14 h-64 w-64 rounded-full opacity-25"
              style={{ background: "radial-gradient(circle, #ea6c1f 0%, transparent 70%)" }}
              aria-hidden
            />
            <div className="relative flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8fc4e8]">
                  Demo siap dilihat
                </p>
                <h2 className="mt-3 max-w-[20ch] text-[28px] font-bold leading-tight tracking-tight sm:text-[34px]">
                  Buka dashboard, coba catat satu peminjaman.
                </h2>
                <p className="mt-3 max-w-[46ch] text-[13.5px] leading-relaxed text-[#a8c2d8]">
                  Semua data di demo ini contoh realistis. Tidak perlu daftar untuk melihat.
                </p>
              </div>
              <a href={dashboardHref} className="btn btn-accent shrink-0">
                Masuk ke dashboard →
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}