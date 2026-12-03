# Tribhuwan Art Studios

A responsive Next.js 16 and TypeScript portfolio. Supplied photos and videos are organized into separate public folders.

## Project structure

```text
public/
  images/     portfolio photos, 30 supplied artwork photos and brand assets
  videos/     14 studio video clips
private/
  reference/  invoice reference, excluded from Git and Vercel uploads
src/
  app/        page, metadata and responsive styles
```

All 30 newly supplied photos appear alongside the 17 existing artworks in the filterable gallery; selecting one opens a larger view. The About section introduces artist Tribhuvan Nath, his training and artistic approach. The original favicon is retained as a backup while the supplied logo is used for site branding. All 14 studio videos are playable in the film section. The enquiry form creates a WhatsApp draft for the visitor to review and send; it does not store submissions. The invoice image stays in the private reference folder and is not served as a website asset.

The app also includes Open Graph and Twitter sharing metadata, a browser icon, robots and sitemap routes, branded not-found and error pages, keyboard support for the image viewer, a skip link, and reduced-motion styles. Set `NEXT_PUBLIC_SITE_URL` to the final site URL in the hosting settings so the sitemap can publish the correct domain.

Use Node.js 20.9 or later.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Update content

Add photos to `public/images` and videos to `public/videos`. Update their paths, titles and captions in `src/app/page.tsx`. Contact details are in that file too.

## Publish

This is a standard Next.js app and can be deployed to Vercel with its default Next.js build settings. Connect the Git repository in Vercel, deploy, then connect a domain if you have one.
