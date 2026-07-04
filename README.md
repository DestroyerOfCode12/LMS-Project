# Malika's Cake Boutique

An e-commerce website for Malika's Cake Boutique — browse custom cakes, cupcakes, and treats, add them to your cart, and check out for pickup or delivery.

## Stack

- React + TypeScript + Vite
- Tailwind CSS
- React Router
- Supabase (order storage) — see `supabase/migrations` for the schema

## Getting Started

```bash
npm install
npm run dev
```

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` and apply the migrations in `supabase/migrations` to enable order persistence. The storefront works without Supabase configured — orders are still recorded locally.

[Edit in StackBlitz next generation editor ⚡️](https://stackblitz.com/~/github.com/DestroyerOfCode12/LMS-Project)
