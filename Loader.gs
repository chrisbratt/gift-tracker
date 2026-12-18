// Christmas gift tracker loader. Paste once into Extensions > Apps Script.
// The page itself lives on GitHub; updates there go live automatically.
const SHEET_ID = '1u-G9QalIM6Msuf-kxdnS-o_9GFKla6I4Hbs41YgQDAo';
const PAGE_URL = 'https://raw.githubusercontent.com/chrisbratt/gift-tracker/main/index.html';

function doGet() {
  const html = UrlFetchApp.fetch(PAGE_URL + '?t=' + Date.now()).getContentText();
  return HtmlService.createHtmlOutput(html)
    .setTitle('Christmas gift tracker')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function api(tool, input) {
  const range = SpreadsheetApp.openById(SHEET_ID).getRange(input.range);
  if (tool === 'get_values') {
    const v = range.getDisplayValues();
    let n = v.length;
    while (n > 0 && v[n - 1].every(x => x === '')) n--;
    return { values: v.slice(0, n) };
  }
  if (tool === 'update_values') {
    range.setValues(input.values);
    SpreadsheetApp.flush();
    return { ok: true };
  }
  throw new Error('Unknown action: ' + tool);
}
