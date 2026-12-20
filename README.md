# Perpustakaan MVC (PHP Native)

Aplikasi manajemen katalog dan sirkulasi peminjaman buku perpustakaan berbasis **PHP 8 Native MVC** dengan autentikasi session, unggah sampul otomatis beserta thumbnail, serta **Live Interactive Demo** di GitHub Pages.

## Live Interactive Demo

**[Buka Live Demo (GitHub Pages)](https://e6nola.github.io/perpustakaan-mvc-php/)**

Fitur yang tersedia pada demo interaktif (`index.html`, `demo.css`, `demo.js`):
- **Katalog Monograf & Pencarian Real-Time**: Pencarian cepat berdasarkan ISBN, judul, pengarang, dan kode rak (`RAK-A01`), dilengkapi filter ketersediaan (*Tersedia*, *Dipinjam*, *Terlambat*) serta strip informasi vertikal per buku.
- **Meja Sirkulasi Tri-Band (`localStorage`)**: Komposer peminjaman, pengembalian, dan CRUD koleksi buku dalam satu panel sinkron beserta ringkasan transaksi aktif dan denda berjalan.
- **Peran Admin & Anggota**: Peralihan peran langsung untuk menguji manajemen katalog (tambah, edit, hapus buku, pendaftaran anggota) maupun alur peminjaman anggota.
- **Kalkulator Denda & Grafik Sirkulasi 7 Hari**: Perhitungan denda otomatis per hari keterlambatan, pita proporsi komposisi eksemplar, grafik SVG mingguan, serta tabel data aksesibel.

## Arsitektur Asli (PHP 8 + MySQL)

Seluruh kode sumber backend tetap dipertahankan utuh:
- `index.php`: Entry point dan router MVC
- `config/` (`database.php`, `helpers.php`, `schema.php`): Koneksi `mysqli`, sanitasi input, unggah thumbnail otomatis, dan auto-migrasi skema database
- `controllers/` (`AuthController.php`, `BookController.php`): Pengendali autentikasi, CRUD koleksi, dan transaksi peminjaman
- `models/` (`Book.php`, `User.php`): Query prepared statements
- `views/` (`auth/`, `books/`, `layouts/`) & `assets/solar-noir-php.css`: Antarmuka editorial responsif selaras dengan demo statis
- `database.sql`: Skema awal database `uts_pwl`
- `uploads/`: Sampul buku dan thumbnail

## Menjalankan Aplikasi PHP Secara Lokal

1. Pastikan server lokal seperti **XAMPP** atau **Laragon** (Apache dan MySQL/MariaDB) aktif.
2. Salin folder repositori ini ke direktori `htdocs/perpustakaan-mvc-php`.
3. Buat database `uts_pwl` di phpMyAdmin lalu impor `database.sql` (atau jalankan langsung untuk auto-migrasi melalui `config/schema.php`).
4. Akses melalui browser:
   ```text
   http://localhost/perpustakaan-mvc-php/
   ```
