# Sakaliba Website

This repository contains the restored one-page website for **Sakalibský kultúrny spolok / Sakaliba** in Banská Bystrica, Slovakia. The design, image assets, Slovak content, contact layout, mobile-app promotion, and section order are preserved from the working version. The `O nás` section appears after the mobile app and before contact.

## Requirements

- Node.js 20 or newer
- pnpm 10 or npm

## Run locally

```bash
pnpm install
pnpm run dev
```

The development server will show the local preview URL in the terminal.

## Check and build

```bash
pnpm run check
pnpm run build
```

The production output is generated in `dist/`.

## Upload to GitHub

Create a new empty GitHub repository, download and extract this project archive, then run:

```bash
git init
git add .
git commit -m "Restore Sakaliba website"
git branch -M main
git remote add origin https://github.com/YOUR-ACCOUNT/YOUR-REPOSITORY.git
git push -u origin main
```

Do not commit `node_modules/` or private environment files.

## Deploying the static site

For Netlify or Vercel, connect the GitHub repository and use:

- Build command: `pnpm run build`
- Output directory: `dist/public`

If deploying through a traditional hosting panel, upload the contents of `dist/public/` into the hosting provider's public directory, usually `public_html/`.

## Connecting `sakaliba.sk`

The domain currently does not resolve from the public DNS system: requests return `ERR_NAME_NOT_RESOLVED`. This is a DNS/registrar or nameserver problem, not a React code error. After deploying the site, add the exact DNS records supplied by the selected host. Keep existing MX records if the domain is used for email. Add the root-domain record and the `www` record requested by the host, then enable HTTPS in that hosting dashboard.

DNS changes can take time to propagate. Verify both `https://sakaliba.sk` and `https://www.sakaliba.sk` after the records are active.

## Content locations

The main page is in `client/src/pages/Home.tsx`. The page uses the uploaded Sakaliba logo, Banská Bystrica hero image, Urpín image, community activity photos, and Android app graphic through permanent web storage paths.

## Notes

The site intentionally does not include a prayer-times section. The Google Maps embed is centered on Skuteckého 30, Banská Bystrica. The donation IBAN, Facebook page, email address, and Google Play link are included in the page source.

## License

The website source and supplied images are intended for Sakalibský kultúrny spolok.
      
      
