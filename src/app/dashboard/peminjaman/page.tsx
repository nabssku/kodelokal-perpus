import Link from "next/link";
import { Empty, Notice, PageHead, StatusBadge } from "@/components/ui";
import { denda, nomor, rupiah, selisihHari, tanggal } from "@/lib/format";
import { getBooks, getLoans, getMembers } from "@/lib/queries";
import { createLoan, returnLoan } from "../actions";

export const dynamic = "force-dynamic";

const tabs = [
  ["semua", "Semua"],
  ["dipinjam", "Masih dipinjam"],
  ["terlambat", "Terlambat"],
  ["kembali", "Sudah kembali"],
] as const;

export default async function PeminjamanPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; ok?: string; err?: string }>;
}) {
  const params = await searchParams;
  const filter = (["semua", "dipinjam", "terlambat", "kembali"].includes(params.status ?? "")
    ? params.status
    : "semua") as "semua" | "dipinjam" | "terlambat" | "kembali";
  const [loans, books, members] = await Promise.all([
    getLoans(filter, 100),
    getBooks({ limit: 200 }),
    getMembers(),
  ]);
  const available = books.filter((b) => b.stock_available > 0);
  const activeMembers = members.filter((m) => m.status === "aktif");

  return (
    <>
      <PageHead
        eyebrow="Sirkulasi"
        title="Peminjaman & pengembalian"
        note="Masa pinjam bawaan 7 hari. Denda dihitung otomatis saat lewat tenggat."
      />
      <Notice ok={params.ok} err={params.err} />

      <div className="grid gap-6 xl:grid-cols-[1fr_330px]">
        <section className="card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
            <div className="flex flex-wrap gap-1.5">
              {tabs.map(([key, label]) => (
                <Link
                  key={key}
                  href={key === "semua" ? "/dashboard/peminjaman" : `/dashboard/peminjaman?status=${key}`}
                  className={`rounded-full border px-3 py-1 text-[11.5px] font-medium ${
                    filter === key ? "border-ink bg-ink text-white" : "border-line text-ink-2 hover:border-line-strong"
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>
            <span className="font-mono text-[11px] text-ink-3">{nomor(loans.length)} catatan</span>
          </div>

          {loans.length === 0 ? (
            <Empty text="Belum ada catatan pada filter ini." />
          ) : (
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Buku</th>
                    <th>Anggota</th>
                    <th>Pinjam</th>
                    <th>Tenggat</th>
                    <th>Status</th>
                    <th className="text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {loans.map((loan) => {
                    const late = loan.returned_at
                      ? Math.max(0, selisihHari(loan.due_at, loan.returned_at))
                      : Math.max(0, selisihHari(loan.due_at, new Date().toISOString().slice(0, 10)));
                    return (
                      <tr key={loan.id}>
                        <td>
                          <Link href={`/katalog/${loan.book_slug}`} className="block max-w-[240px] truncate font-medium hover:text-blue-deep">
                            {loan.book_title}
                          </Link>
                        </td>
                        <td>
                          <p className="text-[13px]">{loan.member_name}</p>
                          <p className="font-mono text-[10.5px] text-ink-3">{loan.member_code}</p>
                        </td>
                        <td className="whitespace-nowrap font-mono text-[11.5px]">{tanggal(loan.borrowed_at)}</td>
                        <td className="whitespace-nowrap">
                          <p className="font-mono text-[11.5px]">{tanggal(loan.due_at)}</p>
                          {late > 0 && <p className="text-[10.5px] text-orange-deep">+{late} hari · {rupiah(denda(late))}</p>}
                        </td>
                        <td><StatusBadge status={loan.status} /></td>
                        <td className="text-right">
                          {!loan.returned_at ? (
                            <form action={returnLoan}>
                              <input type="hidden" name="id" value={loan.id} />
                              <button className="btn btn-ghost btn-sm whitespace-nowrap">Kembalikan</button>
                            </form>
                          ) : (
                            <span className="text-[11px] text-ink-3">{loan.fine_paid ? "denda lunas" : late > 0 ? "denda belum lunas" : "tepat waktu"}</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="card h-fit p-4">
          <h2 className="text-[14px] font-bold">Catat peminjaman</h2>
          <p className="mt-1 text-[11.5px] leading-relaxed text-ink-3">
            Stok berkurang satu dan tenggat dihitung dari hari ini.
          </p>
          <form action={createLoan} className="mt-4 grid gap-3">
            <div>
              <label htmlFor="book_id" className="label">Buku *</label>
              <select id="book_id" name="book_id" required className="field">
                <option value="">Pilih buku…</option>
                {available.map((b) => (
                  <option key={b.id} value={b.id}>{b.title} — {b.stock_available} tersedia</option>
                ))}
              </select>
              {available.length === 0 && <p className="mt-1 text-[11px] text-orange-deep">Semua buku sedang dipinjam.</p>}
            </div>
            <div>
              <label htmlFor="member_id" className="label">Anggota *</label>
              <select id="member_id" name="member_id" required className="field">
                <option value="">Pilih anggota…</option>
                {activeMembers.map((m) => (
                  <option key={m.id} value={m.id}>{m.name} — {m.code}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="days" className="label">Masa pinjam (hari)</label>
              <input id="days" name="days" type="number" min={1} max={30} defaultValue={7} className="field" />
            </div>
            <button className="btn btn-primary mt-1" type="submit" disabled={available.length === 0}>
              Catat peminjaman
            </button>
          </form>
          <div className="mt-4 rounded-[6px] border border-line bg-elevated p-3 text-[11px] leading-relaxed text-ink-2">
            Pengembalian lewat tombol di tabel. Sistem menambah stok kembali dan menandai keterlambatan.
          </div>
        </section>
      </div>
    </>
  );
}