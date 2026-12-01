export type Book = {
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

export type Member = {
  id: number;
  code: string;
  name: string;
  email: string;
  phone: string;
  joined_at: string;
  status: "aktif" | "nonaktif";
};

export type Loan = {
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

export type Stats = {
  titles: number;
  copies: number;
  members: number;
  active: number;
  overdue: number;
  fines: number;
};