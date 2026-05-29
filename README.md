# SoftDrop — Free Software Download Website

SoftDrop ek software distribution platform hai jahan aap apne software upload kar sakte hain aur log duniya bhar se free mein download kar sakte hain.

## Features

- **Software Upload** — Admin panel se koi bhi software file upload karein (up to 5GB)
- **Free Download** — Koi registration nahi, seedha download
- **Search & Filter** — Software ko naam ya category ke hisaab se dhundhein
- **Download Counter** — Har software ke liye download count track hota hai
- **SEO Ready** — Google mein dikh sake is liye meta tags aur sitemap built-in hai
- **Sitemap** — `/sitemap.xml` automatically generate hota hai

## Technologies

- **Framework**: TanStack Start (React + Vite)
- **Database**: Netlify Database (PostgreSQL via Drizzle ORM)
- **File Storage**: Netlify Blobs (software files ke liye)
- **Styling**: Tailwind CSS v4
- **Hosting**: Netlify

## Local Development

```bash
npm install
netlify dev
```

App `http://localhost:8888` par milega.

## Admin Panel

`/admin` route par jaayein. Software upload aur delete karne ke liye `ADMIN_KEY` environment variable set karein:

```bash
# Netlify dashboard ya .env mein:
ADMIN_KEY=apni-secret-key
```

Default key (production mein zaroor badlein): `admin123`

## Routes

| Route | Description |
|-------|-------------|
| `/` | Software listing + search |
| `/software/:id` | Software detail + download |
| `/admin` | Software manage karein |
| `/admin/upload` | Naya software upload |
| `/sitemap.xml` | SEO sitemap |
| `/api/softwares` | REST API |
| `/api/download/:id` | File download endpoint |
