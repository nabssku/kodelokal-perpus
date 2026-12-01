import { Pool } from "pg";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL wajib diisi. Contoh: DATABASE_URL=postgresql://… node scripts/seed.mjs");
  process.exit(1);
}

const pool = new Pool({ connectionString: url, ssl: { rejectUnauthorized: false }, max: 2 });

const books = [
  ["laskar-pelangi","Laskar Pelangi","Andrea Hirata","9789793062792","Novel",2005,4,2,"N-01","Sepuluh anak Belitung menempuh sekolah yang nyaris roboh, dengan satu guru yang percaya pada mereka. Kisah tentang pendidikan yang tidak pernah kehabisan alasan untuk bertahan."],
  ["bumi-manusia","Bumi Manusia","Pramoedya Ananta Toer","9789799731234","Novel",1980,3,1,"N-02","Minke, pemuda terpelajar di akhir kolonialisme, berhadapan dengan dinding ras dan kelas. Buku pertama Tetralogi Buru."],
  ["cantik-itu-luka","Cantik Itu Luka","Eka Kurniawan","9786020331946","Novel",2002,2,2,"N-03","Dewi Ayu bangkit dari kuburnya, dan sejarah satu keluarga dibuka lapis demi lapis: kekerasan, kecantikan, dan dendam yang diwariskan."],
  ["perahu-kertas","Perahu Kertas","Dee Lestari","9786020331984","Novel",2009,3,0,"N-04","Kugy ingin jadi penulis dongeng, Keenan ingin jadi pelukis. Dua jalan yang bersinggungan, lalu berpisah, lalu mencari satu sama lain."],
  ["negeri-5-menara","Negeri 5 Menara","Ahmad Fuadi","9789792248067","Novel",2009,4,3,"N-05","Enam santri dari berbagai daerah berbagi satu menara dan satu kalimat: man jadda wajada. Siapa bersungguh-sungguh, akan berhasil."],
  ["pulang","Pulang","Leila S. Chudori","9786020317001","Novel",2012,2,2,"N-06","Dimas Suryo, eksil politik 1965, kembali ke Jakarta setelah puluhan tahun. Sebuah novel tentang negara yang tidak selesai berdamai dengan sejarahnya."],
  ["laut-bercerita","Laut Bercerita","Leila S. Chudori","9786024249940","Novel",2017,3,3,"N-07","Laut yang menyimpan cerita para aktivis yang hilang menjelang 1998, diceritakan oleh mereka yang ditinggalkan."],
  ["filosofi-teras","Filosofi Teras","Henry Manampiring","9786024125183","Nonfiksi",2018,5,2,"F-01","Stoisisme diterjemahkan ke bahasa sehari-hari: membedakan yang bisa dan tidak bisa dikendalikan, lalu hidup dengan lebih tenang."],
  ["atomic-habits","Atomic Habits","James Clear","9780735211292","Nonfiksi",2018,3,1,"F-02","Perubahan besar datang dari kebiasaan kecil yang konsisten. Kerangka empat hukum perubahan perilaku, dengan contoh yang bisa langsung dipakai."],
  ["sapiens","Sapiens: Riwayat Singkat Umat Manusia","Yuval Noah Harari","9780062316097","Sejarah",2011,3,2,"S-01","Dari pemburu-pengumpul sampai revolusi ilmu pengetahuan: bagaimana cerita bersama membentuk peradaban manusia."],
  ["sejarah-indonesia-modern","Sejarah Indonesia Modern 1200–2008","M. C. Ricklefs","9789794616925","Sejarah",2008,2,2,"S-02","Rujukan standar sejarah Indonesia: dari kerajaan-kerajaan awal, kolonialisme, kemerdekaan, sampai reformasi."],
  ["clean-code","Clean Code","Robert C. Martin","9780132350884","Teknologi",2008,3,1,"T-01","Kode yang baik dibaca seperti prosa. Prinsip penamaan, fungsi, komentar, dan penanganan error yang membuat perangkat lunak bertahan."],
  ["designing-data-intensive-applications","Designing Data-Intensive Applications","Martin Kleppmann","9781449373320","Teknologi",2017,2,0,"T-02","Keandalan, skalabilitas, dan pemeliharaan sistem data: dari penyimpanan sampai konsensus terdistribusi."],
  ["the-pragmatic-programmer","The Pragmatic Programmer","Andrew Hunt, David Thomas","9780135957059","Teknologi",1999,2,2,"T-03","Kebiasaan dan sikap seorang programmer yang baik: ortogonalitas, DRY, otomatisasi, dan tanggung jawab atas kode sendiri."],
  ["algoritma-dan-pemrograman","Algoritma dan Pemrograman","Rinaldi Munir","9786021515116","Teknologi",2016,4,4,"T-04","Dasar algoritma dan pemrograman terstruktur, ditulis untuk mahasiswa informatika Indonesia dengan contoh bertahap."],
  ["matematika-diskrit","Matematika Diskrit","Rinaldi Munir","9786021515222","Sains",2012,3,2,"M-01","Logika, himpunan, relasi, kombinatorika, dan graf: fondasi matematis yang dipakai sehari-hari di ilmu komputer."],
  ["manajemen-pemasaran","Manajemen Pemasaran","Philip Kotler, Kevin Lane Keller","9780133856460","Bisnis",2015,2,1,"B-01","Kerangka pemasaran modern: segmentasi, positioning, bauran pemasaran, dan pengukuran nilai pelanggan."],
  ["refactoring","Refactoring: Improving the Design of Existing Code","Martin Fowler","9780134757599","Teknologi",2018,2,1,"T-05","Katalog bau kode dan langkah perbaikannya, dengan prinsip: ubah struktur tanpa mengubah perilaku."],
];

