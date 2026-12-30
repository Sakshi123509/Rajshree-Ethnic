# RAJSHREE ETHNIC — Indian Occasionwear Storefront

A luxury Indian ethnic wear and bridal couture e-commerce web application built with **React**, **TypeScript**, **Vite**, and **Framer Motion**. Designed with an editorial layout, smooth motion transitions, and a warm heritage color palette.

---
 🌐 Live Demo 🔗 **[View Live Website](https://rajshree-ethnic.vercel.app/)**

## ✨ Features

- **Editorial Home Experience**: Full-bleed hero showcase, atelier story video reels, curated occasion grids, and an archival wedding-invitation style newsletter signup.
- **Interactive Product Carousels**: Smooth `<` `>` arrow-controlled **Swiper** sliders for *The Lehenga Edit* (32 pieces) and *The Everyday Collection* (23 kurtis).
- **Catalog & Filtering**: Dedicated collection views (`/shop/lehengas`, `/shop/kurtis`, `/shop/collections`, `/shop/new-arrivals`) with search, occasion filters, and sorting.
- **Product Detail View**: High-resolution image galleries with lightbox zoom, interactive size guide modal, pincode delivery checker, and size/quantity selectors.
- **Persistent Shopping Bag & Wishlist**: Full cart and wishlist state persisted in `localStorage` with real-time item counters and toast notifications.
- **Checkout Flow**: Complete cart management and streamlined checkout experience.

---

## 🛠️ Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v6 (`react-router-dom`)
- **Animations**: Framer Motion (`framer-motion`)
- **Carousels**: Swiper (`swiper/react`)
- **Icons**: Lucide React (`lucide-react`)
- **Styling**: Custom CSS variables (`Playfair Display` & `DM Sans` typography) + Tailwind CSS utilities

---

## 📁 Project Structure

```text
├── public/
├── src/
│   ├── assets/
│   │   ├── images/          # Hero banners, posters, and editorial photography
│   │   ├── logo/            # Brand emblems and marks
│   │   └── videos/          # Lookbook & category background videos (l1–l6, k1–k3)
│   ├── components/
│   │   ├── Footer.tsx       # Heritage footer with quick links & contact info
│   │   ├── Navbar.tsx       # Responsive header with mega-dropdown & search overlay
│   │   ├── ProductCard.tsx  # Reusable product card with wishlist & quick-view
│   │   └── ProductDetailReference.tsx
│   ├── data/
│   │   └── products.ts      # Complete catalog of 32 Lehengas & 23 Kurtis
│   ├── App.tsx              # Main routes, HomePage, ShopPage, Cart & Checkout
│   ├── index.css            # Design tokens, typography & responsive layout rules
│   └── main.tsx             # Application entry point
├── package.json
└── README.md
```

## 🚀 Getting Started


1. Clone the repository

```
git clone https://github.com
cd rajshree-ethnic
```

2. Install dependencies

```
npm install
```

3. Start the development server

```
npm run dev
Use code with caution.
```
Open http://localhost:5173 in your browser to view the app.

4. Build for production

```
npm run build
```

## 🎨 Design Tokens (src/index.css)


| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--ivory` | `#fbf8f3` | Primary page background |
| `--cream` | `#f2ebe1` | Secondary surfaces & cards |
| `--blush` | `#ecd8d2` | Soft rose accent sections |
| `--rose-deep` | `#7a2332` | Bridal crimson highlights & eyebrows |
| `--gold` | `#b88c46` | Zardozi gold borders & star ratings |
| `--brown` | `#2a1c19` | Primary espresso typography & buttons |



## 📄 License

© 2026 Rajshree Ethnic. All rights reserved.
