import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";

export const metadata: Metadata = {
  title: "Tentang Pustaka Lokal",
  description:
    "Pustaka Lokal adalah sistem manajemen perpustakaan dari KodeLokal: katalog, anggota, peminjaman, pengembalian, dan denda dalam satu tempat.",
  alternates: { canonical: "/tentang" },
};

export default function TentangPage() {
  return (
    <>
      <SiteHeader active="tentang" />
      <main className="wrap max-w-[820px] py-14 md:py-20">
        <p className="eyebrow">Tentang</p>
        <h1 className="mt-3 text-[36px] font-extrabold leading-[1.08] tracking-tight sm:text-[48px]">
          Perpustakaan kecil tetap butuh catatan yang serius.
        </h1>
        <p className="mt-6 text-[15.5px] leading-relaxed text-ink-2">
          Pustaka Lokal dibuat karena banyak ruang baca masih mencatat peminjaman di buku tulis:
          stok tidak sinkron, tenggat terlewat, dan denda dihitung ulang dengan tangan. Sistem ini
          memindahkan pekerjaan itu ke satu dashboard yang bisa dipakai siapa saja di meja petugas.
        </p>

        <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-3">
          {[
            ["Publik", "Katalog bisa dibuka siapa saja tanpa login. Pencarian, filter kategori, dan ketersediaan."],
            ["Petugas", "Dashboard untuk mencatat pinjam, kembali, anggota baru, dan menandai denda lunas."],
            ["SSO", "Dashboard dilindungi SSO KodeLokal. Hak akses memakai peran aplikasi, bukan peran global."],
          ].map(([title, text]) => (
            <div key={title} className="bg-surface p-6">
              <h2 className="text-[14.5px] font-bold">{title}</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-2">{text}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-14 text-[22px] font-bold tracking-tight">Aturan main</h2>
        <dl className="mt-4 divide-y divide-line border-y border-line">
          {[
            ["Masa pinjam", "7 hari kalender sejak tanggal pinjam."],
            ["Jumlah pinjaman", "Tidak dibatasi sistem; kebijakan perpustakaan mengatur di meja."],
            ["Denda", "Rp1.000 per hari keterlambatan, dihitung dari tanggal jatuh tempo."],
            ["Kehilangan", "Ditangani manual oleh petugas, di luar alur sistem ini."],
          ].map(([t, d]) => (
            <div key={t} className="grid gap-1 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
              <dt className="text-[13.5px] font-semibold">{t}</dt>
              <dd className="text-[13.5px] leading-relaxed text-ink-2">{d}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 rounded-md border border-line bg-elevated p-6">
          <p className="text-[13.5px] leading-relaxed text-ink-2">
            Dibangun oleh <strong className="text-ink">KodeLokal</strong> dengan Next.js, Neon Postgres,
            dan Cloudinary. Ingin versi untuk perpustakaanmu?
          </p>
          <Link href="https://kodelokal.store" className="btn btn-primary btn-sm mt-4">
            Hubungi KodeLokal →
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}