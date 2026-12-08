# Perpustakaan MVC (PHP Native)

Aplikasi manajemen katalog dan sirkulasi peminjaman buku perpustakaan berbasis **PHP 8 Native MVC** dengan autentikasi session, upload sampul otomatis beserta thumbnail, serta **Live Interactive Demo** di GitHub Pages.

## Live Interactive Demo

**[Buka Live Demo (GitHub Pages)](https://e6nola.github.io/perpustakaan-mvc-php/)**

Fitur yang tersedia pada demo interaktif (`index.html`, `demo.css`, `demo.js`):
- **Katalog Buku & Pencarian Real-Time**: Pencarian cepat berdasarkan ISBN, judul, pengarang, kode rak (`RAK-A01`), serta filter ketersediaan (*Tersedia*, *Dipinjam*, *Terlambat*).
- **Alur Peminjaman & Pengembalian (`localStorage`)**: Modal transaksi pinjam/kembali yang otomatis memperbarui stok buku, status sirkulasi, dan dapat di-reset ke kondisi awal kapan saja.
- **Kalkulator Denda Keterlambatan**: Perhitungan denda otomatis berdasarkan selisih tanggal jatuh tempo dengan tarif harian yang dapat disesuaikan.
- **Direktori Anggota Aktif & Grafik SVG**: Daftar peminjam aktif beserta grafik sirkulasi mingguan dinamis.

## Arsitektur Asli (PHP 8 + MySQL)

Seluruh kode sumber backend tetap dipertahankan utuh:
- `index.php` — Entry point & router MVC
- `config/` (`database.php`, `helpers.php`, `schema.php`) — Koneksi `mysqli`, helper sanitasi/upload thumbnail, dan auto-migration skema database
- `controllers/` (`AuthController.php`, `BookController.php`) — Pengendali autentikasi & CRUD + peminjaman buku
- `models/` (`Book.php`, `User.php`) — Query prepared statements
- `views/` (`auth/`, `books/`, `layouts/`) — Antarmuka Bootstrap 5 responsif
- `database.sql` — Skema awal database `uts_pwl`
- `uploads/` — Sampul buku & thumbnail

## Menjalankan Aplikasi PHP Secara Lokal

1. Pastikan server lokal seperti **XAMPP** atau **Laragon** (Apache & MySQL/MariaDB) aktif.
2. Salin folder repositori ini ke direktori `htdocs/perpustakaan-mvc-php`.
3. Buat database `uts_pwl` di phpMyAdmin lalu impor `database.sql` (atau jalankan langsung untuk auto-migrasi melalui `config/schema.php`).
4. Akses melalui browser:
   ```text
   http://localhost/perpustakaan-mvc-php/
   ```
