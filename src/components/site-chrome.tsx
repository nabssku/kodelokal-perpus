import Link from "next/link";
import { demoMode } from "@/lib/auth";

export function SiteHeader({ active }: { active?: "katalog" | "tentang" }) {
  const demo = demoMode();
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur-sm">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Pustaka Lokal, beranda">
          <img src="/brand/icon-256.png" alt="" width={30} height={30} className="rounded-[6px]" />
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-bold tracking-tight">Pustaka Lokal</span>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink-3">oleh KodeLokal</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-[13.5px] font-medium text-ink-2 md:flex" aria-label="Navigasi utama">
          <Link href="/katalog" className={active === "katalog" ? "text-ink" : "hover:text-ink"}>
            Katalog
          </Link>
          <Link href="/#alur" className={active === "tentang" ? "text-ink" : "hover:text-ink"}>
            Cara pinjam
          </Link>
          <Link href="/tentang" className="hover:text-ink">
            Tentang
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/katalog" className="btn btn-ghost btn-sm md:hidden">
            Katalog
          </Link>
          <a href={demo ? "/dashboard" : "/api/auth/login?returnTo=/dashboard"} className="btn btn-primary btn-sm">
            {demo ? "Buka dashboard" : "Masuk"}
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="wrap grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <img src="/brand/logo-full-light.png" alt="KodeLokal" width={132} height={51} className="h-9 w-auto" />
          <p className="mt-3 max-w-[220px] text-[13px] leading-relaxed text-ink-3">
            Pustaka Lokal adalah sistem manajemen perpustakaan yang dibangun KodeLokal.
          </p>
        </div>
        <div>
          <p className="eyebrow mb-3">Jelajahi</p>
          <ul className="space-y-2 text-[13px] text-ink-2">
            <li><Link href="/katalog" className="hover:text-ink">Katalog buku</Link></li>
            <li><Link href="/#alur" className="hover:text-ink">Alur peminjaman</Link></li>
            <li><Link href="/tentang" className="hover:text-ink">Tentang sistem</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-3">Untuk petugas</p>
          <ul className="space-y-2 text-[13px] text-ink-2">
            <li><a href="/dashboard" className="hover:text-ink">Dashboard admin</a></li>
            <li><a href="/dashboard/peminjaman" className="hover:text-ink">Peminjaman</a></li>
            <li><a href="/dashboard/denda" className="hover:text-ink">Denda</a></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-3">Kontak</p>
          <p className="text-[13px] leading-relaxed text-ink-2">
            Jl. Melati Raya No. 14, Bandung
            <br />
            <span className="font-mono text-[12px]">halo@kodelokal.store</span>
          </p>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-2 py-5 text-[12px] text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} KodeLokal. Pustaka Lokal.</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em]">Data contoh· demo produk</p>
        </div>
      </div>
    </footer>
  );
}