"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hasDb, pool, q } from "@/lib/db";

function must(error: string, path: string): never {
  redirect(`${path}?err=${encodeURIComponent(error)}`);
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70);
}

export async function createBook(formData: FormData) {
  if (!hasDb()) must("Database belum tersambung.", "/dashboard/buku");
  const title = String(formData.get("title") ?? "").trim();
  const author = String(formData.get("author") ?? "").trim();
  const isbn = String(formData.get("isbn") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim() || "Umum";
  const year = Number(formData.get("year") ?? 0) || new Date().getFullYear();
  const shelf = String(formData.get("shelf") ?? "").trim() || "U-01";
  const stock = Math.max(0, Math.min(999, Number(formData.get("stock") ?? 1)));
  const synopsis = String(formData.get("synopsis") ?? "").trim();

  if (!title || !author) must("Judul dan penulis wajib diisi.", "/dashboard/buku");

  const base = slugify(title) || "buku";
  const existing = await q<{ slug: string }>(`select slug from books where slug like $1`, [`${base}%`]);
  const slug = existing.some((r) => r.slug === base) ? `${base}-${existing.length + 1}` : base;

  await q(
    `insert into books (slug, title, author, isbn, category, year, stock_total, stock_available, synopsis, shelf)
     values ($1,$2,$3,$4,$5,$6,$7,$7,$8,$9)`,
    [slug, title, author, isbn || "-", category, year, stock, synopsis || "Belum ada sinopsis.", shelf],
  );
  revalidatePath("/dashboard/buku");
  revalidatePath("/katalog");
  redirect("/dashboard/buku?ok=Buku%20ditambahkan.");
}

export async function updateStock(formData: FormData) {
  if (!hasDb()) must("Database belum tersambung.", "/dashboard/buku");
  const id = Number(formData.get("id"));
  const delta = Number(formData.get("delta"));
  if (!id || !Number.isFinite(delta)) must("Data stok tidak valid.", "/dashboard/buku");
  await q(
    `update books
     set stock_total = greatest(0, stock_total + $2::int),
         stock_available = greatest(0, stock_available + $2::int)
     where id = $1 and greatest(0, stock_total + $2::int) >= (stock_total - stock_available)`,
    [id, delta],
  );
  await q(`update books set stock_available = stock_total where stock_available > stock_total and id = $1`, [id]);
  revalidatePath("/dashboard/buku");
  revalidatePath("/katalog");
}

export async function createMember(formData: FormData) {
  if (!hasDb()) must("Database belum tersambung.", "/dashboard/anggota");
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  if (!name || !email) must("Nama dan email wajib diisi.", "/dashboard/anggota");

  const rows = await q<{ code: string }>(
    `select 'AGT-' || to_char(now(), 'YY') || lpad((count(*) + 1)::text, 3, '0') as code from members`,
  );
  let code = rows[0]?.code ?? `AGT-${Date.now().toString().slice(-5)}`;
  const clash = await q<{ id: number }>(`select id from members where code = $1`, [code]);
  if (clash.length) code = `AGT-${Date.now().toString().slice(-5)}`;

  await q(
    `insert into members (code, name, email, phone, joined_at, status) values ($1,$2,$3,$4,current_date,'aktif')`,
    [code, name, email, phone || "-"],
  );
  revalidatePath("/dashboard/anggota");
  redirect("/dashboard/anggota?ok=Anggota%20ditambahkan.");
}

export async function toggleMember(formData: FormData) {
  if (!hasDb()) must("Database belum tersambung.", "/dashboard/anggota");
  const id = Number(formData.get("id"));
  await q(`update members set status = case when status = 'aktif' then 'nonaktif' else 'aktif' end where id = $1`, [id]);
  revalidatePath("/dashboard/anggota");
}

export async function createLoan(formData: FormData) {
  if (!hasDb()) must("Database belum tersambung.", "/dashboard/peminjaman");
  const bookId = Number(formData.get("book_id"));
  const memberId = Number(formData.get("member_id"));
  const days = Math.max(1, Math.min(30, Number(formData.get("days") ?? 7)));
  if (!bookId || !memberId) must("Pilih buku dan anggota.", "/dashboard/peminjaman");

  const client = await pool().connect();
  try {
    await client.query("begin");
    const stock = await client.query<{ stock_available: number }>(
      `select stock_available from books where id = $1 for update`,
      [bookId],
    );
    if (!stock.rows.length || stock.rows[0].stock_available < 1) {
      await client.query("rollback");
      must("Stok buku ini habis.", "/dashboard/peminjaman");
    }
    const member = await client.query<{ status: string }>(`select status from members where id = $1`, [memberId]);
    if (!member.rows.length || member.rows[0].status !== "aktif") {
      await client.query("rollback");
      must("Anggota tidak aktif.", "/dashboard/peminjaman");
    }
    await client.query(
      `insert into loans (book_id, member_id, borrowed_at, due_at) values ($1,$2,current_date,current_date + $3::int)`,
      [bookId, memberId, days],
    );
    await client.query(`update books set stock_available = stock_available - 1 where id = $1`, [bookId]);
    await client.query("commit");
  } catch (error) {
    await client.query("rollback").catch(() => {});
    throw error;
  } finally {
    client.release();
  }
  revalidatePath("/dashboard/peminjaman");
  revalidatePath("/dashboard");
  revalidatePath("/katalog");
  redirect("/dashboard/peminjaman?ok=Peminjaman%20dicatat.");
}

export async function returnLoan(formData: FormData) {
  if (!hasDb()) must("Database belum tersambung.", "/dashboard/peminjaman");
  const id = Number(formData.get("id"));
  if (!id) must("Peminjaman tidak valid.", "/dashboard/peminjaman");

  const client = await pool().connect();
  try {
    await client.query("begin");
    const loan = await client.query<{ book_id: number; returned_at: string | null }>(
      `select book_id, returned_at from loans where id = $1 for update`,
      [id],
    );
    if (!loan.rows.length) {
      await client.query("rollback");
      must("Peminjaman tidak ditemukan.", "/dashboard/peminjaman");
    }
    if (loan.rows[0].returned_at) {
      await client.query("rollback");
      must("Buku ini sudah dikembalikan.", "/dashboard/peminjaman");
    }
    await client.query(`update loans set returned_at = current_date, status = 'kembali' where id = $1`, [id]);
    await client.query(
      `update books set stock_available = least(stock_total, stock_available + 1) where id = $1`,
      [loan.rows[0].book_id],
    );
    await client.query("commit");
  } catch (error) {
    await client.query("rollback").catch(() => {});
    throw error;
  } finally {
    client.release();
  }
  revalidatePath("/dashboard/peminjaman");
  revalidatePath("/dashboard/denda");
  revalidatePath("/dashboard");
  revalidatePath("/katalog");
  redirect("/dashboard/peminjaman?ok=Pengembalian%20dicatat.");
}

export async function payFine(formData: FormData) {
  if (!hasDb()) must("Database belum tersambung.", "/dashboard/denda");
  const id = Number(formData.get("id"));
  await q(`update loans set fine_paid = true where id = $1`, [id]);
  revalidatePath("/dashboard/denda");
}