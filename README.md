# GOAT Life — Breakfast Alter-Ego Quiz

Responsive, phone-first HTML5 quiz with original animated cartoon characters, shareable PNG result posters, and an optional Google Sheets collector.

## Files
- `index.html`: main website. No framework, build command or dependencies needed.
- `site/index.html`: identical copy for static hosts that expect a publish folder.
- `Code.gs`: Google Apps Script response collector.

## Google Sheets setup
1. Create a Google Sheet.
2. Open **Extensions → Apps Script**.
3. Paste the contents of `Code.gs` and save.
4. Select **Deploy → New deployment → Web app**.
5. Set **Execute as: Me** and access to **Anyone**, then deploy and authorize.
6. Copy the URL ending in `/exec`.
7. Replace `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` in both `index.html` and `site/index.html` with the deployed URL.
8. Commit the updated files and complete a test quiz. Verify one row appears in the `Responses` sheet tab.

The first response creates the `Responses` tab and column headers. The static site uses JSONP to call Apps Script without a separate backend. Until the URL is configured, the quiz runs in demo mode and does not collect data.

## GitHub Pages
In repository **Settings → Pages**, select **Deploy from a branch**, select `main` and `/(root)`, then save. The root `index.html` is the page entry point.

## Netlify
For manual Netlify Drop, unzip the project and drag the `site` folder into Netlify Drop. To publish updates, drag the updated `site` folder into the same Netlify project.

## Brand styling
The quiz now follows the supplied GOAT Life website reference: cool light-grey page background, royal/navy blue, bright yellow, black typography and a restrained coral accent. The header wordmark recreates the visible GOAT / yellow-O / LIFE lockup typographically instead of embedding the low-resolution screenshot crop.

## Phone-first design
- One full-width answer per row on phones, with large tap targets.
- Compact sticky quiz progress while scrolling.
- Welcome and result screens stack vertically on narrow screens.
- Tablet layouts use two columns; desktop gets a wider two-column composition.
- iPhone safe-area spacing and reduced-motion support are included.
- Result posters can be shared through the native share sheet or downloaded as PNG.

## Data collected
Timestamp, selected flavour, frequency, usual liquid amount, self-selected goal, occasion, morning style, reorder intention, generated character, source tag and app version. No name, phone number, email address or free-text answer is requested.

The liquid-volume question records existing customer behaviour; it is not product-preparation advice. Character categories are entertainment, not health assessments.

## Character artwork
All five character illustrations are original vector artwork with lightweight animation. They evoke broad Bollywood-poster energy without using specific actors, movie stills, copyrighted characters or unlicensed GIFs. Obtain brand approval before using on commercial product packaging.
