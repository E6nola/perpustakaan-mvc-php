<?php
$isEdit = isset($book['id']);
?>
<section class="sn-php-head">
    <div>
        <h1 class="sn-php-h1"><?= e($formTitle) ?></h1>
        <p class="sn-php-sub">Lengkapi data katalog inventaris dan unggah gambar sampul jika tersedia.</p>
    </div>
    <a href="index.php?route=books.index" class="sn-btn sn-btn-hairline">Kembali ke Katalog</a>
</section>

<form method="POST" action="index.php?route=<?= e($action) ?>" enctype="multipart/form-data" class="sn-form-phi">
    <?= csrf_input() ?>
    <?php if ($isEdit): ?>
        <input type="hidden" name="id" value="<?= e((string) $book['id']) ?>">
    <?php endif; ?>

    <div>
        <div class="sn-form-grid">
            <div class="sn-span-2">
                <label for="judul" class="sn-label">Judul Buku</label>
                <input type="text" class="sn-input" id="judul" name="judul" value="<?= e($book['judul']) ?>" required>
            </div>
            <div>
                <label for="pengarang" class="sn-label">Pengarang</label>
                <input type="text" class="sn-input" id="pengarang" name="pengarang" value="<?= e($book['pengarang']) ?>" required>
            </div>
            <div>
                <label for="tahun" class="sn-label">Tahun Terbit</label>
                <input type="number" class="sn-input sn-tabular" id="tahun" name="tahun" min="1900" max="<?= e((string) ((int) date('Y') + 1)) ?>" value="<?= e((string) $book['tahun']) ?>" required>
            </div>
            <div>
                <label for="stok" class="sn-label">Stok Eksemplar</label>
                <input type="number" class="sn-input sn-tabular" id="stok" name="stok" min="0" value="<?= e((string) $book['stok']) ?>" required>
            </div>
            <div>
                <label for="status" class="sn-label">Status Ketersediaan</label>
                <select class="sn-select" id="status" name="status" required>
                    <option value="Tersedia" <?= selected((string) $book['status'], 'Tersedia') ?>>Tersedia</option>
                    <option value="Dipinjam" <?= selected((string) $book['status'], 'Dipinjam') ?>>Dipinjam</option>
                </select>
            </div>
            <div class="sn-span-2">
                <label for="gambar" class="sn-label">Gambar Sampul (JPG / PNG)</label>
                <input type="file" class="sn-input" id="gambar" name="gambar" accept=".jpg,.jpeg,.png">
                <div class="sn-field-hint">Maksimal 2MB. Sistem otomatis membentuk gambar utama dan thumbnail katalog.</div>
            </div>
        </div>

        <div style="display:flex;gap:12px;margin-top:32px;flex-wrap:wrap;">
            <button type="submit" class="sn-btn sn-btn-solar"><?= e($buttonLabel) ?> <span aria-hidden="true">&#8599;</span></button>
            <a href="index.php?route=books.index" class="sn-btn sn-btn-hairline">Batal</a>
        </div>
    </div>

    <aside class="sn-preview-col" aria-label="Pratinjau sampul buku">
        <div class="sn-php-metric-label">Pratinjau Sampul</div>
        <?php if (!empty($book['thumbpath'])): ?>
            <img src="<?= e($book['thumbpath']) ?>" alt="Thumbnail sampul buku" id="preview-cover" class="sn-preview-img">
        <?php else: ?>
            <img src="" alt="Pratinjau sampul buku" id="preview-cover" class="sn-preview-img d-none">
            <div class="sn-preview-img" id="empty-cover-box" style="display:flex;align-items:center;justify-content:center;color:#636560;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;">
                Belum Ada Sampul
            </div>
        <?php endif; ?>
        <?php if (!empty($book['gambar'])): ?>
            <a href="<?= e($book['gambar']) ?>" target="_blank" rel="noopener" class="sn-btn sn-btn-hairline sn-btn-sm">Lihat Sampul Asli</a>
        <?php endif; ?>
    </aside>
</form>
