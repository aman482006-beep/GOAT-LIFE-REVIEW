# GOAT Life — Character Cards v2.5.0

The quiz now uses the five exact character portraits supplied by the user, with the Gut-Check Guru card as the final-card design reference.

## Character mapping
1. Protein Pehelwan — flexing gym character.
2. Gut-Check Guru — overthinking / magnifying-glass character.
3. Filmy Foodie — food-loving character.
4. Deadline Don — sleepy laptop character.
5. Routine Raja — calm routine character.

## Card design
Each card follows the supplied reference: light blue-grey background, navy rounded border, gold halo, italic black title, coral underline, large character portrait, cream caption strip with two Hinglish lines, and a short coral dash at the bottom. The same card is shown under the scratch layer, on the result screen, and in the exported 4:5 share PNG.

## Hosting
- `index.html` is self-contained; the five transparent WebP character portraits are embedded as data URIs.
- `site/index.html` is the same page for Netlify Drop.
- `Code.gs` remains the Google Apps Script collector. Add the deployed `/exec` URL to `SHEETS_ENDPOINT` before collecting live responses.
- GitHub Pages: select `main` and `/(root)` in Settings → Pages.
- Netlify Drop: upload the `site` folder.

The previous GOAT Life theme, seven-question flow, six official flavour product cards, scratch interaction and Google Sheets schema are preserved.


## Image-only opening screen (v2.5.1)
The landing screen now displays only the supplied GOAT Life oats creative, full-screen and without extra headline, navigation, logo bar, progress bar, or CTA text. The full image is the tap target and starts the quiz. The image asset is at `assets/goat-oats-entry.webp` for root hosting and `site/assets/goat-oats-entry.webp` for Netlify Drop. The rest of the quiz, flavour cards, scratch reveal, character cards and sharing flow are unchanged.
