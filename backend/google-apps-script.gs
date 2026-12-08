/**
 * RSVP backend for the wedding invitation.
 * Paste this into Extensions > Apps Script of your Google Sheet and deploy as a Web App
 * (see README.md). It saves each RSVP as a row and serves guest wishes back to the page.
 */
const SHEET_NAME = 'RSVP';
const HEADERS = ['Timestamp', 'Name', 'Phone', 'Attendance', 'Pax', 'Wishes'];

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#c9d8cc');
    sh.setFrozenRows(1);
  }
  return sh;
}

// Stop values like "=..." being run as formulas, and keep leading zeros on phone numbers.
function clean_(v, max) {
  v = String(v || '').trim().slice(0, max || 500);
  return /^[=+\-@0]/.test(v) ? "'" + v : v;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = e.parameter || {};
    if (!p.name || !p.attendance) return json_({ result: 'error', message: 'missing fields' });
    getSheet_().appendRow([
      new Date(),
      clean_(p.name, 80),
      clean_(p.phone, 20),
      clean_(p.attendance, 20),
      Number(p.pax) || 0,
      clean_(p.wishes, 500),
    ]);
    return json_({ result: 'success' });
  } finally {
    lock.releaseLock();
  }
}

// GET ?action=wishes -> latest wishes (name, attendance, message only; phone numbers stay private)
function doGet(e) {
  const sh = getSheet_();
  const rows = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, HEADERS.length).getValues() : [];
  const strip = v => String(v).replace(/^'/, '');
  const wishes = rows
    .filter(r => r[5])
    .reverse()
    .slice(0, 150)
    .map(r => ({
      name: strip(r[1]),
      attendance: strip(r[3]),
      wishes: strip(r[5]),
      ts: r[0] instanceof Date ? r[0].toISOString() : '',
    }));
  return json_({ wishes: wishes });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
