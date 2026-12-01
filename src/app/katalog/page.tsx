import type { Metadata } from "next";
import Link from "next/link";
import { BookCover } from "@/components/book-cover";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { getBooks, getCategories } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Katalog buku",
  description: "Telusuri koleksi Pustaka Lokal berdasarkan judul, penulis, atau kategori. Lihat ketersediaan tiap judul.",
  alternates: { canonical: "/katalog" },
};

export default async function KatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; kategori?: string }>;
}) {
  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const kategori = params.kategori?.trim() ?? "";
  const [books, categories] = await Promise.all([
    getBooks({ search: q, category: kategori }),
    getCategories(),
  ]);

  return (
    <>
      <SiteHeader active="katalog" />
      <main className="wrap py-12 md:py-16">
        <div className="flex flex-col gap-2 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Katalog</p>
            <h1 className="mt-2 text-[32px] font-extrabold tracking-tight sm:text-[40px]">Semua koleksi</h1>
          </div>
          <p className="text-[13px] text-ink-3">
            <span className="font-mono text-ink">{books.length}</span> judul ditemukan
          </p>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[220px_1fr]">
          <aside className="lg:border-r lg:border-line lg:pr-6">
            <form action="/katalog" className="flex flex-col gap-2">
              <label htmlFor="q" className="label">Cari judul, penulis, atau ISBN</label>
              <input id="q" name="q" defaultValue={q} className="field" placeholder="mis. Laskar Pelangi" />
              {kategori ? <input type="hidden" name="kategori" value={kategori} /> : null}
              <button className="btn btn-primary btn-sm mt-1" type="submit">Cari</button>
            </form>

            <div className="mt-7">
              <p className="eyebrow mb-3">Kategori</p>
              <ul className="space-y-1.5 text-[13.5px]">
                <li>
                  <Link
                    href={q ? `/katalog?q=${encodeURIComponent(q)}` : "/katalog"}
                    className={`flex items-center justify-between rounded-[4px] px-2 py-1.5 ${!kategori ? "bg-subtle font-semibold text-ink" : "text-ink-2 hover:bg-elevated"}`}
                  >
                    Semua <span className="font-mono text-[11px] text-ink-3">{categories.reduce((s, c) => s + c.total, 0)}</span>
                  </Link>
                </li>
                {categories.map((c) => {
                  const href = `/katalog?${new URLSearchParams({ ...(q ? { q } : {}), kategori: c.category }).toString()}`;
                  const active = kategori === c.category;
                  return (
                    <li key={c.category}>
                      <Link
                        href={href}
                        className={`flex items-center justify-between rounded-[4px] px-2 py-1.5 ${active ? "bg-subtle font-semibold text-ink" : "text-ink-2 hover:bg-elevated"}`}
                      >
                        {c.category} <span className="font-mono text-[11px] text-ink-3">{c.total}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-8 rounded-md border border-line bg-elevated p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-3">Info pinjam</p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-ink-2">
                Maksimal 7 hari per buku. Denda Rp1.000 per hari keterlambatan.
              </p>
            </div>
          </aside>

          <div>
            {(q || kategori) && (
              <div className="mb-5 flex flex-wrap items-center gap-2 text-[12.5px] text-ink-2">
                <span>Filter aktif:</span>
                {q && <span className="badge">“{q}”</span>}
                {kategori && <span className="badge">{kategori}</span>}
                <Link href="/katalog" className="text-blue-deep hover:underline">Reset</Link>
              </div>
            )}

            {books.length === 0 ? (
              <div className="card p-10 text-center">
                <p className="text-[15px] font-semibold">Tidak ada judul yang cocok.</p>
                <p className="mt-1 text-[13px] text-ink-2">Coba kata kunci lain atau reset filter kategori.</p>
                <Link href="/katalog" className="btn btn-ghost btn-sm mt-4">Lihat semua</Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 xl:grid-cols-4">
                {books.map((book) => (
                  <Link key={book.id} href={`/katalog/${book.slug}`} className="group">
                    <BookCover book={book} className="transition-transform duration-200 group-hover:-translate-y-1" />
                    <div className="mt-3 flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[13px] font-semibold leading-snug group-hover:text-blue-deep">{book.title}</p>
                        <p className="mt-0.5 text-[11.5px] text-ink-3">{book.author}</p>
                      </div>
                    </div>
                    <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3">
                      {book.stock_available > 0 ? `${book.stock_available}/${book.stock_total} tersedia` : "habis dipinjam"}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}