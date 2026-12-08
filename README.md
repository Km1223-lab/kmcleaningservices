# KM Cleaning Services Website

Responsive static website for KM Cleaning Services, serving Nairobi and surrounding regions in Kenya.

## Pages

- `index.html` — homepage, services overview, and contact form
- `services.html` — service descriptions and pricing
- `about.html` — company information and service areas
- `privacy.html` — privacy information
- `thank-you.html` — contact form confirmation

## Run locally

Open `index.html` in a browser, or start a local static server from the repository root:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Contact form

The homepage contact form submits to Web3Forms. Its access key is a public client-side identifier, not a secret credential; protect the form from spam using the provider's controls and monitor submissions. The site adds client-side validation and a honeypot, but client-side checks are not a substitute for server-side validation by the form provider.

## Contact details

- Email: [info@kmcleaningservice.uk](mailto:info@kmcleaningservice.uk)
- Website: [www.kmcleaningservice.uk](https://www.kmcleaningservice.uk)
- Phone: +254 712 345 678
- Service area: Nairobi and surrounding regions, Kenya

## Deployment and security notes

This is a static site hosted through GitHub Pages. Keep third-party dependencies current, review provider privacy terms, and do not place private credentials or sensitive customer data in client-side files. GitHub Pages does not provide application-server validation or configurable response security headers for this project; use a hosting layer that supports headers if you need policies such as a Content Security Policy.
