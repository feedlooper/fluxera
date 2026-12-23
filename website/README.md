# Fluxera Energy

The React and Tailwind build emits a static buyer page, a privacy page, a 404 page and redirects for old links. The equipment scenes are generated illustrations. The site uses a local Inter font under the included OFL licence.

## Preview and verify

Use Node 22.16 or newer in this directory.

```sh
npm ci
npm run build
node --test quote-worker.test.mjs
npm run preview
```

Open http://127.0.0.1:4173. With no configuration the form opens the visitor’s email app with a draft, and a copyable alternative for long requests or missing mail apps. The visitor attaches any PDF and presses Send. No server receives data when a draft is prepared. Quotes use structured fields with separate bid and site dates. There is no CRM, analytics or database.

To review the new form offline, run `QUOTE_PREVIEW=1 npm run build`, then `npm run preview`. The button shows a local summary, including the file name. No enquiry or file is sent. The preview policy describes the planned online flow. Rebuild normally after review. Preview mode is disabled in GitHub Actions and cannot be combined with a production endpoint.

Set approved public contact details in the `founder` object in `content.mjs`. An empty value omits that detail from About and the footer. Use a phone number with a country code and a full LinkedIn profile URL.

## Launch checklist

1. Review the product range, founder bio, commission wording, and the privacy policy. Confirm how drawings will be shared, who can access RFQs and the retention period. Check the configured version of the policy too. It names the service providers used for direct submissions.
2. GitHub Pages publishes `website/dist` from `main` in `feedlooper/fluxera`. Keep the existing DNS and Pages configuration. Check that the release contains the Worker files and that the Pages build passes the two public variables listed below. A push to main publishes the site.
3. The [Resend](https://resend.com/docs/api-reference/emails/send-email) sending domain is rfq.fluxeraenergy.ca. Use a sending-only key scoped to this subdomain. The sender is quotes@rfq.fluxeraenergy.ca and the only recipient is hello@fluxeraenergy.ca. The customer's address goes in Reply-To. Leave the root domain's existing mail records intact. The managed [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/get-started/) widget covers fluxeraenergy.ca and www.fluxeraenergy.ca.
4. The separate Cloudflare Worker is fluxera-quotes. Keep RESEND_API_KEY and TURNSTILE_SECRET in encrypted Worker settings and out of the repository, frontend build and logs. The production handler accepts the two Fluxera origins only, checks the challenge hostname and action, and checks one PDF up to 5 MiB for name, MIME type and PDF markers. This is basic file validation. Treat inbound attachments as untrusted and use mailbox malware scanning.
5. In site.jsx the main branch build on GitHub Actions for feedlooper/fluxera uses the public Worker URL and Turnstile site ID automatically. For an alternative build supply QUOTE_ENDPOINT and TURNSTILE_SITE_KEY together. A separate staging origin requires an explicit allowlist and widget hostname change in an isolated test setup. Remove staging access after testing.
6. Before public release, use an approved staging setup to send a non-confidential test request with a real PDF. Confirm receipt and attachment contents in hello@fluxeraenergy.ca, test Reply-To, and check failure handling. The UI acknowledges provider acceptance only. Confirm delivery separately. Verify the social card, redirects, mobile menu and keyboard flow. Publish only after explicit approval.

## Local tests

The Worker tests use mock responses and make no external requests. The static preview server has no POST endpoint. No email service credentials are needed for local review.

## Sourcing walkthrough

The Winnipeg example in sourcing.jsx uses fictional offers in Canadian dollars. It calculates arrival from dispatch plus transit and compares equipment plus freight before tax. These are illustrative numbers only. Selecting an example never fills in a customer request or contacts a supplier. The map marks the example site only. The local map artwork in canada.svg uses [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) geography via [world-atlas](https://github.com/topojson/world-atlas). No map service or extra client dependency is needed.
