<?php
declare(strict_types=1);

/**
 * One-time helper: turns your chosen admin password into a hash for
 * config.php → 'admin_password_hash'. It stores nothing.
 * It switches itself off as soon as a hash is set in config.php.
 */
$configPath = __DIR__ . '/config.php';
$config = is_file($configPath) ? require $configPath : [];
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

if (!empty($config['admin_password_hash'])) {
    http_response_code(404);
    echo 'Not found.';
    exit;
}

$hash = '';
$error = '';
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    $pw = (string) ($_POST['password'] ?? '');
    if (strlen($pw) < 10) {
        $error = 'Use at least 10 characters.';
    } else {
        $hash = password_hash($pw, PASSWORD_DEFAULT);
    }
}
$h = fn(string $s) => htmlspecialchars($s, ENT_QUOTES, 'UTF-8');
?>
<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Admin password hash</title>
<style>body{font-family:system-ui,sans-serif;max-width:640px;margin:40px auto;padding:0 16px;background:#1A0F0A;color:#F2E8DF}
input,button{font:inherit;padding:10px;border-radius:4px;border:1px solid #8C6B50}input{width:100%;box-sizing:border-box;background:#2a1a12;color:inherit}
button{background:#A0754A;color:#1A0F0A;cursor:pointer;margin-top:10px}code{display:block;word-break:break-all;background:#2a1a12;padding:12px;border-radius:4px;margin-top:8px}</style>
</head><body>
<h1>Create admin password hash</h1>
<p>Type the password you want for the admin dashboard. Copy the hash into <b>api/config.php</b> as <b>'admin_password_hash'</b>. This page stops working once that is set.</p>
<form method="post"><input type="password" name="password" autocomplete="new-password" required minlength="10" placeholder="New admin password"><button type="submit">Generate hash</button></form>
<?php if ($error): ?><p style="color:#f88"><?= $h($error) ?></p><?php endif; ?>
<?php if ($hash): ?><p>Your hash:</p><code><?= $h($hash) ?></code><?php endif; ?>
</body></html>
