<?php
declare(strict_types=1);

/**
 * Admin API used by the /admin dashboard.
 *   GET  ?action=me                      → { authenticated, csrf, username }
 *   POST ?action=login   {username, password}
 *   POST ?action=logout
 *   GET  ?action=orders&status=new&q=…   → { orders: [...], counts: {status: n} }
 *   POST ?action=update_order {id, status, admin_note}
 *   GET  ?action=messages&handled=0|1    → { messages: [...] }
 *   POST ?action=update_message {id, handled}
 * Every POST except login needs the X-CSRF-Token header from ?action=me.
 */
require __DIR__ . '/lib/bootstrap.php';

start_admin_session();
$action = $_GET['action'] ?? '';
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'POST') {
    require_same_origin();
}

switch ($action) {
    case 'me':
        require_method('GET');
        respond(200, [
            'ok'            => true,
            'authenticated' => is_admin(),
            'username'      => is_admin() ? $_SESSION['admin'] : null,
            'csrf'          => $_SESSION['csrf'],
            'whatsapp'      => is_admin() ? whatsapp_number() : '',
        ]);

    case 'login':
        require_method('POST');
        $in = json_input();
        $c = config();
        if (empty($c['admin_password_hash'])) {
            respond(503, ['ok' => false, 'error' => 'Admin password is not set. See api/config.php.']);
        }
        rate_limit('login', 10);
        // Second limit on the connecting address, which can't be spoofed with headers.
        rate_limit('login-conn', 30, (string) ($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0'));
        $user = is_string($in['username'] ?? null) ? $in['username'] : '';
        $pass = is_string($in['password'] ?? null) ? $in['password'] : '';
        $userOk = hash_equals((string) $c['admin_username'], $user);
        $passOk = password_verify($pass, (string) $c['admin_password_hash']);
        if (!$userOk || !$passOk) {
            respond(401, ['ok' => false, 'error' => 'Wrong username or password.']);
        }
        session_regenerate_id(true);
        $_SESSION['admin'] = $c['admin_username'];
        $_SESSION['expires'] = time() + 8 * 3600;
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
        respond(200, ['ok' => true, 'csrf' => $_SESSION['csrf'], 'username' => $_SESSION['admin'], 'whatsapp' => whatsapp_number()]);

    case 'logout':
        require_method('POST');
        require_csrf();
        $_SESSION = [];
        session_regenerate_id(true);
        respond(200, ['ok' => true]);

    case 'orders':
        require_method('GET');
        require_admin();
        $where = [];
        $params = [];
        $status = $_GET['status'] ?? '';
        if (is_string($status) && in_array($status, ORDER_STATUSES, true)) {
            $where[] = 'status = ?';
            $params[] = $status;
        }
        $q = is_string($_GET['q'] ?? null) ? trim($_GET['q']) : '';
        if ($q !== '') {
            $where[] = '(reference LIKE ? OR name LIKE ? OR phone LIKE ? OR email LIKE ? OR business_name LIKE ?)';
            $like = '%' . addcslashes(mb_substr($q, 0, 60), '%_\\') . '%';
            array_push($params, $like, $like, $like, $like, $like);
        }
        $sql = 'SELECT * FROM orders' . ($where ? ' WHERE ' . implode(' AND ', $where) : '') . ' ORDER BY id DESC LIMIT 300';
        $stmt = db()->prepare($sql);
        $stmt->execute($params);
        $counts = db()->query('SELECT status, COUNT(*) AS n FROM orders GROUP BY status')->fetchAll(PDO::FETCH_KEY_PAIR);
        respond(200, ['ok' => true, 'orders' => $stmt->fetchAll(), 'counts' => $counts]);

    case 'update_order':
        require_method('POST');
        require_admin();
        require_csrf();
        $in = json_input();
        $id = filter_var($in['id'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
        $status = $in['status'] ?? null;
        if ($id === false || !is_string($status) || !in_array($status, ORDER_STATUSES, true)) {
            respond(422, ['ok' => false, 'error' => 'Invalid order or status.']);
        }
        $note = is_string($in['admin_note'] ?? null) ? mb_substr(trim($in['admin_note']), 0, 2000) : null;
        $stmt = db()->prepare('UPDATE orders SET status = ?, admin_note = ? WHERE id = ?');
        $stmt->execute([$status, $note !== '' ? $note : null, $id]);
        respond(200, ['ok' => true]);

    case 'messages':
        require_method('GET');
        require_admin();
        $handled = $_GET['handled'] ?? '';
        if ($handled === '0' || $handled === '1') {
            $stmt = db()->prepare('SELECT * FROM messages WHERE handled = ? ORDER BY id DESC LIMIT 300');
            $stmt->execute([(int) $handled]);
        } else {
            $stmt = db()->query('SELECT * FROM messages ORDER BY id DESC LIMIT 300');
        }
        $rows = $stmt->fetchAll();
        foreach ($rows as &$row) {
            $row['details'] = $row['details'] ? json_decode($row['details'], true) : null;
        }
        respond(200, ['ok' => true, 'messages' => $rows]);

    case 'update_message':
        require_method('POST');
        require_admin();
        require_csrf();
        $in = json_input();
        $id = filter_var($in['id'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
        if ($id === false) {
            respond(422, ['ok' => false, 'error' => 'Invalid message.']);
        }
        db()->prepare('UPDATE messages SET handled = ? WHERE id = ?')->execute([empty($in['handled']) ? 0 : 1, $id]);
        respond(200, ['ok' => true]);

    default:
        respond(404, ['ok' => false, 'error' => 'Unknown action.']);
}
