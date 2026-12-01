import type { Book } from "@/lib/types";

const palettes: Record<string, { from: string; to: string; ink: string; accent: string }> = {
  Novel: { from: "#143a59", to: "#1d6fa8", ink: "#f3f8fc", accent: "#8fc4e8" },
  Teknologi: { from: "#0d2438", to: "#17577f", ink: "#eaf4fb", accent: "#56b0ec" },
  Sejarah: { from: "#5a3a1c", to: "#a4641f", ink: "#fdf4e7", accent: "#f5c07a" },
  Nonfiksi: { from: "#1c4a44", to: "#2f7d6d", ink: "#eefaf5", accent: "#9fe0cd" },
  Sains: { from: "#233a63", to: "#3d63a8", ink: "#eef3fc", accent: "#a9c4f2" },
  Bisnis: { from: "#6b2f10", to: "#b4551c", ink: "#fdf1e8", accent: "#f8b98c" },
};

export function BookCover({ book, className = "" }: { book: Book; className?: string }) {
  const p = palettes[book.category] ?? palettes.Novel;
  return (
    <div
      className={`relative aspect-[3/4] overflow-hidden rounded-[4px] ${className}`}
      style={{ background: `linear-gradient(155deg, ${p.from} 0%, ${p.to} 100%)`, color: p.ink }}
    >
      <div
        className="absolute inset-y-0 left-0 w-[7px]"
        style={{ background: `repeating-linear-gradient(180deg, ${p.accent}55 0 6px, transparent 6px 10px)` }}
        aria-hidden
      />
      <div className="absolute inset-0 flex flex-col p-4 pl-5">
        <span className="font-mono text-[9px] uppercase tracking-[0.18em]" style={{ color: p.accent }}>
          {book.category} / {book.year}
        </span>
        <span
          className="mt-3 text-[15px] font-semibold leading-[1.25] tracking-tight"
          style={{ textWrap: "balance" }}
        >
          {book.title}
        </span>
        <span className="mt-2 text-[10px] leading-snug opacity-75">{book.author}</span>
        <div className="mt-auto flex items-end justify-between border-t pt-2" style={{ borderColor: `${p.accent}44` }}>
          <span className="font-mono text-[8px] uppercase tracking-[0.14em] opacity-70">{book.shelf}</span>
          <span className="font-mono text-[8px] uppercase tracking-[0.14em]" style={{ color: p.accent }}>
            kodelokal
          </span>
        </div>
      </div>
    </div>
  );
}