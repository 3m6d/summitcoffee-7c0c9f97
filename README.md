# Summit Nepali Coffee — summitnepalicoffee.com

React (Vite + Tailwind) frontend with a small PHP + MySQL backend for order requests,
contact/wholesale enquiries and an admin dashboard. Built to run on Hostinger shared hosting.

| Path | What it is |
|---|---|
| `/` `/shop` `/shop/kavre` `/shop/gorkha` `/shop/lamjung` `/story` `/contact` | Public pages |
| `/admin` | Admin dashboard: orders + messages (password protected, not indexed) |
| `/api/order.php` | Order requests (no online payment; you confirm by phone/WhatsApp) |
| `/api/contact.php` | Contact, wholesale / custom-roast and green-bean enquiries |
| `/api/admin.php` | Admin API used by `/admin` |

## Where to change things

| What | File |
|---|---|
| Email, WhatsApp number, phone, social links | `src/config/site.ts` |
| Coffees, 1 kg price, bag sizes, grinds, tasting notes | `src/data/products.ts` |
| Page titles, Google descriptions, structured data | `src/config/seo.ts` (keep product list in sync with `products.ts`) |
| Redirects, HTTPS/www, caching | `public/.htaccess` |
| Database password, admin login, notification email | `public_html/api/config.php` on the server (never in git) |

## First-time setup on Hostinger

1. **Build the site** on your computer (Node 18+):
   ```bash
   npm install
   npm run build
   ```
   This creates `dist/`. It contains every page as ready-made HTML, `sitemap.xml`, `robots.txt`, `.htaccess` and the `api/` folder.

2. **Upload** the *contents* of `dist/` (including the hidden `.htaccess` files) into `public_html/` using hPanel → File Manager or FTP.

3. **Create the database:** hPanel → Databases → MySQL Databases → create a database and user.
   Open phpMyAdmin → select the database → Import → choose `api/schema.sql` from this repo.

4. **Create the config:** in File Manager, copy `public_html/api/config.example.php` to `public_html/api/config.php` and fill in the database name, user and password, and your WhatsApp number.

5. **Set the admin password:** visit `https://summitnepalicoffee.com/api/hash.php`, type a password (10+ characters), and paste the hash it shows into `config.php` as `admin_password_hash`. That page switches itself off once a hash is set.

6. **HTTPS:** hPanel → Security → SSL → turn on **Force HTTPS**.

7. **Log in** at `https://summitnepalicoffee.com/admin`.

8. **Google:** add the site in [Google Search Console](https://search.google.com/search-console), submit `https://summitnepalicoffee.com/sitemap.xml`, and request indexing for `/`, `/shop` and the three product pages.

## Updating the site later

Run `npm run build` and upload `dist/` again. Your server's `api/config.php` is not in `dist/`, so it is never overwritten.

## How orders work

1. The customer picks coffee, roast (light / medium / dark / custom), size (1 kg Rs 3,200; 500 g and 250 g on request) and grind, then sends name, phone, address and notes.
2. The order is saved in MySQL with a reference like `SNC-00012`. The customer gets a button to send the same order to your WhatsApp.
3. You see it in `/admin`. Call or WhatsApp the customer with one tap, agree price, delivery and payment, then move the status: new → confirmed → roasting → dispatched → delivered.
4. Optional: set `notify_email` in `config.php` to also get every order by email.

Spam protection: hidden honeypot field, same-site check and a limit of 10 submissions per visitor per hour (`rate_limit_per_hour`).

## Local development

```bash
npm install
npm run dev        # frontend on http://localhost:8080
npm run dev:api    # PHP API on http://127.0.0.1:8000 (needs PHP 8.1+ and MySQL)
```

For the API locally, create a MySQL database, import `public/api/schema.sql`, and copy `public/api/config.example.php` to `public/api/config.php` (git-ignored).

> **Lovable:** the PHP backend runs on Hostinger only. If you publish from Lovable's own hosting, pages will work but orders, contact forms and `/admin` will not.
