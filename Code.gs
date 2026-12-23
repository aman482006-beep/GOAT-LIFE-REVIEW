/**
 * GOAT Life quiz response collector.
 * Paste into Extensions > Apps Script in the destination Google Sheet.
 * Anonymous multiple-choice data only; no name, phone or email fields.
 */
const RESPONSE_SHEET_NAME = 'Responses';
const RESPONSE_HEADERS = [
  'submitted_at', 'flavour', 'frequency', 'liquid', 'goal', 'occasion',
  'morning', 'reorder', 'character_id', 'character_name', 'source', 'app_version'
];

function doGet(e) {
  const callback = String((e && e.parameter && e.parameter.callback) || '');
  if (callback && !/^[A-Za-z_$][A-Za-z0-9_$]{0,80}$/.test(callback)) {
    return ContentService.createTextOutput('Invalid callback').setMimeType(ContentService.MimeType.TEXT);
  }
  let result;
  try {
    const raw = (e && e.parameter && e.parameter.payload) || '{}';
    if (raw.length > 5000) throw new Error('Payload too large');
    const payload = JSON.parse(raw);
    const allowed = {};
    RESPONSE_HEADERS.slice(1).forEach(key => {
      allowed[key] = String(payload[key] == null ? '' : payload[key]).slice(0, 160);
    });
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      let sheet = ss.getSheetByName(RESPONSE_SHEET_NAME);
      if (!sheet) sheet = ss.insertSheet(RESPONSE_SHEET_NAME);
      if (sheet.getLastRow() === 0) {
        sheet.appendRow(RESPONSE_HEADERS);
        sheet.setFrozenRows(1);
      }
      sheet.appendRow([new Date()].concat(RESPONSE_HEADERS.slice(1).map(key => allowed[key] || '')));
    } finally {
      lock.releaseLock();
    }
    result = { ok: true };
  } catch (err) {
    result = { ok: false, error: String(err && err.message ? err.message : err).slice(0, 160) };
  }
  const body = callback ? callback + '(' + JSON.stringify(result) + ');' : JSON.stringify(result);
  return ContentService.createTextOutput(body).setMimeType(
    callback ? ContentService.MimeType.JAVASCRIPT : ContentService.MimeType.JSON
  );
}
