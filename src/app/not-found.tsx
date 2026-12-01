import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-orange">404 / rak kosong</p>
      <h1 className="mt-4 text-[36px] font-extrabold tracking-tight">Halaman ini tidak ada di rak.</h1>
      <p className="mt-3 max-w-[42ch] text-[14px] leading-relaxed text-ink-2">
        Mungkin tautannya berubah, atau buku yang kamu cari sudah diganti judulnya.
      </p>
      <div className="mt-7 flex gap-3">
        <Link href="/katalog" className="btn btn-primary">Ke katalog</Link>
        <Link href="/" className="btn btn-ghost">Beranda</Link>
      </div>
    </main>
  );
}