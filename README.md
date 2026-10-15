# Perpustakaan MVC (PHP Native)

Aplikasi web manajemen dan peminjaman buku perpustakaan berbasis PHP native menggunakan arsitektur MVC (Model-View-Controller) dengan router mandiri dan sistem autentikasi sesi.

## Fitur Utama
- **Autentikasi Pengguna**: Registrasi akun dan login berbasis session PHP.
- **Katalog Buku & CRUD**: Menambah, memperbarui, mencari, dan menghapus data buku.
- **Upload Sampul & Thumbnail**: Pengunggahan file gambar sampul buku beserta auto-generate thumbnail resolusi proporsional.
- **Peminjaman Buku**: Pencatatan peminjam, waktu transaksi peminjaman, serta status ketersediaan stok buku secara real-time.

## Teknologi
- PHP 8.x
- MySQL / MariaDB (Prepared Statements)
- Arsitektur MVC (Model-View-Controller)
- HTML5, CSS3, JavaScript

## Menjalankan Aplikasi Secara Lokal
1. Pastikan server web lokal seperti XAMPP atau Laragon aktif (Apache & MySQL).
2. Pindahkan folder proyek ini ke direktori htdocs (misal: C:\xampp\htdocs\perpustakaan-mvc-php).
3. Buat database baru bernama uts_pwl di phpMyAdmin, lalu import berkas database.sql atau gunakan migration pada config/schema.php.
4. Buka browser dan akses:
   `
   http://localhost/perpustakaan-mvc-php/
   `
"@
        gitignore = @"
# Environment & IDE
.env
.vscode/
.idea/
*.log

# OS
Thumbs.db
Desktop.ini
.DS_Store
