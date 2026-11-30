<?php
/**
 * Summit Nepali Coffee — backend configuration.
 *
 * Copy this file to `config.php` in the same folder on the server
 * (public_html/api/config.php) and fill in the values.
 * config.php is git-ignored and blocked from web access by api/.htaccess.
 */
return [
    // Hostinger → Websites → Manage → Databases → MySQL Databases
    'db' => [
        'host'     => 'localhost',
        'name'     => 'u000000000_summit',
        'user'     => 'u000000000_summit',
        'password' => 'CHANGE_ME',
    ],

    // Admin dashboard login (https://summitnepalicoffee.com/admin)
    'admin_username' => 'admin',
    // Leave empty, then open https://summitnepalicoffee.com/api/hash.php to
    // generate a hash for your password and paste it here.
    'admin_password_hash' => '',

    // Optional: also email every new order / message here (uses Hostinger mail()).
    // Leave empty to disable.
    'notify_email' => '',
    // "From" address for those emails — should be a mailbox on your own domain.
    'mail_from' => 'no-reply@summitnepalicoffee.com',

    // Your WhatsApp number, digits only with country code (e.g. 9779812345678).
    // Used for the "Send on WhatsApp" link customers get after ordering.
    'whatsapp' => '',

    // Max submissions per IP address per hour (orders + messages combined).
    'rate_limit_per_hour' => 10,
];
