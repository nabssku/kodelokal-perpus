import { Empty, Notice, PageHead } from "@/components/ui";
import { DENDA_PER_HARI, denda, nomor, rupiah, selisihHari, tanggal } from "@/lib/format";
import { getFines } from "@/lib/queries";
import { payFine } from "../actions";

export const dynamic = "force-dynamic";

export default async function DendaPage({
  searchParams,
}: {
  searchParams: Promise<{ ok?: string; err?: string }>;
}) {
  const params = await searchParams;
  const loans = await getFines();
  const today = new Date().toISOString().slice(0, 10);
  const rows = loans.map((loan) => {
    const late = loan.returned_at
      ? Math.max(0, selisihHari(loan.due_at, loan.returned_at))
      : Math.max(0, selisihHari(loan.due_at, today));
    return { ...loan, late, total: denda(late) };
  });
  const outstanding = rows.filter((r) => !r.fine_paid).reduce((sum, r) => sum + r.total, 0);
  const settled = rows.filter((r) => r.fine_paid).reduce((sum, r) => sum + r.total, 0);

  return (
    <>
      <PageHead eyebrow="Tagihan" title="Denda keterlambatan" note={`${nomor(rows.length)} catatan · Rp${nomor(DENDA_PER_HARI)} per hari per buku.`} />
      <Notice ok={params.ok} err={params.err} />

      <div className="mb-6 grid grid-cols-2 gap-3 sm:max-w-[520px]">
        <div className="card p-4">
          <p className="eyebrow">Belum dibayar</p>
          <p className="mt-2 font-mono text-[24px] leading-none text-orange-deep">{rupiah(outstanding)}</p>
        </div>
        <div className="card p-4">
          <p className="eyebrow">Sudah lunas</p>
          <p className="mt-2 font-mono text-[24px] leading-none text-ink-2">{rupiah(settled)}</p>
        </div>
      </div>

      <section className="card overflow-hidden">
        <div className="border-b border-line px-4 py-3">
          <h2 className="text-[14px] font-bold">Rincian denda</h2>
        </div>
        {rows.length === 0 ? (
          <Empty text="Tidak ada keterlambatan. Semua kembali tepat waktu." />
        ) : (
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Buku</th>
                  <th>Anggota</th>
                  <th>Tenggat</th>
                  <th>Terlambat</th>
                  <th className="text-right">Denda</th>
                  <th className="text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <p className="max-w-[230px] truncate font-medium">{row.book_title}</p>
                      <p className="text-[10.5px] text-ink-3">{row.returned_at ? `kembali ${tanggal(row.returned_at)}` : "belum kembali"}</p>
                    </td>
                    <td>
                      <p className="text-[13px]">{row.member_name}</p>
                      <p className="font-mono text-[10.5px] text-ink-3">{row.member_code}</p>
                    </td>
                    <td className="whitespace-nowrap font-mono text-[11.5px]">{tanggal(row.due_at)}</td>
                    <td className="whitespace-nowrap font-mono text-[11.5px]">{row.late} hari</td>
                    <td className="whitespace-nowrap text-right font-mono text-[12px]">{rupiah(row.total)}</td>
                    <td className="text-right">
                      {row.fine_paid ? (
                        <span className="badge badge-ok">lunas</span>
                      ) : (
                        <form action={payFine} className="inline-flex items-center gap-2">
                          <input type="hidden" name="id" value={row.id} />
                          <span className="badge badge-danger">belum</span>
                          <button className="text-[11.5px] font-medium text-blue-deep hover:underline">Tandai lunas</button>
                        </form>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <p className="mt-3 text-[11px] text-ink-3">
        Catatan: denda untuk pinjaman yang belum dikembalikan terus bertambah sampai buku kembali.
      </p>
    </>
  );
}