# Portofolio Web — Azka Marta Viqar (@azbytex)

Website portofolio bergaya **Dark Modern & Minimalist**, dibangun dengan **React + TypeScript + Vite** dan siap di-deploy ke **Vercel** beserta Serverless Function (`/api/contact`).

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Untuk menguji API serverless `/api/contact` secara lokal, gunakan Vercel CLI:

```bash
npx vercel dev
```

## Kustomisasi Konten

Semua data profil, bio, tech stack, daftar proyek, pengalaman, dan tautan sosial berada di satu file:

- `src/data/portfolio.ts`

## Deploy ke Vercel

1. Push repository ini ke GitHub (`https://github.com/azbytex`), lalu impor repository tersebut di [Vercel](https://vercel.com/new).
2. Vercel akan mendeteksi Vite secara otomatis (`npm run build` → `dist/`) dan mengaktifkan endpoint serverless `api/contact.ts`.
3. (Opsional) Tambahkan environment variable `CONTACT_WEBHOOK_URL` di Project Settings Vercel jika ingin pesan kontak otomatis diteruskan ke Discord/Slack webhook.
