/**
 * Renovation Master Trix — Private Two-Way JSON Bridge for Renovation Cockpit
 * Paste into Extensions -> Apps Script inside your "Renovation Master Trix" Google Sheet.
 *
 * Setup (60 seconds):
 * 1. Run initSecretToken() once from the Apps Script editor (authorize Sheet + Drive read access).
 * 2. Copy the 64-char Secret Token from Execution Log.
 * 3. Deploy -> New deployment -> Web app (Execute as: Me, Who has access: Anyone).
 * 4. Open Renovation Cockpit -> ⚙️ -> paste Web App /exec URL + Secret Token -> Save & Connect.
 */

function initSecretToken() {
  const props = PropertiesService.getScriptProperties();
  let token = props.getProperty("RENO_TOKEN");
  if (!token) {
    const bytes = [];
    for (let i = 0; i < 32; i++) {
      bytes.push(("0" + Math.floor(Math.random() * 256).toString(16)).slice(-2));
    }
    token = bytes.join("");
    props.setProperty("RENO_TOKEN", token);
  }
  Logger.log("Secret Token: " + token);
  return token;
}

function doGet(e) {
  const token = PropertiesService.getScriptProperties().getProperty("RENO_TOKEN");
  const reqToken = (e && e.parameter && e.parameter.token) ? String(e.parameter.token) : "";
  if (!token || reqToken !== token) {
    return jsonOut_({ error: "Unauthorized" });
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const configRows = readTable_(ss.getSheetByName("Config & Links"));
  const designFolderRow = configRows.find(r => String(r.Key || "").trim() === "Design Folder ID");
  const designFolderId = designFolderRow ? String(designFolderRow.Value || "").trim() : "";

  const payload = {
    updatedAt: new Date().toISOString(),
    sheetTitle: ss.getName(),
    sheetUrl: ss.getUrl(),
    budget: readTable_(ss.getSheetByName("Budget & Payments")),
    decisions: readTable_(ss.getSheetByName("Decisions & Specs")),
    openItems: readTable_(ss.getSheetByName("Open Items")),
    schedule: readTable_(ss.getSheetByName("Schedule")),
    config: configRows,
    designFiles: designFolderId ? scanDesignFolder_(designFolderId) : []
  };

  return jsonOut_(payload);
}

function doPost(e) {
  const token = PropertiesService.getScriptProperties().getProperty("RENO_TOKEN");
  let body = {};
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) ? e.postData.contents : "{}");
  } catch (err) {
    return jsonOut_({ error: "Invalid JSON body" });
  }

  if (!token || String(body.token || "") !== token) {
    return jsonOut_({ error: "Unauthorized" });
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const action = String(body.action || "");
  const today = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd");

  if (action === "toggle_done") {
    const sh = ss.getSheetByName("Open Items");
    const rowNum = Number(body.row || 0);
    if (!sh || rowNum < 2 || rowNum > sh.getLastRow()) return jsonOut_({ error: "Invalid row" });
    const statusCol = findCol_(sh, "Status");
    const newStatus = String(body.status || "Done");
    sh.getRange(rowNum, statusCol).setValue(newStatus);
    return jsonOut_({ ok: true, action, row: rowNum, status: newStatus });
  }

  if (action === "mark_chased") {
    const sh = ss.getSheetByName("Open Items");
    const rowNum = Number(body.row || 0);
    if (!sh || rowNum < 2 || rowNum > sh.getLastRow()) return jsonOut_({ error: "Invalid row" });
    const chasedCol = findCol_(sh, "Last Chased");
    if (chasedCol > 0) sh.getRange(rowNum, chasedCol).setValue(today);
    return jsonOut_({ ok: true, action, row: rowNum, lastChased: today });
  }

  if (action === "add_open_item") {
    const sh = ss.getSheetByName("Open Items");
    if (!sh) return jsonOut_({ error: "Open Items sheet missing" });
    const owner = String(body.owner || "Together");
    const status = String(body.status || (owner.toLowerCase().includes("id") ? "Waiting on ID" : "Open"));
    sh.appendRow([
      today,
      String(body.topic || "General"),
      String(body.item || ""),
      owner,
      status,
      Number(body.costImpact || 0),
      String(body.nextStep || ""),
      String(body.priority || "Medium"),
      ""
    ]);
    return jsonOut_({ ok: true, action, row: sh.getLastRow() });
  }

  if (action === "toggle_milestone") {
    const sh = ss.getSheetByName("Schedule");
    const rowNum = Number(body.row || 0);
    if (!sh || rowNum < 2 || rowNum > sh.getLastRow()) return jsonOut_({ error: "Invalid schedule row" });
    const statusCol = findCol_(sh, "Status");
    const newStatus = String(body.status || "Done");
    if (statusCol > 0) sh.getRange(rowNum, statusCol).setValue(newStatus);
    return jsonOut_({ ok: true, action, row: rowNum, status: newStatus });
  }

  if (action === "add_milestone") {
    const sh = ss.getSheetByName("Schedule");
    if (!sh) return jsonOut_({ error: "Schedule sheet missing" });
    sh.appendRow([
      String(body.targetDate || "TBD"),
      String(body.stage || "Pre-Reno"),
      String(body.type || "Milestone"),
      String(body.milestone || ""),
      String(body.owner || "ID"),
      String(body.status || "Planned"),
      String(body.dependencies || "")
    ]);
    return jsonOut_({ ok: true, action, row: sh.getLastRow() });
  }

  if (action === "set_stage") {
    const sh = ss.getSheetByName("Config & Links");
    if (!sh) return jsonOut_({ error: "Config & Links sheet missing" });
    const values = sh.getDataRange().getValues();
    for (let r = 1; r < values.length; r++) {
      if (String(values[r][0]).trim() === "Current Stage") {
        sh.getRange(r + 1, 2).setValue(String(body.stage || "Design & 3D"));
        return jsonOut_({ ok: true, action, stage: body.stage });
      }
    }
    sh.appendRow(["Current Stage", String(body.stage || "Design & 3D"), "Setting", ""]);
    return jsonOut_({ ok: true, action, stage: body.stage });
  }

  return jsonOut_({ error: "Unknown action: " + action });
}

