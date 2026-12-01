import Link from "next/link";

export function PageHead({
  eyebrow,
  title,
  note,
  action,
}: {
  eyebrow: string;
  title: string;
  note?: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-1.5 text-[26px] font-bold tracking-tight sm:text-[30px]">{title}</h1>
        {note && <p className="mt-1 text-[12.5px] text-ink-3">{note}</p>}
      </div>
      {action && (
        <Link href={action.href} className="btn btn-primary btn-sm">
          {action.label}
        </Link>
      )}
    </div>
  );
}

export function Notice({ ok, err }: { ok?: string; err?: string }) {
  if (!ok && !err) return null;
  return (
    <div
      role="status"
      className={`mb-5 rounded-[6px] border px-3.5 py-2.5 text-[12.5px] ${
        err ? "border-[#f3c4bb] bg-[#fdf0ee] text-[#a33422]" : "border-[#b7e3c9] bg-[#eefaf2] text-[#1c6b3d]"
      }`}
    >
      {err ?? ok}
    </div>
  );
}

export function StatCard({
  label,
  value,
  note,
  tone = "neutral",
}: {
  label: string;
  value: string;
  note: string;
  tone?: "neutral" | "warn" | "blue";
}) {
  const accent =
    tone === "warn" ? "text-orange-deep" : tone === "blue" ? "text-blue-deep" : "text-ink";
  return (
    <div className="card p-4">
      <p className="eyebrow">{label}</p>
      <p className={`mt-2 font-mono text-[27px] leading-none tracking-tight ${accent}`}>{value}</p>
      <p className="mt-2 text-[11.5px] leading-snug text-ink-3">{note}</p>
    </div>
  );
}

export function Empty({ text }: { text: string }) {
  return (
    <div className="px-4 py-10 text-center text-[13px] text-ink-3">{text}</div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  if (status === "terlambat") return <span className="badge badge-danger">terlambat</span>;
  if (status === "kembali") return <span className="badge badge-ok">kembali</span>;
  return <span className="badge badge-warn">dipinjam</span>;
}