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
    <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' fill='%230A0A0A'/><circle cx='16' cy='16' r='8' fill='%23F8D028'/></svg>">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..700;1,6..96,400..600&family=Jost:wght@400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="assets/solar-noir-php.css">
</head>
<body class="<?= e($bodyClassName) ?>">
<?php if (is_logged_in()): ?>
    <header class="sn-php-masthead">
        <div class="sn-php-masthead-inner">
            <a href="index.php?route=books.index" class="sn-php-brand" aria-label="Katalog MVC Perpustakaan">
                <span class="sn-php-wordmark">KATAL<span class="sn-solar-o" aria-hidden="true"></span><span class="sr-only">O</span>G MVC</span>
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
