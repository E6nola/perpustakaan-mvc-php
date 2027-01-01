<?php
$pageTitle = $title ?? 'Aplikasi Inventaris Perpustakaan';
$bodyClassName = $bodyClass ?? '';
$flashSuccess = get_flash('success');
$flashError = get_flash('error');
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= e($pageTitle) ?></title>
    <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%231D1D1F'/%3E%3Ccircle cx='16' cy='16' r='6' fill='%23FFFFFF'/%3E%3C/svg%3E">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400..600;1,6..72,400..500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="assets/paper-ink-php.css">
</head>
<body class="<?= e($bodyClassName) ?>">
<?php if (is_logged_in()): ?>
    <header class="sn-php-masthead">
        <div class="sn-php-masthead-inner">
            <a href="index.php?route=books.index" class="sn-php-brand" aria-label="Katalog MVC Perpustakaan">
                <span class="sn-php-wordmark">KATALOG MVC</span>
            </a>
            <div class="sn-php-user-bar">
                <span>Masuk sebagai <strong><?= e($_SESSION['user']['username']) ?></strong> · <?= is_admin() ? 'Admin' : 'Anggota' ?></span>
                <form method="POST" action="index.php?route=logout" style="margin:0;">
                    <?= csrf_input() ?>
                    <button type="submit" class="sn-btn sn-btn-hairline sn-btn-sm">Keluar</button>
                </form>
            </div>
        </div>
    </header>
<?php endif; ?>
    <main class="sn-php-shell">
        <?php if ($flashSuccess): ?>
            <div class="sn-flash" role="status">
                <span class="sn-flash-dot" aria-hidden="true"></span>
                <span><?= e($flashSuccess) ?></span>
            </div>
        <?php endif; ?>
        <?php if ($flashError): ?>
            <div class="sn-flash is-error" role="alert">
                <span class="sn-flash-dot" aria-hidden="true"></span>
                <span><?= e($flashError) ?></span>
            </div>
        <?php endif; ?>
