/**
 * Mishma & Joel: saves RSVPs and wishes from the invitation to Google Sheets.
 *
 * Setup:
 * 1. Open the spreadsheet, then Extensions > Apps Script. Replace everything in Code.gs with this file and save.
 *    (It must be opened from the spreadsheet, because the script writes to the sheet it belongs to.)
 * 2. Choose "setup" in the function dropdown, click Run and allow access.
 *    This creates the "RSVP" and "Wishes" sheets with headers.
 * 3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 * 4. Copy the Web app URL (ends in /exec) into SCRIPT_URL in app/api/submit/route.ts.
 *
 * After editing this script later: Deploy > Manage deployments > Edit > Version: New version (keeps the same URL).
 */

const TIMEZONE = "Asia/Colombo";

const SHEETS = {
  rsvp: {
    name: "RSVP",
    headers: ["Timestamp", "Full Name", "Attendance", "Number of Guests"],
    widths: [170, 240, 150, 160],
  },
  wish: {
    name: "Wishes",
    headers: ["Timestamp", "Name", "Wish"],
    widths: [170, 240, 520],
  },
};

/** Receives RSVPs and wishes from the website. */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);

    const data = JSON.parse(e.postData.contents);
    const config = SHEETS[data.type];
    if (!config) return json_({ ok: false, error: "Unknown type" });

    const name = clean_(data.name, 120);
    if (!name) return json_({ ok: false, error: "Name is required" });

    const timestamp = Utilities.formatDate(new Date(), TIMEZONE, "yyyy-MM-dd HH:mm:ss");
    let row;
    if (data.type === "rsvp") {
      const attending = data.attending === true;
      const guests = attending ? Math.max(1, parseInt(data.guests, 10) || 1) : 0;
      row = [timestamp, name, attending ? "Attending" : "Not attending", guests];
    } else {
      const message = clean_(data.message, 1000);
      if (!message) return json_({ ok: false, error: "Message is required" });
      row = [timestamp, name, message];
    }

    getSheet_(config).appendRow(row);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Open the Web app URL in a browser to check that it is running. */
function doGet() {
  return json_({ ok: true, message: "RSVP and wishes endpoint is running" });
}

/** Creates both sheets with headers. Safe to run more than once. */
function setup() {
  Object.keys(SHEETS).forEach(function (key) {
    getSheet_(SHEETS[key]);
  });
}

/** Returns the sheet, creating it and its header row if needed. */
function getSheet_(config) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(config.name) || ss.insertSheet(config.name);

  if (sheet.getLastRow() === 0) {
    sheet
      .getRange(1, 1, 1, config.headers.length)
      .setValues([config.headers])
      .setFontWeight("bold")
      .setFontColor("#F6EFDD")
      .setBackground("#4A6151")
      .setHorizontalAlignment("center");
    sheet.setFrozenRows(1);
    config.widths.forEach(function (width, i) {
      sheet.setColumnWidth(i + 1, width);
    });
    if (config.name === "Wishes") sheet.getRange("C2:C").setWrap(true);
  }
  return sheet;
}

/** Trims, limits length and stops guests' text from running as a formula. */
function clean_(value, max) {
  const text = String(value === undefined || value === null ? "" : value).trim().slice(0, max);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
