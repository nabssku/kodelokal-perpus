import Link from "next/link";
import { redirect } from "next/navigation";
import { DashboardNav } from "@/components/dashboard-nav";
import { currentUser, demoMode } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  if (!user) redirect("/api/auth/login?returnTo=/dashboard");
  const demo = demoMode();

  return (
    <div className="min-h-screen bg-canvas lg:grid lg:grid-cols-[232px_1fr]">
      <aside className="hidden border-r border-line bg-surface lg:flex lg:h-screen lg:flex-col lg:sticky lg:top-0">
        <div className="border-b border-line px-5 py-5">
          <Link href="/" className="flex items-center gap-2.5">
            <img src="/brand/icon-256.png" alt="" width={28} height={28} className="rounded-[5px]" />
            <span className="flex flex-col leading-tight">
              <span className="text-[14px] font-bold">Pustaka Lokal</span>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-3">Panel petugas</span>
            </span>
          </Link>
        </div>
        <div className="flex-1 overflow-y-auto p-3">
          <p className="eyebrow px-3 pb-2">Menu</p>
          <DashboardNav />
          <p className="eyebrow px-3 pb-2 pt-6">Publik</p>
          <Link href="/katalog" className="flex items-center gap-2.5 rounded-[6px] px-3 py-2 text-[13.5px] text-ink-2 hover:bg-elevated hover:text-ink">
            Lihat katalog
          </Link>
          <Link href="/" className="flex items-center gap-2.5 rounded-[6px] px-3 py-2 text-[13.5px] text-ink-2 hover:bg-elevated hover:text-ink">
            Beranda situs
          </Link>
        </div>
        <div className="border-t border-line p-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy font-mono text-[11px] text-white">
              {user.name.slice(0, 2).toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[12.5px] font-semibold">{user.name}</p>
              <p className="truncate text-[10.5px] text-ink-3">{user.email}</p>
            </div>
          </div>
          {!demo && (
            <a href="/api/auth/logout" className="mt-3 block text-[11.5px] text-ink-3 hover:text-ink">Keluar</a>
          )}
        </div>
      </aside>

      <div className="min-w-0">
        <div className="sticky top-0 z-30 border-b border-line bg-canvas/95 backdrop-blur-sm lg:hidden">
          <div className="flex items-center justify-between px-4 py-3">
            <Link href="/dashboard" className="flex items-center gap-2">
              <img src="/brand/icon-256.png" alt="" width={24} height={24} className="rounded-[4px]" />
              <span className="text-[13px] font-bold">Pustaka Lokal</span>
            </Link>
            <Link href="/" className="text-[11.5px] text-ink-3">Situs →</Link>
          </div>
          <div className="px-2 pb-2">
            <DashboardNav />
          </div>
        </div>

        {demo && (
          <div className="border-b border-[#f6d9a8] bg-[#fdf6e9] px-4 py-2 text-[11.5px] text-[#8a5a09] lg:px-8">
            Mode demo: dashboard terbuka dengan data contoh. Setelah client SSO terdaftar, dashboard hanya bisa dibuka lewat login KodeLokal.
          </div>
        )}

        <div className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</div>
      </div>
    </div>
  );
}