function readTable_(sheet) {
  if (!sheet) return [];
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];
  const headers = values[0].map(h => String(h).trim());
  const rows = [];
  for (let r = 1; r < values.length; r++) {
    const row = values[r];
    if (row.every(c => c === "" || c === null || c === undefined)) continue;
    const obj = { _row: r + 1 };
    for (let c = 0; c < headers.length; c++) {
      let v = row[c];
      if (v instanceof Date) {
        v = Utilities.formatDate(v, Session.getScriptTimeZone(), "yyyy-MM-dd");
      }
      obj[headers[c]] = v;
    }
    rows.push(obj);
  }
  return rows;
}

function findCol_(sheet, headerName) {
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  for (let i = 0; i < headers.length; i++) {
    if (String(headers[i]).trim().toLowerCase() === headerName.toLowerCase()) return i + 1;
  }
  return -1;
}

function scanDesignFolder_(folderId) {
  const out = [];
  try {
    const root = DriveApp.getFolderById(folderId);
    collectFiles_(root, "Brief & General", out);
    const subIt = root.getFolders();
    while (subIt.hasNext()) {
      const sub = subIt.next();
      const name = sub.getName();
      let group = "Other";
      if (/3d|render/i.test(name)) group = "3D Renders";
      else if (/tech|draw|floor|plan/i.test(name)) group = "Floor Plan & Drawings";
      else if (/site|photo/i.test(name)) group = "Site Photos";
      collectFiles_(sub, group, out);
    }
  } catch (err) {
    return [];
  }
  return out.sort((a, b) => (b.modified || "").localeCompare(a.modified || ""));
}

function collectFiles_(folder, group, out) {
  const it = folder.getFiles();
  while (it.hasNext()) {
    const f = it.next();
    const id = f.getId();
    const name = f.getName();
    const mime = f.getMimeType();
    const isDoc = mime === MimeType.GOOGLE_DOCS;
    let resolvedGroup = group;
    if (resolvedGroup === "Brief & General") {
      if (/floor|plan|draw|tech|layout/i.test(name)) resolvedGroup = "Floor Plan & Drawings";
      else if (/3d|render/i.test(name)) resolvedGroup = "3D Renders";
      else if (/site|photo/i.test(name)) resolvedGroup = "Site Photos";
    }
    out.push({
      id: id,
      name: name,
      group: resolvedGroup,
      mime: mime,
      modified: Utilities.formatDate(f.getLastUpdated(), Session.getScriptTimeZone(), "yyyy-MM-dd"),
      previewUrl: isDoc
        ? "https://docs.google.com/document/d/" + id + "/preview"
        : "https://drive.google.com/file/d/" + id + "/preview",
      viewUrl: f.getUrl()
    });
  }
}

function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
