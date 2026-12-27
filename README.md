# KHWishing

A lightweight Next.js starter for the KHWishing New Year 2027 wishing-paper customizer.

## Included
- Three supplied PSD designs rasterized to optimized WebP and cropped to exclude the payment/QR side panels.
- Khmer / English interface switcher (Khmer default).
- Kantumruy Pro for Khmer text, DM Sans for English UI.
- Browser-side photo upload, preview composition, and JPG export. User photos are not uploaded to a server.
- Responsive template gallery and editor layout.
- Optional support link placeholder; no KHQR or payment integration.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

Push this folder to GitHub, import the repository in Vercel, and use the default Next.js build settings. No environment variables are required for this frontend prototype.

## Important template-production note

The provided PSD files were flattened to WebP and their left-side bank/QR panels were cropped out. Text baked into the original artwork is raster content, not editable text. The editor currently overlays the photo and two name fields, but the precise placement and font treatment should be reviewed against the layered PSDs. The existing background artwork also contains original year-specific copy (including older year references); those rasterized words have not yet been surgically replaced with the exact 2027 wording. That final artwork correction should be done from the layered PSD source or with confirmed coordinates before publishing as the finished 2027 collection.

The optional support CTA is only a placeholder email link and is not a configured payment method.
