# Fluxera Energy

Static React and Tailwind website for fluxeraenergy.ca. The production build renders the pages to HTML, so navigation and page content work without client-side React.

## Build and preview

Use Node.js 22.16 or newer.

```sh
npm ci
npm run build
npm run preview
```

Open http://127.0.0.1:4173. The local preview serves static files. It does not process enquiry submissions.

## Deploy to GitHub Pages

The GitHub Actions workflow builds from `website/` and deploys the generated `website/dist/` files to GitHub Pages from `main`. In GitHub, keep Settings → Pages → Source set to GitHub Actions and keep `fluxeraenergy.ca` as the custom domain.

The site opens enquiries in the visitor’s email app using the existing public Fluxera address. It does not require a form service or deployment secrets.

The project includes generated editorial illustrations. They do not depict completed Fluxera projects.
