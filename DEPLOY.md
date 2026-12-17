# Deployment

The site is a static export. Any web server that can serve files will do; the
included setup uses Docker, Caddy and automatic HTTPS on a VPS.

## Before you deploy

1. Point DNS at the server:
   - `A` record: `alexvillecco.dev` → server IPv4
   - `AAAA` record: `alexvillecco.dev` → server IPv6, if available
   - Optional `www` CNAME or `A` record
2. Open ports `80` and `443` in the firewall.
3. Create a Formspree form and note the ID from its endpoint
   (`https://formspree.io/f/abcxyz` → `abcxyz`).
4. Install Docker Engine and the Compose plugin on the VPS.

## Option A: Docker + Caddy (recommended)

Caddy obtains and renews Let's Encrypt certificates automatically. It needs
ports 80 and 443 reachable from the internet.

```bash
git clone <your-repo-url> portfolio
cd portfolio
cp .env.example .env
```

Edit `.env`:

```dotenv
NEXT_PUBLIC_SITE_URL=https://alexvillecco.dev
NEXT_PUBLIC_FORMSPREE_FORM_ID=abcxyz
SITE_DOMAIN=alexvillecco.dev
```

Build and start:

```bash
docker compose up -d --build
docker compose logs -f web
```

The first request may take a few seconds while the certificate is issued.
Visit `https://alexvillecco.dev` and `https://alexvillecco.dev/es/`.

### Update the site

```bash
git pull
docker compose up -d --build
```

### Useful commands

```bash
docker compose ps
docker compose logs --tail=100 web
docker compose restart web
docker compose down
```

The `caddy_data` volume holds certificates and account keys. Keep it when
recreating containers; deleting it forces a new certificate issuance.

### Change the domain

Update `SITE_DOMAIN` and `NEXT_PUBLIC_SITE_URL` in `.env`, rebuild, and restart.
`NEXT_PUBLIC_*` values are compiled into the static files, so a rebuild is
required.

### Formspree

The contact form posts to `https://formspree.io/f/<id>` from the browser. No
server-side proxy is involved. If the variable is empty at build time, the
contact section shows a direct email link instead of the form.

## Option B: Nginx

Build locally or on the server:

```bash
npm ci
NEXT_PUBLIC_SITE_URL=https://alexvillecco.dev \
NEXT_PUBLIC_FORMSPREE_FORM_ID=abcxyz \
npm run build
```

Copy the export and configure Nginx:

```bash
sudo mkdir -p /var/www/alexvillecco
sudo cp -r out/. /var/www/alexvillecco/
sudo cp deploy/nginx.conf /etc/nginx/sites-available/alexvillecco
sudo ln -s /etc/nginx/sites-available/alexvillecco /etc/nginx/sites-enabled/
sudo nginx -t
```

Replace the domain in the config, then issue a certificate:

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d alexvillecco.dev -d www.alexvillecco.dev
sudo systemctl reload nginx
```

To deploy updates, repeat the build and `cp -r out/. /var/www/alexvillecco/`.

## Option C: Static hosting

`npm run build` writes a self-contained `out/` directory. Upload it to any
static host. Two details matter:

- `trailingSlash: true` means routes are directories with `index.html`
  (`/es/index.html`). The host must resolve `/es/` to that file.
- Set the 404 page to `404.html`.

## Verifying a build

```bash
npm run typecheck
npm run lint
npm run build
npm start          # serves out/ locally
```

Check:

- `/` and `/es/` render in both themes.
- The language switch keeps the current section.
- CV downloads return the two PDFs.
- The contact form returns a success state, or the email fallback appears when
  Formspree is not configured.
- `robots.txt` and `sitemap.xml` point at the production domain.

## Security notes

- The site has no server-side code, cookies, database or authentication.
- Caddy and the Nginx example send HSTS, `X-Content-Type-Options`,
  `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy`.
- Keep the OS and Docker images updated. Rebuild the image after dependency
  updates so the static output and runtime image stay current.
