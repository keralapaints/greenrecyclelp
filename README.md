# Green Recycle Mission — Landing Page (MERN)

A single-page landing site with a logo-only header, hero section, enquiry form and footer.
Submitted enquiries are **saved to MongoDB** and **emailed to your inbox** (plus an optional
thank-you auto-reply to the person who enquired).

```
grm/
├── client/        React 18 + Vite frontend
└── server/        Express + Mongoose + Nodemailer API
```

---

## 1. Setup

### Server
```bash
cd server
npm install
cp .env.example .env     # then fill in the values
npm run dev              # http://localhost:5000
```

### Client
```bash
cd client
npm install
npm run dev              # http://localhost:5173
```
Vite proxies `/api` to `http://localhost:5000`, so nothing else is needed in development.

---

## 2. Environment variables (`server/.env`)

| Key | What it is |
|---|---|
| `PORT` | API port (default 5000) |
| `MONGO_URI` | Local Mongo or an Atlas connection string |
| `CLIENT_ORIGIN` | Frontend origin(s) allowed by CORS, comma separated |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_SECURE` | Mail server (Gmail: `smtp.gmail.com`, `465`, `true`) |
| `SMTP_USER` / `SMTP_PASS` | Mailbox login. **For Gmail use an App Password, not your real password** |
| `MAIL_TO` | Where enquiry notifications are delivered |
| `MAIL_FROM` | The "from" line on outgoing mail |
| `SEND_AUTOREPLY` | `true` to also send the enquirer a thank-you mail |

### Getting a Gmail App Password
1. Turn on 2-Step Verification on the Google account.
2. Google Account → Security → App passwords.
3. Create one for "Mail", copy the 16 characters into `SMTP_PASS` (no spaces).

Using your own domain (e.g. Zoho / cPanel / Hostinger) works the same way — just put that
provider's SMTP host, port and credentials in.

---

## 3. API

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Health check |
| `POST` | `/api/enquiry` | Save enquiry → send mail. Body: `name, email, phone, city, service, message` |
| `GET` | `/api/enquiry?page=1&limit=20` | List stored enquiries (**add auth before going live**) |

The response returns as soon as the enquiry is saved; mail is sent in the background, so a slow
mail server never makes the visitor wait. The document's `mailSent` flag flips to `true` once
delivery succeeds.

**Spam protection built in:** a hidden honeypot field plus a rate limit of 5 submissions per IP
every 15 minutes.

---

## 4. Production build

**Two services (recommended — e.g. Vercel + Render):**
```bash
cd client && npm run build      # outputs client/dist
```
Set `VITE_API_BASE=https://your-api-domain.com` in `client/.env` before building, and set
`CLIENT_ORIGIN` on the server to your frontend domain.

**One service:** build the client, then start the server with `NODE_ENV=production`. Express
serves `client/dist` and handles the API on the same port.

---

## 5. Replace before launch
- Phone number `+91 90000 00000` — in `Hero.jsx` and `Footer.jsx`
- Email `info@greenrecyclemission.com` — in `Footer.jsx`
- Address, working hours and social links — in `Footer.jsx`
- Hero stat figures — in `Hero.jsx`
- Protect `GET /api/enquiry` with an auth check
