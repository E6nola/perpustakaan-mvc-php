<section class="sn-php-head">
    <div>
        <h1 class="sn-php-h1">Inventaris Buku Perpustakaan</h1>
        <p class="sn-php-sub"><?= is_admin() ? 'Kelola koleksi buku, pantau ketersediaan eksemplar, dan perbarui sampul katalog.' : 'Periksa ketersediaan koleksi dan catat peminjaman buku secara langsung.' ?></p>
    </div>
    <?php if (is_admin()): ?>
        <a href="index.php?route=books.create" class="sn-btn sn-btn-solar">
            Tambah Buku <span aria-hidden="true">&#8599;</span>
        </a>
    <?php endif; ?>
</section>

<section class="sn-php-stats" aria-label="Ringkasan inventaris">
    <div class="sn-php-hero-stat">
        <span class="sn-vertical-rl" style="font-size:11px;letter-spacing:0.14em;color:#636560;align-self:center;" aria-hidden="true">KOLEKSI · <?= e(date('Y')) ?></span>
        <div>
            <div style="display:flex;align-items:stretch;gap:10px;">
                <span class="sn-php-focal-num sn-tabular"><?= e((string) $totalStock) ?></span>
                <span class="sn-php-focal-tag sn-vertical-rl sn-tabular"><?= e((string) $availableBooks) ?> TERSEDIA</span>
            </div>
            <div class="sn-php-metric-label" style="margin-top:8px;">Total Stok Eksemplar</div>
        </div>
    </div>

    <div class="sn-php-open-metrics">
        <div class="sn-php-metric">
            <div class="sn-php-metric-label">Total Judul Buku</div>
            <div class="sn-php-metric-val sn-tabular"><?= e((string) $totalBooks) ?></div>
        </div>
        <div class="sn-php-metric">
            <div class="sn-php-metric-label">Status Tersedia</div>
            <div class="sn-php-metric-val sn-tabular"><?= e((string) $availableBooks) ?></div>
        </div>
    </div>
</section>

<section aria-label="Daftar koleksi buku">
    <h2 class="sn-php-section-h2">Daftar Koleksi Buku</h2>
    <p class="sn-php-sub"><?= is_admin() ? 'Data judul, pengarang, tahun terbit, stok, status sirkulasi, dan sampul monograph.' : 'Pilih koleksi berstatus tersedia untuk mengajukan peminjaman.' ?></p>

    <?php if (empty($books)): ?>
        <div class="sn-php-empty">
            Belum ada data buku tercatat. Klik tombol Tambah Buku untuk mulai mengisi katalog.
        </div>
    <?php else: ?>
        <div class="sn-php-table-wrap">
            <table class="sn-php-table">
                <thead>
                    <tr>
                        <th>Sampul</th>
                        <th>Judul Buku</th>
                        <th>Pengarang</th>
                        <th>Tahun</th>
                        <th>Stok</th>
                        <th>Status</th>
                        <th class="is-right">Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach ($books as $book): ?>
                        <tr>
                            <td>
                                <?php if (!empty($book['thumbpath'])): ?>
                                    <img src="<?= e($book['thumbpath']) ?>" alt="Sampul <?= e($book['judul']) ?>" class="sn-php-cover" width="64" height="86">
                                <?php else: ?>
                                    <div class="sn-php-cover-empty">Buku</div>
                                <?php endif; ?>
                            </td>
                            <td>
                                <strong><?= e($book['judul']) ?></strong>
                                <div class="sn-field-hint sn-tabular">Ditambahkan <?= e(date('d M Y', strtotime($book['created_at']))) ?></div>
                            </td>
                            <td><?= e($book['pengarang']) ?></td>
                            <td class="sn-tabular"><?= e((string) $book['tahun']) ?></td>
                            <td class="sn-tabular"><?= e((string) $book['stok']) ?></td>
                            <td>
                                <?php $isAvail = $book['status'] === 'Tersedia'; ?>
                                <span class="sn-php-status">
                                    <span class="sn-dot <?= $isAvail ? 'sn-dot-nominal' : 'sn-dot-active' ?>" aria-hidden="true"></span>
                                    <?= e($book['status']) ?>
                                </span>
                                <?php if (!empty($book['dipinjam_oleh'])): ?>
                                    <div class="sn-field-hint">Terakhir dipinjam: <?= e($book['dipinjam_oleh']) ?></div>
                                <?php endif; ?>
                            </td>
                            <td class="is-right">
                                <div style="display:inline-flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;">
                                    <?php if (is_admin()): ?>
                                        <a href="index.php?route=books.edit&id=<?= e((string) $book['id']) ?>" class="sn-btn sn-btn-hairline sn-btn-sm">
                                            Edit
                                        </a>
                                        <form method="POST" action="index.php?route=books.delete" onsubmit="return confirm('Yakin ingin menghapus data buku ini?');" style="margin:0;">
                                            <?= csrf_input() ?>
                                            <input type="hidden" name="id" value="<?= e((string) $book['id']) ?>">
                                            <button type="submit" class="sn-btn sn-btn-danger sn-btn-sm">Hapus</button>
                                        </form>
                                    <?php else: ?>
                                        <form method="POST" action="index.php?route=books.borrow" style="margin:0;">
                                            <?= csrf_input() ?>
                                            <input type="hidden" name="id" value="<?= e((string) $book['id']) ?>">
                                            <button type="submit" class="sn-btn sn-btn-ink sn-btn-sm" <?= (int) $book['stok'] <= 0 ? 'disabled' : '' ?>>
                                                Pinjam
                                            </button>
                                        </form>
                                    <?php endif; ?>
                                </div>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        </div>

        <?php if (($totalPages ?? 1) > 1): ?>
            <nav aria-label="Pagination buku">
                <ul class="sn-php-pagination">
                    <li class="sn-page-item <?= $currentPage <= 1 ? 'is-disabled' : '' ?>">
                        <a class="sn-page-link" href="index.php?route=books.index&page=<?= max(1, $currentPage - 1) ?>">Sebelumnya</a>
                    </li>
                    <?php for ($page = 1; $page <= $totalPages; $page++): ?>
                        <li class="sn-page-item <?= $page === $currentPage ? 'is-active' : '' ?>">
                            <a class="sn-page-link sn-tabular" href="index.php?route=books.index&page=<?= $page ?>"><?= $page ?></a>
                        </li>
                    <?php endfor; ?>
                    <li class="sn-page-item <?= $currentPage >= $totalPages ? 'is-disabled' : '' ?>">
                        <a class="sn-page-link" href="index.php?route=books.index&page=<?= min($totalPages, $currentPage + 1) ?>">Berikutnya</a>
                    </li>
                </ul>
            </nav>
        <?php endif; ?>
    <?php endif; ?>
</section>