const members = [
  ["AGT-2401","Nadia Prameswari","nadia.prameswari@mail.com","0812-3344-9011","2024-02-11","aktif"],
  ["AGT-2402","Bagas Wicaksono","bagas.wicaksono@mail.com","0813-8877-2104","2024-03-02","aktif"],
  ["AGT-2403","Siti Rahmawati","siti.rahmawati@mail.com","0857-2210-8842","2024-05-19","aktif"],
  ["AGT-2404","Rendra Kusuma","rendra.kusuma@mail.com","0821-4433-7781","2024-08-04","aktif"],
  ["AGT-2405","Ayu Lestari","ayu.lestari@mail.com","0819-3322-6710","2024-09-23","aktif"],
  ["AGT-2501","Farhan Maulana","farhan.maulana@mail.com","0812-9081-3345","2025-01-15","aktif"],
  ["AGT-2502","Intan Permata","intan.permata@mail.com","0856-7712-9903","2025-02-27","aktif"],
  ["AGT-2503","Yoga Pratama","yoga.pratama@mail.com","0813-1190-4426","2025-04-08","aktif"],
  ["AGT-2504","Melati Sari","melati.sari@mail.com","0822-6654-1180","2025-06-12","aktif"],
  ["AGT-2505","Rizka Amalia","rizka.amalia@mail.com","0817-4432-5509","2025-09-01","nonaktif"],
];

// [bookSlug, memberCode, borrowedDaysAgo, returnedDaysAgo|null, finePaid]
const loans = [
  ["laskar-pelangi","AGT-2401",9,null,false],
  ["bumi-manusia","AGT-2402",14,null,false],
  ["perahu-kertas","AGT-2403",6,null,false],
  ["filosofi-teras","AGT-2404",20,3,false],
  ["atomic-habits","AGT-2405",11,null,false],
  ["clean-code","AGT-2501",25,12,true],
  ["designing-data-intensive-applications","AGT-2502",4,null,false],
  ["cantik-itu-luka","AGT-2503",31,20,false],
  ["refactoring","AGT-2504",7,1,false],
  ["negeri-5-menara","AGT-2505",45,40,true],
  ["matematika-diskrit","AGT-2401",2,null,false],
  ["sejarah-indonesia-modern","AGT-2403",18,8,true],
  ["laut-bercerita","AGT-2405",5,null,false],
];

const ddl = `
create table if not exists books (
  id serial primary key,
  slug text not null unique,
  title text not null,
  author text not null,
  isbn text not null default '-',
  category text not null default 'Umum',
  year int not null default extract(year from now())::int,
  stock_total int not null default 1,
  stock_available int not null default 1,
  synopsis text not null default '',
  shelf text not null default 'U-01',
  created_at timestamptz not null default now()
);
create table if not exists members (
  id serial primary key,
  code text not null unique,
  name text not null,
  email text not null,
  phone text not null default '-',
  joined_at date not null default current_date,
  status text not null default 'aktif',
  created_at timestamptz not null default now()
);
create table if not exists loans (
  id serial primary key,
  book_id int not null references books(id) on delete restrict,
  member_id int not null references members(id) on delete restrict,
  borrowed_at date not null default current_date,
  due_at date not null default current_date + 7,
  returned_at date,
  fine_paid boolean not null default false,
  status text not null default 'dipinjam',
  created_at timestamptz not null default now()
);
create index if not exists loans_active_idx on loans (returned_at) where returned_at is null;
create index if not exists books_category_idx on books (category);
`;

try {
  await pool.query(ddl);
  await pool.query("truncate table loans, books, members restart identity cascade");

  for (const b of books) {
    await pool.query(
      `insert into books (slug,title,author,isbn,category,year,stock_total,stock_available,synopsis,shelf)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
      b,
    );
  }
  for (const m of members) {
    await pool.query(
      `insert into members (code,name,email,phone,joined_at,status) values ($1,$2,$3,$4,$5,$6)`,
      m,
    );
  }
  for (const [bookSlug, memberCode, borrowed, returned, paid] of loans) {
    await pool.query(
      `insert into loans (book_id, member_id, borrowed_at, due_at, returned_at, fine_paid, status)
       select b.id, m.id,
              current_date - $3::int,
              current_date - $3::int + 7,
              case when $4::int is null then null else current_date - $4::int end,
              $5,
              case when $4::int is null then 'dipinjam' else 'kembali' end
       from books b, members m where b.slug = $1 and m.code = $2`,
      [bookSlug, memberCode, borrowed, returned, paid],
    );
  }

  const counts = await pool.query(
    "select (select count(*) from books) books, (select count(*) from members) members, (select count(*) from loans) loans",
  );
  console.log("seed selesai:", counts.rows[0]);
} catch (error) {
  console.error("seed gagal:", error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}