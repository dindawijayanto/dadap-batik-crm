<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:8b5e3c,50:c2a27c,100:e8d8c3&height=150&section=header&text=Dadap%20Batik%20%C2%B7%20Admin&fontSize=40&fontColor=ffffff&animation=fadeIn&fontAlignY=40&desc=Where%20the%20owner%20manages%20every%20motif%20%F0%9F%A7%B5&descAlignY=62&descSize=15" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Supabase-Auth%20%2B%20Storage-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white" />
</p>

## 🧵 What is this?

The admin panel for [Dadap Batik](https://github.com/dindawijayanto/dadap-batik). The owner logs in here to add, edit, and remove batik products, and every change shows up right away in the public catalog and the virtual try-on.

## ✨ Features

| | Feature | Details |
|:-:|---|---|
| 🔐 | **Admin login** | Email + password with Supabase Auth |
| 📋 | **Product dashboard** | See all products in one list and delete the ones you no longer sell |
| ✍️ | **Product form** | Create or edit name, price, technique, dimensions, philosophy, and description |
| 🖼️ | **Image upload** | Upload product photos to Supabase Storage, linked through `product_images` |

## 🚀 Run it locally

```bash
git clone https://github.com/dindawijayanto/dadap-batik-crm.git
cd dadap-batik-crm
npm install
cp .env.example .env     # fill in your Supabase project values
npm run dev
```

| Variable | Description |
|---|---|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon (public) key |

> 🔒 The anon key is visible in the browser by design. What protects the data is **Row Level Security** in Supabase: only signed-in admins should be allowed to insert, update, or delete `products` and `product_images`.

## 📁 Structure

```
src/
├── components/shared/       # AdminLayout
├── features/admin/
│   ├── auth/                # Login, logged-out page
│   ├── dashboard/           # Product list + delete
│   └── products/            # Product form + image upload
└── services/supabase/       # Supabase client and auth helpers
```

## 🧩 Project family

[dadap-batik](https://github.com/dindawijayanto/dadap-batik) (website) · [dadap-batik-backend](https://github.com/dindawijayanto/dadap-batik-backend) (try-on API) · **dadap-batik-crm** (this repo)

<p align="center">Made with 🤎 by <a href="https://github.com/dindawijayanto">Dinda</a></p>
