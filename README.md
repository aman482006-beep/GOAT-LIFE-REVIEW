# GOAT Life — Typeform-inspired Breakfast Quiz

A mobile-first, one-question-at-a-time personality quiz. Customers scan the package QR, tap through seven multiple-choice questions, scratch a gold card to reveal their GOAT character, then share a minimal result poster.

## Included
- `index.html`: complete self-contained website. No framework, npm install or build command.
- `site/index.html`: same page for static hosts publishing the `site` folder.
- `Code.gs`: Google Apps Script collector for anonymous responses.

## Interaction and design
- Typeform-inspired single-question flow with automatic advance on answer selection.
- Animated wave movement, a progress line and a Back action.
- Large touch targets on mobile; two-column choices on wider screens.
- Gold scratch-to-reveal card using pointer events, so it works with touch and mouse. An accessible “reveal now” action is also available.
- Minimal result screen: character name and illustration only.
- Share/download exports a 4:5 PNG poster with the GOAT Life mark, character name and illustration.
- Original mascot SVG illustrations are embedded in the page, keeping it self-contained and crisp at any size.
- Reduced-motion preferences are respected.

## Mascots
1. Protein Pehelwan — a gym-loving buffalo pehelwan.
2. Gut-Check Guru — a label-detective owl with a magnifying glass.
3. Filmy Foodie — a dramatic, food-loving peacock.
4. Deadline Don — a sleepy student sloth with an alarm and backpack.
5. Routine Raja — a calm, crowned tortoise with a morning bowl.

These are original fictional mascots, not celebrity likenesses or film characters.

## Connect Google Sheets
1. Create a Google Sheet.
2. Open **Extensions → Apps Script**.
3. Paste `Code.gs` and save.
4. Choose **Deploy → New deployment → Web app**.
5. Set **Execute as: Me** and access to **Anyone**, deploy and authorize.
6. Copy the URL ending in `/exec`.
7. Replace `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` in both `index.html` and `site/index.html`.
8. Complete a test quiz and confirm a new row appears in the `Responses` tab.

The first response creates the `Responses` sheet and header row. Until the endpoint URL is configured, the quiz runs in demo mode and no responses are collected.

## Publish on GitHub Pages
In repository **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, then save. The root `index.html` is the entry point.

## Publish on Netlify
Upload the `site` folder using Netlify Drop. For updates, upload the updated `site` folder to the same Netlify site.

## Data collected
Timestamp, flavour, frequency, usual liquid amount, goal, occasion, morning style, reorder intention, assigned character, source tag and app version. No name, phone number, email address or free-text response is requested. The liquid-volume question records existing behaviour; it is not product-preparation advice.

## Before printing QR codes
- Configure the Apps Script URL.
- Test the full quiz on Android and iPhone.
- Scratch the reveal on touch and desktop devices.
- Verify one spreadsheet row per completed quiz.
- Test PNG saving and the native share sheet.
- Test the final published URL on a printed QR sample.


## Flavour cards and brand theme (v2.4.0)
- Restores the earlier GOAT Life website palette: light grey, royal blue, bright yellow, black and coral.
- Header uses the official GOAT Life logo image served from the brand's Shopify CDN, with a compact text fallback.
- Flavour selection uses six square product-photo cards: Mango Madness, Mocha Marvel, Choco-Nut Crunch, Almond Kulfi, Brownie Fudge and Tiramisu.
- Product photos are hotlinked from the official GOAT Life Shopify CDN. An image fallback appears if the CDN blocks an image request.
- Phone layout uses two columns; tablet and desktop use three columns. Images use square card crops and names remain visible.
- The scratch card and five original illustrated characters remain in the reveal and share poster.

Official product pages used for flavour imagery:
- https://goatlife.co.in/products/mango-madness-high-protein-oats
- https://goatlife.co.in/products/mocha-marvel-high-protein-oats
- https://goatlife.co.in/products/choco-nut-crunch-high-protein-oats
- https://goatlife.co.in/products/almond-kulfi-high-protein-oats
- https://goatlife.co.in/products/brownie-fudge-high-protein-oats-pack-of-5
- https://goatlife.co.in/products/tiramisu


## Character share-card layout (v2.4.0)
The scratch reveal and final result now use the same reusable 4:5 character card. It contains the GOAT Life logo, character name, large transparent-cutout artwork, and a short two-line Hinglish caption on a cream paper strip. The download/share PNG uses the same hierarchy and caption text. The captions are stored as `captionLines` in the `characters` object in `index.html`.
