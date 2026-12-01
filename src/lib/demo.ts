import type { Book, Loan, Member } from "./types";
import { geserHari, selisihHari, statusPinjam } from "./format";

const books: Book[] = [
  { id: 1, slug: "laskar-pelangi", title: "Laskar Pelangi", author: "Andrea Hirata", isbn: "9789793062792", category: "Novel", year: 2005, stock_total: 4, stock_available: 2, shelf: "N-01", synopsis: "Sepuluh anak Belitung menempuh sekolah yang nyaris roboh, dengan satu guru yang percaya pada mereka. Kisah tentang pendidikan yang tidak pernah kehabisan alasan untuk bertahan." },
  { id: 2, slug: "bumi-manusia", title: "Bumi Manusia", author: "Pramoedya Ananta Toer", isbn: "9789799731234", category: "Novel", year: 1980, stock_total: 3, stock_available: 1, shelf: "N-02", synopsis: "Minke, pemuda terpelajar di akhir kolonialisme, berhadapan dengan dinding ras dan kelas. Buku pertama Tetralogi Buru." },
  { id: 3, slug: "cantik-itu-luka", title: "Cantik Itu Luka", author: "Eka Kurniawan", isbn: "9786020331946", category: "Novel", year: 2002, stock_total: 2, stock_available: 2, shelf: "N-03", synopsis: "Dewi Ayu bangkit dari kuburnya, dan sejarah satu keluarga dibuka lapis demi lapis: kekerasan, kecantikan, dan dendam yang diwariskan." },
  { id: 4, slug: "perahu-kertas", title: "Perahu Kertas", author: "Dee Lestari", isbn: "9786020331984", category: "Novel", year: 2009, stock_total: 3, stock_available: 0, shelf: "N-04", synopsis: "Kugy ingin jadi penulis dongeng, Keenan ingin jadi pelukis. Dua jalan yang bersinggungan, lalu berpisah, lalu mencari satu sama lain." },
  { id: 5, slug: "negeri-5-menara", title: "Negeri 5 Menara", author: "Ahmad Fuadi", isbn: "9789792248067", category: "Novel", year: 2009, stock_total: 4, stock_available: 3, shelf: "N-05", synopsis: "Enam santri dari berbagai daerah berbagi satu menara dan satu kalimat: man jadda wajada. Siapa bersungguh-sungguh, akan berhasil." },
  { id: 6, slug: "pulang", title: "Pulang", author: "Leila S. Chudori", isbn: "9786020317001", category: "Novel", year: 2012, stock_total: 2, stock_available: 2, shelf: "N-06", synopsis: "Dimas Suryo, eksil politik 1965, kembali ke Jakarta setelah puluhan tahun. Sebuah novel tentang negara yang tidak selesai berdamai dengan sejarahnya." },
  { id: 7, slug: "laut-bercerita", title: "Laut Bercerita", author: "Leila S. Chudori", isbn: "9786024249940", category: "Novel", year: 2017, stock_total: 3, stock_available: 3, shelf: "N-07", synopsis: "Laut yang menyimpan cerita para aktivis yang hilang menjelang 1998, diceritakan oleh mereka yang ditinggalkan." },
  { id: 8, slug: "filosofi-teras", title: "Filosofi Teras", author: "Henry Manampiring", isbn: "9786024125183", category: "Nonfiksi", year: 2018, stock_total: 5, stock_available: 2, shelf: "F-01", synopsis: "Stoisisme diterjemahkan ke bahasa sehari-hari: membedakan yang bisa dan tidak bisa dikendalikan, lalu hidup dengan lebih tenang." },
  { id: 9, slug: "atomic-habits", title: "Atomic Habits", author: "James Clear", isbn: "9780735211292", category: "Nonfiksi", year: 2018, stock_total: 3, stock_available: 1, shelf: "F-02", synopsis: "Perubahan besar datang dari kebiasaan kecil yang konsisten. Kerangka empat hukum perubahan perilaku, dengan contoh yang bisa langsung dipakai." },
  { id: 10, slug: "sapiens", title: "Sapiens: Riwayat Singkat Umat Manusia", author: "Yuval Noah Harari", isbn: "9780062316097", category: "Sejarah", year: 2011, stock_total: 3, stock_available: 2, shelf: "S-01", synopsis: "Dari pemburu-pengumpul sampai revolusi ilmu pengetahuan: bagaimana cerita bersama membentuk peradaban manusia." },
  { id: 11, slug: "sejarah-indonesia-modern", title: "Sejarah Indonesia Modern 1200–2008", author: "M. C. Ricklefs", isbn: "9789794616925", category: "Sejarah", year: 2008, stock_total: 2, stock_available: 2, shelf: "S-02", synopsis: "Rujukan standar sejarah Indonesia: dari kerajaan-kerajaan awal, kolonialisme, kemerdekaan, sampai reformasi." },
  { id: 12, slug: "clean-code", title: "Clean Code", author: "Robert C. Martin", isbn: "9780132350884", category: "Teknologi", year: 2008, stock_total: 3, stock_available: 1, shelf: "T-01", synopsis: "Kode yang baik dibaca seperti prosa. Prinsip penamaan, fungsi, komentar, dan penanganan error yang membuat perangkat lunak bertahan." },
  { id: 13, slug: "designing-data-intensive-applications", title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", isbn: "9781449373320", category: "Teknologi", year: 2017, stock_total: 2, stock_available: 0, shelf: "T-02", synopsis: "Keandalan, skalabilitas, dan pemeliharaan sistem data: dari penyimpanan sampai konsensus terdistribusi." },
  { id: 14, slug: "the-pragmatic-programmer", title: "The Pragmatic Programmer", author: "Andrew Hunt, David Thomas", isbn: "9780135957059", category: "Teknologi", year: 1999, stock_total: 2, stock_available: 2, shelf: "T-03", synopsis: "Kebiasaan dan sikap seorang programmer yang baik: ortogonalitas, DRY, otomatisasi, dan tanggung jawab atas kode sendiri." },
  { id: 15, slug: "algoritma-dan-pemrograman", title: "Algoritma dan Pemrograman", author: "Rinaldi Munir", isbn: "9786021515116", category: "Teknologi", year: 2016, stock_total: 4, stock_available: 4, shelf: "T-04", synopsis: "Dasar algoritma dan pemrograman terstruktur, ditulis untuk mahasiswa informatika Indonesia dengan contoh bertahap." },
  { id: 16, slug: "matematika-diskrit", title: "Matematika Diskrit", author: "Rinaldi Munir", isbn: "9786021515222", category: "Sains", year: 2012, stock_total: 3, stock_available: 2, shelf: "M-01", synopsis: "Logika, himpunan, relasi, kombinatorika, dan graf: fondasi matematis yang dipakai sehari-hari di ilmu komputer." },
  { id: 17, slug: "manajemen-pemasaran", title: "Manajemen Pemasaran", author: "Philip Kotler, Kevin Lane Keller", isbn: "9780133856460", category: "Bisnis", year: 2015, stock_total: 2, stock_available: 1, shelf: "B-01", synopsis: "Kerangka pemasaran modern: segmentasi, positioning, bauran pemasaran, dan pengukuran nilai pelanggan." },
  { id: 18, slug: "refactoring", title: "Refactoring: Improving the Design of Existing Code", author: "Martin Fowler", isbn: "9780134757599", category: "Teknologi", year: 2018, stock_total: 2, stock_available: 1, shelf: "T-05", synopsis: "Katalog bau kode dan langkah perbaikannya, dengan prinsip: ubah struktur tanpa mengubah perilaku." },
];

const members: Member[] = [
  { id: 1, code: "AGT-2401", name: "Nadia Prameswari", email: "nadia.prameswari@mail.com", phone: "0812-3344-9011", joined_at: "2024-02-11", status: "aktif" },
  { id: 2, code: "AGT-2402", name: "Bagas Wicaksono", email: "bagas.wicaksono@mail.com", phone: "0813-8877-2104", joined_at: "2024-03-02", status: "aktif" },
  { id: 3, code: "AGT-2403", name: "Siti Rahmawati", email: "siti.rahmawati@mail.com", phone: "0857-2210-8842", joined_at: "2024-05-19", status: "aktif" },
  { id: 4, code: "AGT-2404", name: "Rendra Kusuma", email: "rendra.kusuma@mail.com", phone: "0821-4433-7781", joined_at: "2024-08-04", status: "aktif" },
  { id: 5, code: "AGT-2405", name: "Ayu Lestari", email: "ayu.lestari@mail.com", phone: "0819-3322-6710", joined_at: "2024-09-23", status: "aktif" },
  { id: 6, code: "AGT-2501", name: "Farhan Maulana", email: "farhan.maulana@mail.com", phone: "0812-9081-3345", joined_at: "2025-01-15", status: "aktif" },
  { id: 7, code: "AGT-2502", name: "Intan Permata", email: "intan.permata@mail.com", phone: "0856-7712-9903", joined_at: "2025-02-27", status: "aktif" },
  { id: 8, code: "AGT-2503", name: "Yoga Pratama", email: "yoga.pratama@mail.com", phone: "0813-1190-4426", joined_at: "2025-04-08", status: "aktif" },
  { id: 9, code: "AGT-2504", name: "Melati Sari", email: "melati.sari@mail.com", phone: "0822-6654-1180", joined_at: "2025-06-12", status: "aktif" },
  { id: 10, code: "AGT-2505", name: "Rizka Amalia", email: "rizka.amalia@mail.com", phone: "0817-4432-5509", joined_at: "2025-09-01", status: "nonaktif" },
];

const rawLoans: Array<[number, number, number, number | null, boolean]> = [
  // [bookId, memberId, borrowedDaysAgo, returnedDaysAgo|null, finePaid]
  [1, 1, 9, null, false],
  [2, 2, 14, null, false],
  [4, 3, 6, null, false],
  [8, 4, 20, 3, false],
  [9, 5, 11, null, false],
  [12, 6, 25, 12, true],
  [13, 7, 4, null, false],
  [3, 8, 31, 20, false],
  [18, 9, 7, 1, false],
  [5, 10, 45, 40, true],
  [16, 1, 2, null, false],
  [11, 3, 18, 8, true],
  [7, 5, 5, null, false],
];

export const demoBooks = books;

export const demoMembers = members;

export function demoLoans(): Loan[] {
  return rawLoans.map(([bookId, memberId, borrowed, returned, finePaid], index) => {
    const book = books.find((b) => b.id === bookId)!;
    const member = members.find((m) => m.id === memberId)!;
    const borrowed_at = geserHari(-borrowed);
    const due_at = geserHari(-borrowed + 7);
    const returned_at = returned === null ? null : geserHari(-returned);
    return {
      id: index + 1,
      book_id: bookId,
      member_id: memberId,
      book_title: book.title,
      book_slug: book.slug,
      member_name: member.name,
      member_code: member.code,
      borrowed_at,
      due_at,
      returned_at,
      fine_paid: finePaid,
      status: statusPinjam({ returned_at, due_at }),
    };
  });
}

export function demoStats() {
  const loans = demoLoans();
  const active = loans.filter((l) => !l.returned_at);
  const overdue = active.filter((l) => selisihHari(l.due_at, geserHari(0)) > 0);
  return {
    titles: books.length,
    copies: books.reduce((sum, b) => sum + b.stock_total, 0),
    members: members.filter((m) => m.status === "aktif").length,
    active: active.length,
    overdue: overdue.length,
    fines: overdue.reduce((sum, l) => sum + selisihHari(l.due_at, geserHari(0)) * 1000, 0),
  };
}