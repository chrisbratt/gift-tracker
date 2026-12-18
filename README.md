# Christmas gift tracker

`index.html` is the tracker page. It is served by a small Google Apps Script web app
attached to the gift sheet (`Loader.gs`), which reads it from this repo on every visit.
Edits pushed to `main` go live on the next page load.

## One-time setup
1. In the sheet: Extensions > Apps Script. Replace Code.gs with the contents of `Loader.gs`.
2. Deploy > New deployment > Web app. Execute as: User accessing the web app. Who has access: Anyone with Google account.
3. Open the web app URL, allow access (Advanced > Go to... > Allow on the "unverified app" warning).

Only people the sheet is shared with can read or change gifts.
