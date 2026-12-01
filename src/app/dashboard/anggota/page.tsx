import { Empty, Notice, PageHead } from "@/components/ui";
import { nomor, tanggal } from "@/lib/format";
import { getMembers } from "@/lib/queries";
import { createMember, toggleMember } from "../actions";

export const dynamic = "force-dynamic";

export default async function AnggotaPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; ok?: string; err?: string }>;
}) {
  const params = await searchParams;
  const members = await getMembers(params.q ?? "");

  return (
    <>
      <PageHead eyebrow="Keanggotaan" title="Anggota" note={`${nomor(members.length)} anggota ditampilkan, urut dari yang terbaru.`} />
      <Notice ok={params.ok} err={params.err} />

      <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <section className="card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
            <h2 className="text-[14px] font-bold">Daftar anggota</h2>
            <form action="/dashboard/anggota" className="flex gap-2">
              <input name="q" defaultValue={params.q ?? ""} placeholder="Cari nama / nomor" className="field h-8 w-[180px] text-[12.5px]" />
              <button className="btn btn-ghost btn-sm" type="submit">Cari</button>
            </form>
          </div>
          {members.length === 0 ? (
            <Empty text="Belum ada anggota yang cocok." />
          ) : (
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Nomor</th>
                    <th>Nama</th>
                    <th>Kontak</th>
                    <th>Gabung</th>
                    <th>Status</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {members.map((m) => (
                    <tr key={m.id}>
                      <td className="font-mono text-[11.5px] text-ink-2">{m.code}</td>
                      <td className="font-medium">{m.name}</td>
                      <td>
                        <p className="text-[12px]">{m.email}</p>
                        <p className="font-mono text-[10.5px] text-ink-3">{m.phone}</p>
                      </td>
                      <td className="whitespace-nowrap text-[12px] text-ink-2">{tanggal(m.joined_at)}</td>
                      <td>
                        <span className={`badge ${m.status === "aktif" ? "badge-ok" : ""}`}>{m.status}</span>
                      </td>
                      <td className="text-right">
                        <form action={toggleMember}>
                          <input type="hidden" name="id" value={m.id} />
                          <button className="text-[11.5px] font-medium text-ink-3 hover:text-ink">
                            {m.status === "aktif" ? "Nonaktifkan" : "Aktifkan"}
                          </button>
                        </form>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="card h-fit p-4">
          <h2 className="text-[14px] font-bold">Daftarkan anggota</h2>
          <p className="mt-1 text-[11.5px] leading-relaxed text-ink-3">Nomor anggota dibuat otomatis dengan format AGT-YYxxx.</p>
          <form action={createMember} className="mt-4 grid gap-3">
            <div>
              <label htmlFor="name" className="label">Nama lengkap *</label>
              <input id="name" name="name" required className="field" placeholder="Nama anggota" />
            </div>
            <div>
              <label htmlFor="email" className="label">Email *</label>
              <input id="email" name="email" type="email" required className="field" placeholder="nama@email.com" />
            </div>
            <div>
              <label htmlFor="phone" className="label">Nomor HP</label>
              <input id="phone" name="phone" className="field" placeholder="0812-…" />
            </div>
            <button className="btn btn-primary mt-1" type="submit">Simpan anggota</button>
          </form>
        </section>
      </div>
    </>
  );
}