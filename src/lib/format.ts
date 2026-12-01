const rp = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function rupiah(value: number) {
  return rp.format(value);
}

export function nomor(value: number) {
  return new Intl.NumberFormat("id-ID").format(value);
}

export function tanggal(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function tanggalPanjang(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function hariIni() {
  const now = new Date();
  const jakarta = new Date(now.getTime() + 7 * 60 * 60 * 1000);
  return jakarta.toISOString().slice(0, 10);
}

export function geserHari(days: number) {
  const now = new Date();
  now.setUTCDate(now.getUTCDate() + days);
  return now.toISOString().slice(0, 10);
}

export function selisihHari(dari: string, sampai: string) {
  const a = new Date(`${dari}T00:00:00Z`).getTime();
  const b = new Date(`${sampai}T00:00:00Z`).getTime();
  return Math.round((b - a) / 86_400_000);
}

export const DENDA_PER_HARI = 1000;

export function denda(hariTerlambat: number) {
  return Math.max(0, hariTerlambat) * DENDA_PER_HARI;
}

export function statusPinjam(loan: { returned_at: string | null; due_at: string }): "dipinjam" | "terlambat" | "kembali" {
  if (loan.returned_at) return "kembali";
  return selisihHari(loan.due_at, hariIni()) > 0 ? "terlambat" : "dipinjam";
}