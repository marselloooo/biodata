/* =====================================================
   DATA — EDIT BAGIAN INI SAJA UNTUK MENGGANTI ISI WEBSITE
   ===================================================== */
const DATA = {
  nama: "Aditya Pratama",
  headline: ["Mahasiswa Teknik Informatika", "Calon Web Developer", "UI Enthusiast"],
  tentang: "Saya mahasiswa semester 5 yang gemar membangun antarmuka web yang rapi dan mudah dipakai. Saya senang belajar hal baru dan bekerja dalam tim. Saat ini aktif mencari kesempatan magang di bidang pengembangan web.",
  pribadi: { "Domisili":"Palembang, Sumatera Selatan", "Status":"Mahasiswa aktif" },   /* tampil untuk semua orang */
  pribadiPrivat: { "Tempat, tgl lahir":"Palembang, 14 Agustus 2004", "Bahasa":"Indonesia, Inggris" },   /* hanya setelah akses dibuka */
  /* AKSES: hash = SHA-256 dari kode rahasia Anda. Buat di konsol browser (F12):
     crypto.subtle.digest('SHA-256',new TextEncoder().encode('KODE_ANDA')).then(b=>console.log([...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')))
     Kosongkan 'petunjuk' sebelum dipublikasikan. */
  akses: { hash:"d3ad9315b7be5dd53b31a273b3b3aba5defe700808305aa16a3062b76658a791", petunjuk:"Demo: kode akses = demo123" },
  pendidikan: [
    { tahun:"2022 – sekarang", judul:"S1 Teknik Informatika", tempat:"Universitas Contoh Sriwijaya" },
    { tahun:"2019 – 2022", judul:"SMA, jurusan IPA", tempat:"SMA Negeri 1 Palembang" }
  ],
  pengalaman: [
    { tahun:"2025", judul:"Magang Front-end", tempat:"Startup Lokal Digital" },
    { tahun:"2024 – 2025", judul:"Ketua Divisi Web, HIMA TI", tempat:"Organisasi kampus" },
    { tahun:"2023", judul:"Asisten Laboratorium", tempat:"Lab Pemrograman Dasar" }
  ],
  keahlian: [ ["HTML & CSS",90], ["JavaScript",78], ["React",65], ["UI/UX Design",70], ["Git & GitHub",75], ["Node.js",55] ],
  teknologi: ["HTML5","CSS3","JavaScript","React","Tailwind","Figma","Git","Node.js","MySQL"],
  proyek: [
    { judul:"Toko Kopi Online", kategori:"Web", ikon:"☕", desk:"Situs e-commerce kopi lokal dengan keranjang belanja.", link:"#" },
    { judul:"Aplikasi Catatan Kuliah", kategori:"Web", ikon:"📝", desk:"Aplikasi catatan sederhana dengan mode gelap.", link:"#" },
    { judul:"Absensi Mobile", kategori:"Mobile", ikon:"📱", desk:"Prototipe aplikasi absensi berbasis QR.", link:"#" },
    { judul:"Redesain Portal Kampus", kategori:"Desain", ikon:"🎨", desk:"Studi kasus redesain UI portal akademik di Figma.", link:"#" }
  ],
  prestasi: [
    { ikon:"🏆", judul:"Juara 2 Hackathon Kampus", info:"2024" },
    { ikon:"📜", judul:"Sertifikat Responsive Web Design", info:"freeCodeCamp · 2023" },
    { ikon:"🥇", judul:"Mahasiswa Berprestasi Prodi", info:"2025" }
  ],
  hobi: ["🎮 Gaming","📷 Fotografi","🎧 Musik","🏸 Badminton"],
  kontak: { email:"aditya@contoh.com", wa:"6281234567890", instagram:"adityapratama", linkedin:"adityapratama", github:"adityapratama", cv:"#" },
  /* PENGHITUNG PENGUNJUNG
     mode "local"  : disimpan di browser (angka hanya terlihat di perangkat sendiri).
     mode "remote" : penghitung bersama. Isi hitUrl (dipanggil sekali per pengunjung baru)
                     dan getUrl (hanya membaca). Respons JSON harus memuat angka di properti "count". */
  counter: { mode:"local", mulai:0, hitUrl:"", getUrl:"" }
};
