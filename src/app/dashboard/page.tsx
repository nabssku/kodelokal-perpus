import Link from "next/link";
import { Empty, PageHead, StatCard, StatusBadge } from "@/components/ui";
import { denda, nomor, rupiah, tanggal } from "@/lib/format";
import { getCategories, getLoans, getStats } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [stats, loans, categories] = await Promise.all([
    getStats(),
    getLoans("semua", 60),
    getCategories(),
  ]);
  const active = loans.filter((l) => !l.returned_at);
  const dueSoon = active.slice().sort((a, b) => a.due_at.localeCompare(b.due_at)).slice(0, 7);
  const today = new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const maxCategory = Math.max(1, ...categories.map((c) => c.total));

  return (
    <>
      <PageHead eyebrow={today} title="Ringkasan hari ini" note="Angka diambil langsung dari katalog dan catatan peminjaman." />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Judul" value={nomor(stats.titles)} note={`${nomor(stats.copies)} salinan di rak`} />
        <StatCard label="Dipinjam" value={nomor(stats.active)} note="belum kembali" tone="blue" />
        <StatCard label="Terlambat" value={nomor(stats.overdue)} note="perlu ditagih" tone="warn" />
        <StatCard label="Denda berjalan" value={rupiah(stats.fines)} note="Rp1.000 / hari / buku" tone="warn" />
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <section className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <h2 className="text-[14px] font-bold">Jatuh tempo terdekat</h2>
            <Link href="/dashboard/peminjaman" className="text-[12px] font-semibold text-blue-deep hover:underline">
              Semua peminjaman →
            </Link>
          </div>
          {dueSoon.length === 0 ? (
            <Empty text="Tidak ada peminjaman aktif." />
          ) : (
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Buku</th>
                    <th>Anggota</th>
                    <th>Jatuh tempo</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {dueSoon.map((loan) => (
                    <tr key={loan.id}>
                      <td>
                        <p className="max-w-[240px] truncate font-medium">{loan.book_title}</p>
                        <p className="font-mono text-[10.5px] text-ink-3">{tanggal(loan.borrowed_at)}</p>
                      </td>
                      <td>
                        <p className="text-[13px]">{loan.member_name}</p>
                        <p className="font-mono text-[10.5px] text-ink-3">{loan.member_code}</p>
                      </td>
                      <td className="whitespace-nowrap font-mono text-[12px]">{tanggal(loan.due_at)}</td>
                      <td><StatusBadge status={loan.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <div className="flex flex-col gap-6">
          <section className="card p-4">
            <h2 className="text-[14px] font-bold">Koleksi per kategori</h2>
            <ul className="mt-4 space-y-3">
              {categories.map((c) => (
                <li key={c.category}>
                  <div className="flex items-baseline justify-between text-[12px]">
                    <span className="font-medium">{c.category}</span>
                    <span className="font-mono text-ink-3">{c.total}</span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-subtle">
                    <div className="h-full rounded-full bg-blue" style={{ width: `${(c.total / maxCategory) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="card p-4">
            <h2 className="text-[14px] font-bold">Aksi cepat</h2>
            <div className="mt-3 grid gap-2">
              <Link href="/dashboard/peminjaman" className="flex items-center justify-between rounded-[6px] border border-line px-3 py-2.5 text-[12.5px] font-medium hover:border-blue">
                Catat peminjaman <span aria-hidden>→</span>
              </Link>
              <Link href="/dashboard/buku" className="flex items-center justify-between rounded-[6px] border border-line px-3 py-2.5 text-[12.5px] font-medium hover:border-blue">
                Tambah buku <span aria-hidden>→</span>
              </Link>
              <Link href="/dashboard/denda" className="flex items-center justify-between rounded-[6px] border border-line px-3 py-2.5 text-[12.5px] font-medium hover:border-blue">
                Periksa denda <span aria-hidden>→</span>
              </Link>
            </div>
          </section>
        </div>
      </div>

      <section className="mt-6 card p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[14px] font-bold">Yang perlu perhatian</h2>
          <span className="badge badge-warn">{stats.overdue} terlambat</span>
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {active
            .filter((l) => l.status === "terlambat")
            .slice(0, 3)
            .map((l) => (
              <div key={l.id} className="rounded-[6px] border border-line bg-elevated p-3">
                <p className="truncate text-[12.5px] font-semibold">{l.member_name}</p>
                <p className="mt-0.5 truncate text-[11.5px] text-ink-2">{l.book_title}</p>
                <p className="mt-2 font-mono text-[11px] text-orange-deep">
                  {rupiah(denda(Math.max(0, Math.round((Date.now() - new Date(`${l.due_at}T00:00:00Z`).getTime()) / 86400000))))}
                </p>
              </div>
            ))}
          {stats.overdue === 0 && <p className="text-[13px] text-ink-3">Semua peminjaman masih dalam tenggat.</p>}
        </div>
      </section>
    </>
  );
}