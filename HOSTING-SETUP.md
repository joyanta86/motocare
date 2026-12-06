# Motocare booking requests on Domainhotelli

The site remains a static preview in Git until the client approves. The PHP API in `api/` is for the Domainhotelli web hotel; GitHub Pages cannot run PHP or connect to its MySQL database.

## GitHub Pages test preview

On the `github.io` preview only, a booking is saved in that browser's local storage and then opens a prefilled WhatsApp message. The preview admin page opens without a server login and can display/update those same browser-local requests. This is for reviewing the experience; it does not send requests to the owner, synchronize between devices, or make changes to the hosted site. A visitor should only send the WhatsApp message if they intend to make a real booking. The public GitHub Pages URL becomes current after the code is committed and pushed.

## What the request flow does

1. The booking form requires a phone number so Motocare can reply.
2. The PHP endpoint validates the form, rate-limits repeat submissions, and stores the request in MySQL using prepared statements.
3. Only after a successful save does the customer's browser open a prefilled WhatsApp message to Motocare. The customer still taps Send in WhatsApp.
4. An authenticated admin can see requests, refresh the list, update status, and open a prefilled WhatsApp reply to the customer's number. Sending the reply still requires the owner to tap Send in WhatsApp.

## Configure after client approval

1. In Domainhotelli's hosting panel, create a MySQL database and database user. Use the database host shown by that account; do not assume it is `localhost`.
2. Import `api/schema.sql` in phpMyAdmin.
3. Copy `api/config.example.php` to `api/config.php` on the PHP host. Fill in the database DSN, database username/password, a new admin ID, a password hash, and a random CSRF secret. Do not copy the Domainhotelli account password into this file.
4. Use PHP 8.1+ with PDO MySQL enabled. Keep HTTPS enabled so the admin session cookie is secure.
5. Upload the site and `api/` folder to the Domainhotelli web root only after approval. Keep `api/config.php` out of Git; `.gitignore` already excludes it and `api/.htaccess` blocks direct web access.
6. Verify a customer booking appears in the admin request list, its WhatsApp message opens, status updates persist, and the reply link targets the customer's phone.

The Domainhotelli documentation describes database creation and phpMyAdmin access in its [manual transfer guide](https://www.domainhotelli.fi/ohjeet/wordpress/wordpress-sivuston-manuaalinen-siirto-domainhotelliin/) and its [MySQL host guide](https://www.domainhotelli.fi/ohjeet/kotisivut/mysql-palvelimen-osoite/). The account login itself is not needed in Git or in the site code.
