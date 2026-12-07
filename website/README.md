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

## Deploy from GitHub

Use this `website` directory as the project root. The site can be built on any static host. To use Render, connect only this repository and create a Static Site with build command `npm ci && npm run build` and publish directory `dist`. Use Node 22 or newer. The host can also deploy from a private repository.

1. Create a Formspree form for project enquiries and verify its recipient. Set `FORMSPREE_FORM_ID` in the host's build environment to the ID in the form endpoint, then rebuild. Without an ID, the enquiry forms are disabled.
2. On a staging deployment, send a test from the Home and Contact forms and check for actual receipt. Enable Formspree's spam filters and restrict submissions to the production domain after staging verification.
3. Add `fluxeraenergy.ca` and its `www` variant in the host. Identify the authoritative DNS provider before editing records. If Namecheap operates DNS, replace only the relevant apex and www web records using the host's instructions. Preserve mail records and unrelated subdomains. Keep the previous web record values for rollback.
4. Verify HTTPS, the canonical domain, www forwarding and a production enquiry before retiring the legacy deployment.

The project includes generated editorial illustrations. They do not depict completed Fluxera projects.
