# Portfolio — Next.js + Tailwind CSS

Portfolio cá nhân, build bằng Next.js (App Router) và Tailwind CSS v4. Prerender tĩnh hoàn toàn.

## Chạy local

```bash
npm install
npm run dev
```

Mở http://localhost:3000.

## Build production

```bash
npm run build
npm start
```

## Cấu trúc

- `app/layout.tsx` — root layout, font Geist, script chống flash theme
- `app/page.tsx` — toàn bộ nội dung trang (Tailwind utility classes)
- `app/globals.css` — Tailwind v4, design tokens light/dark, hero grid backdrop
- `components/ThemeToggle.tsx` — nút chuyển dark/light (lưu vào localStorage)

## Assets cần có trong `public/`

- `portrait.png` — ảnh chân dung (đã có)
- `DinhMinhTri_CV.pdf` — file CV cho nút "Download CV" (**chưa có — cần thêm**)

## Deploy

Deploy thẳng lên Vercel (khuyến nghị) hoặc bất kỳ host Node nào:

```bash
npx vercel
```
