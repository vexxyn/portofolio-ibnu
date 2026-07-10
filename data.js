/* ====================================================================
   INI SATU-SATUNYA FILE YANG PERLU KAMU EDIT UNTUK GANTI ISI PORTOFOLIO.
   Ganti teks di dalam tanda kutip " ... " sesuai data kamu.
   Jangan hapus tanda kutip, koma, atau kurung kurawal { } dan siku [ ].
   Setelah selesai, simpan file ini lalu buka ulang index.html di browser.
   ==================================================================== */

const DATA_SITUS = {

  // Nama kamu (muncul besar di hero & pojok kiri atas)
  nama: "Ibnu Azzam Ar'rasyid",

  // Inisial singkat untuk pojok kiri atas navigasi, misal "AR"
  inisial: "IAA.",

  // Profesi / peran kamu
  peran: "frontend devloper",

  // Status ketersediaan, muncul di atas nama dengan titik kecil
  status: "Tersedia untuk proyek baru",

  // Kalimat pembuka singkat di bawah nama (1-2 kalimat cukup)
  bio: "Saya merancang pengembangan website  yang tenang, jelas, dan mudah dipakai — dengan perhatian pada detail kecil yang sering dilewatkan orang lain.",

  // Paragraf "Tentang" — bisa lebih dari satu paragraf, tinggal tambah baris baru di dalam { }
  tentang: [
    "Saya sudah bekerja lebih dari lima tahun di persimpangan website dan teknologi, membantu tim kecil maupun perusahaan membangun produk yang terasa personal.",
    "Di luar pekerjaan, saya suka fotografi jalanan, membaca buku, dan meminum kopi."
  ],

  // Daftar proyek/karya. Bisa tambah atau hapus item dengan menyalin/menghapus satu blok { ... },
  proyek: [
    {
      tahun: "2025",
      judul: "website - voucher WIfi",
      kategori: "web app",
      gambar: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&q=80",
      tautan: "https://vexxyn.github.io/voucher.tjkt/"
    },
    {
      tahun: "2024",
      judul: "website - pengatur keuangan",
      kategori: "web app",
      gambar: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
      tautan: "https://vexxyn.github.io/keuangan/"
    },
    {
      tahun: "2024",
      judul: "website - calculator",
      kategori: "web app",
      gambar: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&q=80",
      tautan: "https://vexxyn.github.io/calculator/"
    },
    {
      tahun: "2023",
      judul: "website - todo list",
      kategori: "web app",
      gambar: "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=600&q=80",
      tautan: "https://vexxyn.github.io/todo/"
    }
  ],

  // Daftar keahlian, tinggal tambah/kurangi kata di dalam tanda kutip
  keahlian: [
    "UI/UX Design", "Figma", "HTML", "CSS",
    "AI", "Excel", "word", "Konfigurasi router", "instalasi LAN"
  ],

  // Baris ajakan di bagian kontak
  ajakanKontak: "Punya proyek menarik? Mari bicara.",

  // Info kontak yang tampil sebagai tautan
  kontak: [
    { label: "ibnuazzamarrasyid5@gmail.com", tautan: "mailto:ibnuazzamarrasyid5@gmail.com" },
    { label: "Instagram", tautan: "https://www.instagram.com/cvnuxtr?igsh=MWlxbThydWNuMTJpOA==" },
    { label: "LinkedIn", tautan: "https://www.linkedin.com/in/ibnu-azzam-arrasyid-a939b9312?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
  ],

  // Tahun untuk footer (boleh dibiarkan otomatis)
  tahunFooter: new Date().getFullYear()
};
