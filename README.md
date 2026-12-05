# Al-Huda Sweet Home Website

Astro static site. All text, photos, certificates and videos live in `src/data/site.json` and are edited from `/admin`.
Empty fields show bracketed placeholders such as [ACCOUNT NUMBER].

## Run on a computer
    npm install
    npm run dev      # http://localhost:4321
    npm run build    # output in dist/

## Go live (free)
1. Create a GitHub account with the orphanage Gmail, create a repository `alhuda-website` and upload this folder.
2. Cloudflare Pages: Create project, connect the repository. Build command `npm run build`, output directory `dist`.
3. Buy the domain (alhudasweethome.org) and connect it in Cloudflare Pages, Custom domains.
4. Videos: upload to YouTube, copy the link, paste it in Admin, YouTube videos.
5. Admin login at `/admin` needs a GitHub sign-in helper. Deploy the free `sveltia-cms-auth` Cloudflare Worker (github.com/sveltia/sveltia-cms-auth), create a GitHub OAuth app for it, then put the worker address in `public/admin/config.yml` (`base_url`) and your repository name in `repo`.
6. Staff open `yoursite/admin`, sign in with GitHub, edit and press Publish. The site updates in about one minute.

## Languages
English pages are at `/`, Urdu (right-to-left) at `/ur/`. A language switch is in the header. Fixed text is translated in `src/i18n.js`. Founder message, mission, address, hours, visitor titles and quotes have `(Urdu)` fields in Admin; if left empty the English text is shown.

## Logo and icons
Replace `public/logo.svg` with the real logo. The browser tab icon is `public/favicon.svg` and `favicon.ico`. Phone and share icons are `icon-192.png`, `icon-512.png` and `apple-touch-icon.png`.

## Contact form
Messages are sent to the orphanage email through the free Web3Forms service. Go to web3forms.com, enter the orphanage email, and copy the access key they send. Paste it in Admin, Contact, Contact form key. Until then the form opens the visitor's email app instead. The form works in English and Urdu.

## Top bar and buttons
Every page has a top bar with Call, WhatsApp, Contact Us and Donate Now. The Home hero has Donate Now and Contact Us.
