<?php
declare(strict_types=1);

/** POST /api/contact.php — store a contact / wholesale / custom-roast enquiry. */
require __DIR__ . '/lib/bootstrap.php';

require_method('POST');
require_same_origin();
$in = json_input();
honeypot($in);

$errors = [];
$type = $in['type'] ?? '';
if (!is_string($type) || !in_array($type, MESSAGE_TYPES, true)) {
    $errors['type'] = 'Unknown enquiry type.';
}
$name     = str_field($in, 'name', 120, true, $errors, 'Name');
$email    = str_field($in, 'email', 190, true, $errors, 'Email');
$phone    = str_field($in, 'phone', 40, false, $errors, 'Phone');
$business = str_field($in, 'business_name', 160, false, $errors, 'Business name');
$message  = str_field($in, 'message', 4000, true, $errors, 'Message', true);
validate_email($email, true, $errors);
validate_phone($phone, false, $errors);

// Extra per-form fields (volume, region, brewing method...) — short strings only.
$details = [];
if (isset($in['details']) && is_array($in['details'])) {
    foreach (array_slice($in['details'], 0, 10, true) as $k => $v) {
        if (is_string($k) && preg_match('/^[a-z_]{1,30}$/', $k) && (is_string($v) || is_numeric($v))) {
            $v = trim(mb_substr((string) $v, 0, 255));
            if ($v !== '') {
                $details[$k] = $v;
            }
        }
    }
}

if ($errors) {
    respond(422, ['ok' => false, 'error' => 'Please check the highlighted fields.', 'fields' => $errors]);
}

rate_limit('submit', (int) (config()['rate_limit_per_hour'] ?? 10));

$pdo = db();
$pdo->beginTransaction();
$pdo->prepare(
    'INSERT INTO messages (reference, type, name, email, phone, business_name, details, message)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
)->execute([
    'PENDING-' . bin2hex(random_bytes(4)),
    $type,
    $name,
    $email,
    $phone !== '' ? $phone : null,
    $business !== '' ? $business : null,
    $details ? json_encode($details, JSON_UNESCAPED_UNICODE) : null,
    $message,
]);
$id = (int) $pdo->lastInsertId();
$reference = sprintf('MSG-%05d', $id);
$pdo->prepare('UPDATE messages SET reference = ? WHERE id = ?')->execute([$reference, $id]);
$pdo->commit();

$detailText = '';
foreach ($details as $k => $v) {
    $detailText .= ucfirst(str_replace('_', ' ', $k)) . ": $v\n";
}
notify(
    "New $type enquiry $reference — $name",
    "Enquiry $reference ($type)\n\nName: $name\nEmail: $email\nPhone: $phone\nBusiness: $business\n$detailText\n$message\n",
    $email
);

respond(201, ['ok' => true, 'reference' => $reference]);
