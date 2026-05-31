# 🔒 HTTP Headers Checker — Free Online Security Headers Tool

**Free HTTP Headers Checker.** Inspect response headers, status codes and security headers of any URL instantly. Analyzes HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy and Permissions-Policy. No sign-up, no ads, server-side proxy.

🌐 **Demo en vivo / Live demo:** [miguelacm.es/tools/http-headers](https://miguelacm.es/tools/http-headers)

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## ✨ Features

- **Estado HTTP / HTTP status:** Color-coded badge (2xx green, 3xx blue, 4xx yellow, 5xx red)
- **Tiempo de respuesta / Response time:** Server response time in milliseconds
- **Cabeceras de seguridad / Security headers:** Pass/fail check for 6 critical headers: HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy
- **Todas las cabeceras / All headers:** Full response headers table in a clean monospaced layout
- **Sin CORS / No CORS issues:** Server-side proxy — the Next.js API route makes the HEAD request, so any public URL works
- **Sin servidor extra / No extra server:** Everything runs within the Next.js app, no external proxy needed
- **Embebible / Embeddable:** Use it as an iframe on any website
- **Open source:** MIT license, use it freely

---

## 🚀 Quick start

```bash
git clone https://github.com/m-a-c-m/HttpHeadersChecker.git
cd HttpHeadersChecker
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables (optional)

```env
NEXT_PUBLIC_SITE_URL=https://miguelacm.es/tools/http-headers
NEXT_PUBLIC_EMBED_URL=https://miguelacm.es/embed/http-headers
```

---

## 📦 Embed on your website

### Iframe (plug & play)

```html
<iframe
  src="https://miguelacm.es/embed/http-headers"
  width="100%"
  height="700"
  style="border:none;border-radius:12px;"
  title="HTTP Headers Checker — miguelacm.es"
  loading="lazy"
></iframe>
```

### Link with attribution (recommended for backlink)

```html
<a href="https://miguelacm.es/tools/http-headers" target="_blank" rel="noopener">
  HTTP Headers Checker — free tool by MACM
</a>
```

> 💡 The link option generates a real backlink that benefits the project. Recommended if your platform supports custom HTML.

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org) | 16 | React framework + API routes |
| [TypeScript](https://www.typescriptlang.org) | 5 | Type safety |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Styling |
| [Zod](https://zod.dev) | 3 | Input validation |
| [react-icons](https://react-icons.github.io/react-icons/) | 5 | Icons |

---

## 📄 License

MIT © [Miguel Ángel Colorado Marin (MACM)](https://miguelacm.es)

Built with ❤️ by **[MACM](https://miguelacm.es)** — Full Stack Developer & Cybersecurity Specialist from Guadalajara, Spain.

- 🌐 Portfolio: [miguelacm.es](https://miguelacm.es)
- 💼 LinkedIn: [linkedin.com/in/macm](https://www.linkedin.com/in/macm/)
- 🐙 GitHub: [github.com/m-a-c-m](https://github.com/m-a-c-m)
