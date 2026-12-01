import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookCover } from "@/components/book-cover";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { demoMode } from "@/lib/auth";
import { tanggalPanjang } from "@/lib/format";
import { getBookBySlug, getBooks } from "@/lib/queries";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const book = await getBookBySlug(slug);
  if (!book) return { title: "Buku tidak ditemukan" };
  return {
    title: `${book.title} — ${book.author}`,
    description: `${book.synopsis.slice(0, 150)}…`,
    alternates: { canonical: `/katalog/${book.slug}` },
    openGraph: {
      title: `${book.title} — ${book.author}`,
      description: book.synopsis.slice(0, 180),
      type: "book",
      url: `/katalog/${book.slug}`,
      images: ["/og.png"],
    },
  };
}

export default async function BookPage({ params }: Params) {
  const { slug } = await params;
  const book = await getBookBySlug(slug);
  if (!book) notFound();
  const related = (await getBooks({ category: book.category, limit: 5 })).filter((b) => b.id !== book.id).slice(0, 4);
  const demo = demoMode();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    author: { "@type": "Person", name: book.author },
    isbn: book.isbn,
    datePublished: String(book.year),
    genre: book.category,
    inLanguage: "id",
    publisher: { "@type": "Organization", name: "KodeLokal" },
  };

  return (
    <>
      <SiteHeader active="katalog" />
      <main className="wrap py-10 md:py-14">
        <nav className="mb-8 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-3" aria-label="Breadcrumb">
          <Link href="/katalog" className="hover:text-ink">Katalog</Link>
          <span aria-hidden>/</span>
          <Link href={`/katalog?kategori=${encodeURIComponent(book.category)}`} className="hover:text-ink">{book.category}</Link>
          <span aria-hidden>/</span>
          <span className="truncate text-ink-2">{book.title}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[300px_1fr] lg:gap-16">
          <div className="mx-auto w-full max-w-[300px]">
            <BookCover book={book} className="shadow-[0_24px_60px_-32px_rgba(16,42,67,0.55)]" />
            <div className="mt-5 grid grid-cols-2 gap-3 text-center">
              <div className="rounded-md border border-line bg-surface p-3">
                <p className="font-mono text-[20px] leading-none">{book.stock_available}</p>
                <p className="mt-1 text-[11px] text-ink-3">tersedia</p>
              </div>
              <div className="rounded-md border border-line bg-surface p-3">
                <p className="font-mono text-[20px] leading-none">{book.stock_total}</p>
                <p className="mt-1 text-[11px] text-ink-3">total salinan</p>
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow">{book.category} · {book.year}</p>
            <h1 className="mt-3 text-[32px] font-extrabold leading-[1.1] tracking-tight sm:text-[44px]">{book.title}</h1>
            <p className="mt-2 text-[15px] text-ink-2">oleh {book.author}</p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className={`badge ${book.stock_available > 0 ? "badge-ok" : "badge-danger"}`}>
                {book.stock_available > 0 ? "Tersedia" : "Sedang habis"}
              </span>
              <span className="badge">Rak {book.shelf}</span>
              <span className="badge">ISBN {book.isbn}</span>
            </div>

            <div className="prose-tight mt-7 max-w-[62ch] text-[14.5px]">
              <p>{book.synopsis}</p>
            </div>

            <dl className="mt-7 grid max-w-[520px] grid-cols-2 gap-x-8 gap-y-3 border-y border-line py-5 text-[13px]">
              <div className="flex justify-between gap-3">
                <dt className="text-ink-3">Kategori</dt>
                <dd className="font-medium">{book.category}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-3">Terbit</dt>
                <dd className="font-medium">{book.year}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-3">Lokasi rak</dt>
                <dd className="font-mono text-[12px]">{book.shelf}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink-3">Masa pinjam</dt>
                <dd className="font-medium">7 hari</dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {book.stock_available > 0 ? (
                <a href={demo ? "/dashboard/peminjaman" : "/api/auth/login?returnTo=/dashboard/peminjaman"} className="btn btn-primary">
                  Catat peminjaman
                </a>
              ) : (
                <span className="btn btn-ghost cursor-default text-ink-3">Semua salinan dipinjam</span>
              )}
              <Link href="/katalog" className="btn btn-ghost">Kembali ke katalog</Link>
            </div>
            <p className="mt-3 text-[11.5px] text-ink-3">
              Peminjaman dicatat petugas lewat dashboard. Tenggat {tanggalPanjang(new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10))} untuk pinjaman hari ini.
            </p>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-20 border-t border-line pt-10">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-[20px] font-bold tracking-tight">Masih di kategori {book.category}</h2>
              <Link href={`/katalog?kategori=${encodeURIComponent(book.category)}`} className="text-[12.5px] font-semibold text-blue-deep hover:underline">
                Lihat semua →
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4">
              {related.map((b) => (
                <Link key={b.id} href={`/katalog/${b.slug}`} className="group">
                  <BookCover book={b} className="transition-transform group-hover:-translate-y-1" />
                  <p className="mt-2.5 text-[12.5px] font-semibold leading-snug group-hover:text-blue-deep">{b.title}</p>
                  <p className="text-[11px] text-ink-3">{b.author}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteFooter />
    </>
  );
}