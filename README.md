# Fizizn B2C Travel Website

A complete 3-screen React.js B2C travel booking application.

## Screens

| Screen | Route | Description |
|--------|-------|-------------|
| **Home** | `/` | Hero banner, category pills, best cities, top activities, promo banners |
| **Activity Detail** | `/activity/:id` | Image gallery, overview, inclusion/exclusion, T&C, pricing, ticket selector |
| **Checkout** | `/checkout` | Traveller details, payment (card/UPI/bank), order summary, booking confirmation |

## Features

- ✅ React Router v6 — full client-side navigation
- ✅ 8 sample activities with full data (Museum of the Future, Desert Safari, Burj Khalifa, etc.)
- ✅ Interactive ticket quantity selector with live total
- ✅ Form validation on checkout
- ✅ Card number / expiry formatting
- ✅ Phone country code selector
- ✅ Booking success screen with reference number
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ CSS variables for easy re-theming

## Quick Start

```bash
npm install
npm start
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx / .css
│   └── Footer.jsx / .css
├── pages/
│   ├── HomePage.jsx / .css       ← Screen 1
│   ├── ActivityDetailPage.jsx / .css  ← Screen 2
│   └── CheckoutPage.jsx / .css   ← Screen 3
├── data/
│   └── activities.js             ← All mock data
├── App.js                        ← Router setup
└── index.css                     ← CSS variables & reset
```

## Theming

Edit CSS variables in `src/index.css`:

```css
--primary: #FF6B35;   /* Brand orange */
--accent:  #00C2A8;   /* Teal accent */
--dark:    #0F1B2D;   /* Dark navy */
```
