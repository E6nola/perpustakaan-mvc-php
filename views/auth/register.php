<section class="sn-auth-split">
    <div class="sn-auth-solar">
        <div class="sn-auth-rings" aria-hidden="true">
            <div class="sn-auth-ring"></div>
            <div class="sn-auth-ring"></div>
            <div class="sn-auth-ring"></div>
        </div>
        <div class="sn-php-wordmark" style="position:relative;z-index:1;">
            KATAL<span class="sn-solar-o" style="background:#FFFFFF;" aria-hidden="true"></span><span class="sr-only">O</span>G MVC
        </div>
        <div class="sn-auth-manifesto">
            <h2 class="sn-auth-manifesto-title">Pendaftaran Anggota Sirkulasi.</h2>
            <p style="margin:0;color:#0A0A0A;">Buat akun untuk memantau ketersediaan koleksi dan mencatat peminjaman buku perpustakaan.</p>
        </div>
        <div style="position:relative;z-index:1;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;">
            A12.2024.07163 · Fakultas Teknologi Cerdas (FTC) · UDINUS
        </div>
    </div>

    <div class="sn-auth-workspace">
        <div class="sn-auth-card">
            <h1 class="sn-php-h1" style="font-size:clamp(2rem, 3vw, 2.75rem);">Buat Akun Baru</h1>
            <p class="sn-php-sub">Daftarkan username, password, dan email aktif untuk mulai menggunakan sistem.</p>

            <form method="POST" action="index.php?route=register.submit" class="sn-auth-form">
                <?= csrf_input() ?>
                <div>
                    <label for="username" class="sn-label">Username</label>
                    <input
                        type="text"
                        class="sn-input"
                        id="username"
                        name="username"
                        value="<?= e(old('username')) ?>"
                        placeholder="Minimal 3 karakter"
                        required
                    >
                </div>
                <div>
                    <label for="password" class="sn-label">Password</label>
                    <input
                        type="password"
                        class="sn-input"
                        id="password"
                        name="password"
                        placeholder="Buat password"
                        required
                    >
                </div>
                <div>
                    <label for="password_confirmation" class="sn-label">Konfirmasi Password</label>
                    <input
                        type="password"
                        class="sn-input"
                        id="password_confirmation"
                        name="password_confirmation"
                        placeholder="Ulangi password"
                        required
                    >
                </div>
                <div>
                    <label for="email" class="sn-label">Email</label>
                    <input
                        type="text"
                        class="sn-input"
                        id="email"
                        name="email"
                        value="<?= e(old('email')) ?>"
                        placeholder="Masukkan email"
                        required
                        oninput="validateEmail(this)"
                    >
                    <div id="email-error" class="sn-field-error" style="display:none;">Isian tidak valid</div>
                </div>
                <button type="submit" class="sn-btn sn-btn-solar" style="width:100%;min-height:56px;">
                    Daftarkan Akun <span aria-hidden="true">&#8599;</span>
                </button>
            </form>

            <div class="sn-auth-footer-links">
                Sudah memiliki akun? <a href="index.php?route=login">Masuk sekarang</a>
            </div>
        </div>
    </div>
</section>

<script>
function validateEmail(input) {
    var errorEl = document.getElementById('email-error');
    if (input.value.indexOf('@') === -1) {
        errorEl.style.display = 'block';
        input.classList.add('is-invalid');
    } else {
        errorEl.style.display = 'none';
        input.classList.remove('is-invalid');
    }
}
</script>
