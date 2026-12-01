import { safeQuery } from "./db";
import { demoBooks, demoLoans, demoMembers, demoStats } from "./demo";
import { selisihHari, statusPinjam } from "./format";
import type { Book, Loan, Member, Stats } from "./types";

type BookRow = {
  id: number;
  slug: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  year: number;
  stock_total: number;
  stock_available: number;
  synopsis: string;
  shelf: string;
};

const bookCols = `id, slug, title, author, isbn, category, year, stock_total, stock_available, synopsis, shelf`;

export async function getStats(): Promise<Stats> {
  const rows = await safeQuery<{
    titles: string;
    copies: string;
    members: string;
    active: string;
    overdue: string;
  }>(`
    select
      (select count(*) from books)::text as titles,
      (select coalesce(sum(stock_total),0) from books)::text as copies,
      (select count(*) from members where status = 'aktif')::text as members,
      (select count(*) from loans where returned_at is null)::text as active,
      (select count(*) from loans where returned_at is null and due_at < current_date)::text as overdue
  `);
  if (!rows?.length) return demoStats();
  const r = rows[0];
  const fines = await safeQuery<{ total: string }>(`
    select coalesce(sum(greatest(0, current_date - due_at)) * 1000, 0)::text as total
    from loans where returned_at is null and due_at < current_date
  `);
  return {
    titles: Number(r.titles),
    copies: Number(r.copies),
    members: Number(r.members),
    active: Number(r.active),
    overdue: Number(r.overdue),
    fines: Number(fines?.[0]?.total ?? 0),
  };
}

export async function getBooks(options: { search?: string; category?: string; limit?: number } = {}): Promise<Book[]> {
  const search = options.search?.trim() ?? "";
  const category = options.category?.trim() ?? "";
  const limit = options.limit ?? 60;

  const rows = await safeQuery<BookRow>(
    `select ${bookCols} from books
     where ($1 = '' or title ilike '%' || $1 || '%' or author ilike '%' || $1 || '%' or isbn = $1)
       and ($2 = '' or category = $2)
     order by title asc
     limit $3`,
    [search, category, limit],
  );
  if (rows) return rows;

  return demoBooks
    .filter((b) => !search || `${b.title} ${b.author} ${b.isbn}`.toLowerCase().includes(search.toLowerCase()))
    .filter((b) => !category || b.category === category)
    .slice(0, limit);
}

export async function getBookBySlug(slug: string): Promise<Book | null> {
  const rows = await safeQuery<BookRow>(`select ${bookCols} from books where slug = $1 limit 1`, [slug]);
  if (rows?.length) return rows[0];
  return demoBooks.find((b) => b.slug === slug) ?? null;
}

export async function getCategories(): Promise<Array<{ category: string; total: number }>> {
  const rows = await safeQuery<{ category: string; total: string }>(
    `select category, count(*)::text as total from books group by category order by category asc`,
  );
  if (rows) return rows.map((r) => ({ category: r.category, total: Number(r.total) }));
  const map = new Map<string, number>();
  for (const b of demoBooks) map.set(b.category, (map.get(b.category) ?? 0) + 1);
  return [...map.entries()].map(([category, total]) => ({ category, total })).sort((a, b) => a.category.localeCompare(b.category));
}

type LoanRow = {
  id: number;
  book_id: number;
  member_id: number;
  book_title: string;
  book_slug: string;
  member_name: string;
  member_code: string;
  borrowed_at: string;
  due_at: string;
  returned_at: string | null;
  fine_paid: boolean;
  status: "dipinjam" | "terlambat" | "kembali";
};

const loanSelect = `
  select l.id, l.book_id, l.member_id, b.title as book_title, b.slug as book_slug,
         m.name as member_name, m.code as member_code,
         to_char(l.borrowed_at, 'YYYY-MM-DD') as borrowed_at,
         to_char(l.due_at, 'YYYY-MM-DD') as due_at,
         to_char(l.returned_at, 'YYYY-MM-DD') as returned_at,
         l.fine_paid, l.status
  from loans l
  join books b on b.id = l.book_id
  join members m on m.id = l.member_id
`;

export async function getLoans(filter: "semua" | "dipinjam" | "terlambat" | "kembali" = "semua", limit = 50): Promise<Loan[]> {
  const where =
    filter === "dipinjam"
      ? `where l.returned_at is null and l.due_at >= current_date`
      : filter === "terlambat"
        ? `where l.returned_at is null and l.due_at < current_date`
        : filter === "kembali"
          ? `where l.returned_at is not null`
          : "";
  const rows = await safeQuery<LoanRow>(`${loanSelect} ${where} order by l.borrowed_at desc limit $1`, [limit]);
  if (rows) return rows;
  const loans = demoLoans();
  if (filter === "semua") return loans.slice(0, limit);
  return loans.filter((l) => l.status === filter).slice(0, limit);
}

export async function getMembers(search = ""): Promise<Member[]> {
  const rows = await safeQuery<Member>(
    `select id, code, name, email, phone, to_char(joined_at, 'YYYY-MM-DD') as joined_at, status
     from members
     where ($1 = '' or name ilike '%' || $1 || '%' or code ilike '%' || $1 || '%' or email ilike '%' || $1 || '%')
     order by joined_at desc limit 100`,
    [search.trim()],
  );
  if (rows) return rows;
  return demoMembers.filter(
    (m) => !search || `${m.name} ${m.code} ${m.email}`.toLowerCase().includes(search.toLowerCase()),
  );
}

export async function getFines(): Promise<Loan[]> {
  const rows = await safeQuery<LoanRow>(
    `${loanSelect}
     where (l.returned_at is null and l.due_at < current_date)
        or (l.returned_at is not null and greatest(0, l.returned_at - l.due_at) > 0)
     order by l.due_at asc limit 100`,
  );
  if (rows) return rows;
  return demoLoans()
    .filter((l) => {
      const end = l.returned_at ?? undefined;
      const late = end ? selisihHari(l.due_at, end) : selisihHari(l.due_at, new Date().toISOString().slice(0, 10));
      return late > 0;
    })
    .sort((a, b) => a.due_at.localeCompare(b.due_at));
}

export { statusPinjam };