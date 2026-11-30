<?php
declare(strict_types=1);

/**
 * POST /api/order.php — store an order request (no online payment).
 * We confirm price, delivery and payment with the customer by phone/WhatsApp/email.
 */
require __DIR__ . '/lib/bootstrap.php';

require_method('POST');
require_same_origin();
$in = json_input();
honeypot($in);

$errors = [];
$productId    = enum_field($in, 'product_id', PRODUCTS, $errors, 'coffee');
$roast        = enum_field($in, 'roast', ROASTS, $errors, 'roast');
$size         = enum_field($in, 'size', SIZES, $errors, 'bag size');
$grind        = enum_field($in, 'grind', GRINDS, $errors, 'grind');
$customerType = enum_field($in, 'customer_type', ['retail' => 1, 'wholesale' => 1], $errors, 'customer type');

$quantity = filter_var($in['quantity'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 500]]);
if ($quantity === false) {
    $errors['quantity'] = 'Quantity must be between 1 and 500 bags.';
}

$name     = str_field($in, 'name', 120, true, $errors, 'Name');
$phone    = str_field($in, 'phone', 40, true, $errors, 'Phone');
$email    = str_field($in, 'email', 190, false, $errors, 'Email');
$business = str_field($in, 'business_name', 160, false, $errors, 'Business name');
$address  = str_field($in, 'address', 500, true, $errors, 'Delivery address', true);
$city     = str_field($in, 'city', 120, true, $errors, 'City');
$notes    = str_field($in, 'notes', 2000, false, $errors, 'Notes', true);
validate_phone($phone, true, $errors);
validate_email($email, false, $errors);

if ($errors) {
    respond(422, ['ok' => false, 'error' => 'Please check the highlighted fields.', 'fields' => $errors]);
}

rate_limit('submit', (int) (config()['rate_limit_per_hour'] ?? 10));

$unitPrice = $size === '1kg' ? PRICE_PER_KG_NPR : null;

$pdo = db();
$pdo->beginTransaction();
$stmt = $pdo->prepare(
    'INSERT INTO orders (reference, customer_type, product_id, product_name, roast, size, grind, quantity,
        unit_price_npr, name, phone, email, business_name, address, city, notes)
     VALUES (:ref, :ctype, :pid, :pname, :roast, :size, :grind, :qty, :price, :name, :phone, :email, :biz, :addr, :city, :notes)'
);
$stmt->execute([
    ':ref'   => 'PENDING-' . bin2hex(random_bytes(4)),
    ':ctype' => $customerType,
    ':pid'   => $productId,
    ':pname' => PRODUCTS[$productId],
    ':roast' => $roast,
    ':size'  => $size,
    ':grind' => $grind,
    ':qty'   => $quantity,
    ':price' => $unitPrice,
    ':name'  => $name,
    ':phone' => $phone,
    ':email' => $email !== '' ? $email : null,
    ':biz'   => $business !== '' ? $business : null,
    ':addr'  => $address,
    ':city'  => $city,
    ':notes' => $notes !== '' ? $notes : null,
]);
$id = (int) $pdo->lastInsertId();
$reference = sprintf('SNC-%05d', $id);
$pdo->prepare('UPDATE orders SET reference = ? WHERE id = ?')->execute([$reference, $id]);
$pdo->commit();

$summary = sprintf(
    "%s × %s %s\nRoast: %s · Grind: %s\nPrice: %s",
    $quantity,
    SIZES[$size],
    PRODUCTS[$productId],
    ROASTS[$roast],
    GRINDS[$grind],
    $unitPrice !== null ? 'Rs ' . number_format($unitPrice * $quantity) . ' (Rs ' . number_format($unitPrice) . '/kg)' : 'on request'
);

notify(
    "New order request $reference — $name",
    "Order $reference ($customerType)\n\n$summary\n\nName: $name\nPhone: $phone\nEmail: $email\nBusiness: $business\nAddress: $address, $city\n\nNotes:\n$notes\n",
    $email
);

respond(201, [
    'ok'        => true,
    'reference' => $reference,
    'whatsapp'  => whatsapp_number(),
]);
