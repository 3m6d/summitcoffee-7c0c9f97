<?php
declare(strict_types=1);

/**
 * Shared helpers for the Summit Nepali Coffee API.
 * Every endpoint includes this file first.
 */

const ORDER_STATUSES = ['new', 'confirmed', 'roasting', 'dispatched', 'delivered', 'cancelled'];
const PRODUCTS = [
    'kavre'   => 'Kavre Arabica (1,200 masl)',
    'gorkha'  => 'Gorkha Arabica (1,400 masl)',
    'lamjung' => 'Lamjung Arabica (up to 1,600 masl)',
];
const ROASTS = ['light' => 'Light', 'medium' => 'Medium', 'dark' => 'Dark', 'custom' => 'Custom profile'];
const SIZES = ['1kg' => '1 kg', '500g' => '500 g', '250g' => '250 g'];
const GRINDS = [
    'whole'        => 'Whole bean',
    'espresso'     => 'Ground – Espresso',
    'filter'       => 'Ground – Filter / Pour-over',
    'french-press' => 'Ground – French press',
];
/** Retail price per bag in NPR. Keep in sync with src/data/products.ts. */
const BAG_PRICES_NPR = ['1kg' => 3200, '500g' => 1950, '250g' => 999];
const MESSAGE_TYPES = ['general', 'wholesale', 'green', 'custom_roast'];

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');

set_exception_handler(function (Throwable $e): void {
    error_log('[summit-api] ' . $e->getMessage() . ' @ ' . $e->getFile() . ':' . $e->getLine());
    respond(500, ['ok' => false, 'error' => 'Server error. Please try again or contact us directly.']);
});

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function config(): array
{
    static $config = null;
    if ($config === null) {
        $path = dirname(__DIR__) . '/config.php';
        if (!is_file($path)) {
            respond(503, ['ok' => false, 'error' => 'The website backend is not configured yet.']);
        }
        $config = require $path;
    }
    return $config;
}

function db(): PDO
{
    static $pdo = null;
    if ($pdo === null) {
        $c = config()['db'];
        $pdo = new PDO(
            sprintf('mysql:host=%s;dbname=%s;charset=utf8mb4', $c['host'], $c['name']),
            $c['user'],
            $c['password'],
            [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ]
        );
    }
    return $pdo;
}

function require_method(string ...$methods): void
{
    if (!in_array($_SERVER['REQUEST_METHOD'] ?? 'GET', $methods, true)) {
        header('Allow: ' . implode(', ', $methods));
        respond(405, ['ok' => false, 'error' => 'Method not allowed.']);
    }
}

/** Reject cross-site POSTs: browsers always send Origin on POST fetches. */
function require_same_origin(): void
{
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin === '') {
        return; // non-browser clients (curl) — still protected by rate limiting / auth
    }
    $host = $_SERVER['HTTP_HOST'] ?? '';
    $originHost = parse_url($origin, PHP_URL_HOST) . (parse_url($origin, PHP_URL_PORT) ? ':' . parse_url($origin, PHP_URL_PORT) : '');
    $bare = fn(string $h) => preg_replace('/^www\./', '', strtolower($h));
    if ($bare($originHost) !== $bare($host)) {
        respond(403, ['ok' => false, 'error' => 'Cross-site request refused.']);
    }
}

function json_input(): array
{
    $raw = file_get_contents('php://input', false, null, 0, 65536) ?: '';
    $data = json_decode($raw, true);
    if (!is_array($data)) {
        respond(400, ['ok' => false, 'error' => 'Invalid request body.']);
    }
    return $data;
}

function client_ip(): string
{
    // Behind Hostinger's CDN REMOTE_ADDR is the CDN node, so prefer the forwarded
    // visitor IP. For X-Forwarded-For take the LAST entry: it is the one appended by
    // the proxy in front of us, while earlier entries can be set by the client.
    foreach (['HTTP_CF_CONNECTING_IP', 'HTTP_X_FORWARDED_FOR', 'REMOTE_ADDR'] as $key) {
        if (!empty($_SERVER[$key])) {
            $parts = explode(',', $_SERVER[$key]);
            $ip = trim((string) end($parts));
            if (filter_var($ip, FILTER_VALIDATE_IP)) {
                return $ip;
            }
        }
    }
    return '0.0.0.0';
}

/**
 * Throttle by IP + bucket using the rate_limits table.
 * client_ip() honours forwarding headers, which a client can forge when no proxy
 * overwrites them. Pass $ip = $_SERVER['REMOTE_ADDR'] for a limit that can't be
 * dodged that way (behind a CDN it is shared per CDN node, so keep it generous).
 */
