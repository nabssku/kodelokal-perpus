"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/dashboard", label: "Ringkasan", icon: "grid" },
  { href: "/dashboard/buku", label: "Buku", icon: "book" },
  { href: "/dashboard/anggota", label: "Anggota", icon: "users" },
  { href: "/dashboard/peminjaman", label: "Peminjaman", icon: "swap" },
  { href: "/dashboard/denda", label: "Denda", icon: "tag" },
] as const;

function Icon({ name }: { name: string }) {
  const common = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (name) {
    case "book":
      return <svg {...common}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5v-13Z" /><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" /></svg>;
    case "users":
      return <svg {...common}><circle cx="9" cy="8" r="3.2" /><path d="M3.5 20c0-3.2 2.5-5.5 5.5-5.5s5.5 2.3 5.5 5.5" /><path d="M16 5.2a3 3 0 0 1 0 5.6M17.5 14.8c2 .6 3.5 2.4 3.5 5.2" /></svg>;
    case "swap":
      return <svg {...common}><path d="M4 8h13l-3-3M20 16H7l3 3" /></svg>;
    case "tag":
      return <svg {...common}><path d="M3 12V4h8l9 9-8 8-9-9Z" /><circle cx="7.5" cy="8" r="1.3" /></svg>;
    default:
      return <svg {...common}><rect x="3.5" y="3.5" width="7" height="7" rx="1" /><rect x="13.5" y="3.5" width="7" height="7" rx="1" /><rect x="3.5" y="13.5" width="7" height="7" rx="1" /><rect x="13.5" y="13.5" width="7" height="7" rx="1" /></svg>;
  }
}

export function DashboardNav() {
  const pathname = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible" aria-label="Navigasi dashboard">
      {items.map((item) => {
        const active = item.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex shrink-0 items-center gap-2.5 rounded-[6px] px-3 py-2 text-[13.5px] font-medium transition-colors ${
              active ? "bg-subtle text-ink" : "text-ink-2 hover:bg-elevated hover:text-ink"
            }`}
          >
            <span className={active ? "text-blue-deep" : "text-ink-3"}><Icon name={item.icon} /></span>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}