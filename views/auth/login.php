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
            <h2 class="sn-auth-manifesto-title">Katalog &amp; Sirkulasi Perpustakaan Terstruktur.</h2>
            <p style="margin:0;color:#0A0A0A;">Sistem inventaris PHP 8 Native MVC dengan pencatatan koleksi, sampul monograph, dan kendali peminjaman.</p>
        </div>
        <div style="position:relative;z-index:1;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;">
            A12.2024.07163 · Fakultas Teknologi Cerdas (FTC) · UDINUS
        </div>
    </div>

    <div class="sn-auth-workspace">
        <div class="sn-auth-card">
            <h1 class="sn-php-h1" style="font-size:clamp(2rem, 3vw, 2.75rem);">Masuk ke Inventaris</h1>
            <p class="sn-php-sub">Gunakan akun terdaftar untuk mengakses katalog dan sirkulasi buku.</p>

            <form method="POST" action="index.php?route=login.submit" class="sn-auth-form">
                <?= csrf_input() ?>
                <div>
                    <label for="username" class="sn-label">Username</label>
                    <input
                        type="text"
                        class="sn-input"
                        id="username"
                        name="username"
                        value="<?= e(old('username', remembered_username())) ?>"
                        placeholder="Masukkan username"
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
                        placeholder="Masukkan password"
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
                        value="112202407163@mhs.dinus.ac.id"
                        placeholder="Masukkan email"
                        oninput="validateLoginEmail(this)"
                    >
                    <div id="login-email-error" class="sn-field-error" style="display:none;">Isian tidak valid</div>
                </div>
                <label class="sn-check-row" for="remember_username">
                    <input
                        type="checkbox"
                        value="1"
                        id="remember_username"
                        name="remember_username"
                        <?= remembered_username() !== '' ? 'checked' : '' ?>
                    >
                    <span>Ingat username saya</span>
                </label>
                <button type="submit" class="sn-btn sn-btn-solar" style="width:100%;min-height:56px;">
                    Masuk <span aria-hidden="true">&#8599;</span>
                </button>
            </form>

            <div class="sn-auth-footer-links">
                Belum memiliki akun? <a href="index.php?route=register">Registrasi akun baru</a>
            </div>
        </div>
    </div>
</section>

<script>
function validateLoginEmail(input) {
    var errorEl = document.getElementById('login-email-error');
    if (input.value.length > 0 && input.value.indexOf('@') === -1) {
        errorEl.style.display = 'block';
        input.classList.add('is-invalid');
    } else {
        errorEl.style.display = 'none';
        input.classList.remove('is-invalid');
    }
}
</script>
