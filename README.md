# VINTAGE 3ACHA9A

Next.js 15 store: Arabic, French and English; product pages, cart, wishlist, WhatsApp ordering.

## Run
    npm install
    npm run dev            # http://localhost:3000
    npm run build && npm start   # production build

To try the store with the fictional test products, create `.env.local` with `NEXT_PUBLIC_SHOW_SAMPLES=true`.
Without it the store is empty ("coming soon") until you add real products.

## Add a real product
1. Put portrait (4:5) photos in `public/photos/`, for example `VB-0001-1.jpg`.
2. Add an entry to `data/catalog.json`:

```json
[
  {
    "ref": "VB-0001",
    "category": "jackets",
    "gender": "men",
    "name": { "ar": "...", "fr": "...", "en": "..." },
    "description": { "ar": "...", "fr": "...", "en": "..." },
    "priceMad": 0,
    "condition": "very-good",
    "variants": [{ "size": "L", "color": { "ar": "...", "fr": "...", "en": "..." }, "stock": 1 }],
    "measurements": [{ "key": "chest", "cm": 0 }],
    "images": ["VB-0001-1.jpg"]
  }
]
```
Replace every `...` and `0` with real values: the build stops with a message if one is invalid.
Categories: jackets, tshirts, hoodies, denim, knitwear, shirts, coats, skirts, pants, shoes, accessories.
Optional: `"styles": ["vintage", "streetwear"]`, `oldPriceMad` (previous price, puts the item in Sale).
Measurement keys: chest, length, sleeve, waist, rise, inseam, hip, shoulders.
Optional: `priceEur`, `brand` (only if verified), `featured`, `popular`. Sold item: set `stock` to 0.

## Shipping, returns, contact
Edit `data/store.json`:

    "shipping": [{ "zone": "...", "priceMad": 0, "delay": "..." }],
    "returns": { "ar": "...", "fr": "...", "en": "..." },
    "email": "", "city": ""

## GitHub and Vercel
1. Create an empty repository on github.com, then in this folder:

       git init && git add . && git commit -m "VINTAGE 3ACHA9A store"
       git branch -M main
       git remote add origin https://github.com/YOUR-NAME/vintage-balawi.git
       git push -u origin main

2. The "Build" check in the repository's Actions tab runs the production build. Wait for it to pass.
3. On vercel.com: Add New > Project > import the repository (framework: Next.js).
4. Add the variables from `.env.example`, then Deploy.
5. After buying a domain: Project > Settings > Domains > add it, create the DNS records Vercel shows,
   set `NEXT_PUBLIC_SITE_URL` to `https://your-domain` and redeploy.

**Important:** Vercel's terms limit the free Hobby plan to personal or non-commercial use. For this store use the
Vercel Pro plan (about 20 USD per user per month), or host on Netlify (import the same repository;
`netlify.toml` is included and Netlify's forum says the free plan allows commercial projects).

## Still placeholders
`public/photos/hero.jpg`, `men.jpg`, `women.jpg` are generated fabric textures: replace with real photos.
