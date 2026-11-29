# Le Boss Tours

Single-page React + Vite website for Le Boss Tours (Accra, Ghana).

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs /dist
npm run preview  # serve the production build
```

## Configure
- `src/config.js`: phone, email, social links. Add social `url` values only once verified; entries without a URL render as plain text.
- WhatsApp number: defaults to `233209142523` (0209142523 in international format). **Confirm it belongs to the business.** Override with `VITE_WHATSAPP_NUMBER` in `.env` (see `.env.example`).
- Message templates: `src/whatsapp.js`. All links use `https://wa.me/<number>?text=<encodeURIComponent(message)>`.
- Copy and destinations: `src/data.js`.

## Photos
Optimised photos live in `public/img/` and are wired up as follows: hero (`elmina-sunset.jpg`), editorial split (`heritage-view.jpg`), destination cards in `src/data.js` (`image` field), and the gallery strip (`GALLERY` in `src/data.js`). Kakum, Ada and Volta still use illustrated placeholders until you add photos: set their `image` field. If an image fails to load, the illustration shows instead.
Before launch confirm you have rights to every image. One image carries a visible `@sewafolie` watermark, and two look AI-generated; see the notes in the chat. Add an `og:image` tag in `index.html` once the site has a domain. No video is included.

## Logo and social links
- Official logo files: `public/img/logo-full.png` (footer) and `public/img/logo-mark.png` (header symbol); both keep the original transparent background. `public/favicon.png` is built from the mark.
- Social profile URLs: set `url` for each platform in `src/config.js`. Platforms with a URL show as icon links (opening in a new tab) in the footer; those without stay as plain `@lebosstours` text. Use only the exact, verified profile URLs.

## Trip form
There is no backend. The form validates, then opens WhatsApp with a formatted message. Nothing is stored or sent until the visitor presses send. To add email/backend submission later, send `buildMessage(f)` data from `TripInquiryForm.jsx` to a form service (Formspree, Web3Forms, EmailJS) or your own endpoint, keeping any secret keys server-side. Never put private tokens in frontend code.

## Before launch
Verify the WhatsApp number and social URLs, add real photos, set the production domain in `index.html` (canonical and `og:image`), and consider a `robots.txt`/`sitemap.xml`.