function rate_limit(string $bucket, int $maxPerHour, ?string $ip = null): void
{
    $ipHash = hash('sha256', ($ip ?? client_ip()) . '|' . $bucket);
    $pdo = db();
    $pdo->prepare('DELETE FROM rate_limits WHERE created_at < (NOW() - INTERVAL 1 HOUR)')->execute();
    $stmt = $pdo->prepare('SELECT COUNT(*) FROM rate_limits WHERE ip_hash = ? AND bucket = ?');
    $stmt->execute([$ipHash, $bucket]);
    if ((int) $stmt->fetchColumn() >= $maxPerHour) {
        respond(429, ['ok' => false, 'error' => 'Too many requests. Please try again later or contact us directly.']);
    }
    $pdo->prepare('INSERT INTO rate_limits (ip_hash, bucket) VALUES (?, ?)')->execute([$ipHash, $bucket]);
}

/** Bots fill the hidden "website" field; pretend success so they move on. */
function honeypot(array $in): void
{
    if (!empty($in['website'])) {
        respond(201, ['ok' => true, 'reference' => 'SNC-0']);
    }
}

/** Trimmed single-line/multi-line string with length limits. */
function str_field(array $in, string $key, int $max, bool $required, array &$errors, string $label, bool $multiline = false): string
{
    $v = $in[$key] ?? '';
    if (!is_string($v) && !is_numeric($v)) {
        $v = '';
    }
    $v = trim((string) $v);
    $v = $multiline ? preg_replace("/\r\n?/", "\n", $v) : preg_replace('/\s+/', ' ', $v);
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', (string) $v) ?? '';
    if ($required && $v === '') {
        $errors[$key] = "$label is required.";
    } elseif (mb_strlen($v) > $max) {
        $errors[$key] = "$label is too long (max $max characters).";
    }
    return $v;
}

function enum_field(array $in, string $key, array $allowed, array &$errors, string $label): string
{
    $v = $in[$key] ?? '';
    if (!is_string($v) || !array_key_exists($v, $allowed)) {
        $errors[$key] = "Please choose a valid $label.";
        return '';
    }
    return $v;
}

function validate_email(string $email, bool $required, array &$errors): void
{
    if ($email === '' && !$required) {
        return;
    }
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors['email'] = 'Please enter a valid email address.';
    }
}

function validate_phone(string $phone, bool $required, array &$errors): void
{
    if ($phone === '' && !$required) {
        return;
    }
    $digits = preg_replace('/\D/', '', $phone);
    if (strlen((string) $digits) < 7 || strlen((string) $digits) > 15) {
        $errors['phone'] = 'Please enter a valid phone number.';
    }
}

/** Best-effort notification email. Never blocks or fails the request. */
function notify(string $subject, string $body, string $replyTo = ''): void
{
    $c = config();
    $to = trim((string) ($c['notify_email'] ?? ''));
    if ($to === '' || !function_exists('mail')) {
        return;
    }
    $from = $c['mail_from'] ?? 'no-reply@summitnepalicoffee.com';
    $headers = [
        'From: Summit Nepali Coffee <' . $from . '>',
        'Content-Type: text/plain; charset=UTF-8',
    ];
    if ($replyTo !== '' && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) {
        $headers[] = 'Reply-To: ' . $replyTo;
    }
    $subject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    @mail($to, $subject, $body, implode("\r\n", $headers));
}

function whatsapp_number(): string
{
    return preg_replace('/\D/', '', (string) (config()['whatsapp'] ?? '')) ?? '';
}

/* ---------------- Admin session ---------------- */

function start_admin_session(): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }
    $secure = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
    session_name('snc_admin');
    session_set_cookie_params([
        'lifetime' => 0,
        'path'     => '/api/',
        'secure'   => $secure,
        'httponly' => true,
        'samesite' => 'Strict',
    ]);
    ini_set('session.use_strict_mode', '1');
    session_start();
    if (!empty($_SESSION['admin']) && ($_SESSION['expires'] ?? 0) < time()) {
        $_SESSION = [];
        session_regenerate_id(true);
    }
    if (empty($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
    }
}

function is_admin(): bool
{
    return !empty($_SESSION['admin']);
}

function require_admin(): void
{
    if (!is_admin()) {
        respond(401, ['ok' => false, 'error' => 'Please log in.']);
    }
    $_SESSION['expires'] = time() + 8 * 3600; // sliding 8h session
}

function require_csrf(): void
{
    $token = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
    if (!is_string($token) || !hash_equals((string) ($_SESSION['csrf'] ?? ''), $token)) {
        respond(403, ['ok' => false, 'error' => 'Session expired. Please reload the page.']);
    }
}
