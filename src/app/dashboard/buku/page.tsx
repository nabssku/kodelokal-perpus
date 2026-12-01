import { Empty, Notice, PageHead } from "@/components/ui";
import { nomor } from "@/lib/format";
import { getBooks, getCategories } from "@/lib/queries";
import { createBook, updateStock } from "../actions";

export const dynamic = "force-dynamic";

export default async function BukuPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; ok?: string; err?: string }>;
}) {
  const params = await searchParams;
  const q = params.q ?? "";
  const [books, categories] = await Promise.all([getBooks({ search: q, limit: 200 }), getCategories()]);

  return (
    <>
      <PageHead
        eyebrow="Koleksi"
        title="Buku & stok"
        note={`${nomor(books.length)} judul ditampilkan. Stok total adalah jumlah salinan fisik.`}
      />
      <Notice ok={params.ok} err={params.err} />

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <section className="card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
            <h2 className="text-[14px] font-bold">Daftar buku</h2>
            <form action="/dashboard/buku" className="flex gap-2">
              <input name="q" defaultValue={q} placeholder="Cari judul / penulis" className="field h-8 w-[190px] text-[12.5px]" />
              <button className="btn btn-ghost btn-sm" type="submit">Cari</button>
            </form>
          </div>
          {books.length === 0 ? (
            <Empty text="Belum ada buku yang cocok." />
          ) : (
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Judul</th>
                    <th>Kategori</th>
                    <th>Rak</th>
                    <th className="text-right">Tersedia</th>
                    <th className="text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {books.map((book) => (
                    <tr key={book.id}>
                      <td>
                        <p className="max-w-[280px] truncate font-medium">{book.title}</p>
                        <p className="text-[11px] text-ink-3">{book.author} · {book.year}</p>
                      </td>
                      <td className="whitespace-nowrap text-[12.5px]">{book.category}</td>
                      <td className="font-mono text-[11.5px] text-ink-2">{book.shelf}</td>
                      <td className="text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <form action={updateStock}>
                            <input type="hidden" name="id" value={book.id} />
                            <input type="hidden" name="delta" value={-1} />
                            <button className="h-6 w-6 rounded-[4px] border border-line text-[12px] hover:border-blue" aria-label={`Kurangi stok ${book.title}`}>−</button>
                          </form>
                          <span className={`w-8 text-center font-mono text-[12.5px] ${book.stock_available === 0 ? "text-orange-deep" : ""}`}>
                            {book.stock_available}
                          </span>
                          <form action={updateStock}>
                            <input type="hidden" name="id" value={book.id} />
                            <input type="hidden" name="delta" value={1} />
                            <button className="h-6 w-6 rounded-[4px] border border-line text-[12px] hover:border-blue" aria-label={`Tambah stok ${book.title}`}>+</button>
                          </form>
                        </div>
                      </td>
                      <td className="text-right font-mono text-[12.5px]">{book.stock_total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="card h-fit p-4">
          <h2 className="text-[14px] font-bold">Tambah buku</h2>
          <p className="mt-1 text-[11.5px] leading-relaxed text-ink-3">
            Slug dibuat otomatis dari judul. Stok awal sama dengan jumlah tersedia.
          </p>
          <form action={createBook} className="mt-4 grid gap-3">
            <div>
              <label htmlFor="title" className="label">Judul *</label>
              <input id="title" name="title" required className="field" placeholder="Judul buku" />
            </div>
            <div>
              <label htmlFor="author" className="label">Penulis *</label>
              <input id="author" name="author" required className="field" placeholder="Nama penulis" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="category" className="label">Kategori</label>
                <select id="category" name="category" className="field">
                  {[...new Set([...categories.map((c) => c.category), "Umum"])].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="year" className="label">Tahun</label>
                <input id="year" name="year" type="number" min={1900} max={2100} defaultValue={2024} className="field" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="stock" className="label">Stok</label>
                <input id="stock" name="stock" type="number" min={0} max={999} defaultValue={1} className="field" />
              </div>
              <div>
                <label htmlFor="shelf" className="label">Rak</label>
                <input id="shelf" name="shelf" className="field" placeholder="T-06" />
              </div>
            </div>
            <div>
              <label htmlFor="isbn" className="label">ISBN</label>
              <input id="isbn" name="isbn" className="field font-mono text-[12.5px]" placeholder="978…" />
            </div>
            <div>
              <label htmlFor="synopsis" className="label">Sinopsis</label>
              <textarea id="synopsis" name="synopsis" rows={3} className="field h-auto py-2 text-[13px]" placeholder="Ringkasan singkat…" />
            </div>
            <button className="btn btn-primary mt-1" type="submit">Simpan buku</button>
          </form>
        </section>
      </div>
    </>
  );
}