# Valentine Mobile

The Valentine Mobile storefront and product-management demonstration, built with React and Vite.

## Run locally

```sh
npm install
npm run dev
```

The development server prints the local URL when it starts.

## Demo product admin

Open `/admin` to manage the browser-local demo catalogue. The admin has no authentication and is openly accessible; do not use it to manage sensitive production data.

Product data flows through `src/services/productStore.js`. Its repository functions currently use browser `localStorage`; the first visit seeds the existing sample catalogue, and subsequent visits preserve saved changes. The storefront reads the same repository and filters out unpublished products. A reset utility on the admin overview restores the original sample products.

The initial product records use the supplied catalogue details. The iPhone 16 Pro Max price of ₦1,200,000 was supplied; other sample prices are illustrative demo estimates, not confirmed store offers. Exact configurations and current stock should be confirmed with the store.

This is **DEMO STORAGE**: products and compressed product images stay in the current browser. Clearing that browser's storage removes them. No authentication or server-side access control is configured.

## Production migration

Replace the repository implementation with server-backed persistence and real authentication. The storefront and admin should continue using the repository interface rather than accessing storage directly. Product image handling would also move to an appropriate hosted media service.

## Build

```sh
npm run build
```

## Deploy to Vercel

Import `RaphDeAnalyst/valentine-mobile` in the Vercel dashboard. Use the repository root, the Vite framework preset, `npm run build` as the build command, and `dist` as the output directory. No environment variables are currently required. `vercel.json` rewrites client-side routes to the Vite entry point so routes such as `/admin/products` and `/product/iphone-16-pro-max` work when opened or refreshed directly.

The public site and demo admin share one deployment origin. Open `/admin` to access the admin directly. The admin is openly accessible and must not be used to protect or manage sensitive production data.

Vercel hosting does not synchronize browser `localStorage` between devices. Product edits and uploaded images remain in the browser that made them, even though the same deployed site can be opened from other devices. A shared product API and persistent database/media store are required for cross-device synchronization; none is configured in this demo.
