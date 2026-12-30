/**
 * Renovation Master Trix — Private Two-Way JSON Bridge for Renovation Cockpit
 * Paste into Extensions -> Apps Script inside your "Renovation Master Trix" Google Sheet.
 *
 * Setup (60 seconds):
 * 1. Run initSecretToken() once from the Apps Script editor (authorize Sheet + Drive + Docs read access).
 * 2. Copy the 64-char Secret Token from Execution Log.
 * 3. Deploy -> New deployment (or Manage deployments -> Edit -> New version) -> Web app (Execute as: Me, Who has access: Anyone).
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

  const allDesignFiles = buildDesignFileList_(designFolderId, configRows);

  const action = (e && e.parameter && e.parameter.action) ? String(e.parameter.action).trim() : "";
  if (action === "file_preview") {
    const fileId = (e && e.parameter && e.parameter.fileId) ? String(e.parameter.fileId).trim() : "";
    if (!fileId) {
      return jsonOut_({ ok: false, kind: "error", message: "Missing fileId." });
    }
    const allowed = allDesignFiles.some(f => f.id === fileId);
    if (!allowed) {
      return jsonOut_({ ok: false, kind: "error", message: "File is not inside the configured Design folder or pinned planning docs." });
    }
    return jsonOut_(buildFilePreview_(fileId));
  }

  const payload = {
    updatedAt: new Date().toISOString(),
    bridgeVersion: 5,
    capabilities: { nativePreview: true, electricalPlan: true, smartBom: true },
    sheetTitle: ss.getName(),
    sheetUrl: ss.getUrl(),
    budget: readTable_(ss.getSheetByName("Budget & Payments")),
    decisions: readTable_(ss.getSheetByName("Decisions & Specs")),
    openItems: readTable_(ss.getSheetByName("Open Items")),
    schedule: readTable_(ss.getSheetByName("Schedule")),
    voUpdates: readTable_(ss.getSheetByName("VO & Updates")),
    electrical: readTable_(ss.getSheetByName("Electrical Plan")),
    smartBom: readTable_(ss.getSheetByName("Smart Home BOM")),
    config: configRows,
    designFiles: allDesignFiles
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

  if (action === "add_vo_update") {
    let sh = ss.getSheetByName("VO & Updates");
    if (!sh) {
      sh = ss.insertSheet("VO & Updates");
      sh.appendRow(["Date", "Kind", "VO # / Ref", "Room / Area", "Description", "Amount (S$)", "Status", "Notes / Doc Link"]);
    }
    const kind = String(body.kind || "VO Add-on");
    let amount = Number(body.amount || 0);
    if (kind === "VO Credit" && amount > 0) amount = -amount;
    const defaultStatus = kind === "ID Update" ? "Logged" : (amount !== 0 ? "Quoted" : "Pending Quote");
    sh.appendRow([
      String(body.date || today),
      kind,
      String(body.ref || (kind === "ID Update" ? "Site Walk" : "TBD")),
      String(body.room || "Whole House"),
      String(body.description || ""),
      amount,
      String(body.status || defaultStatus),
      String(body.notes || "")
    ]);
    return jsonOut_({ ok: true, action, row: sh.getLastRow() });
  }

  if (action === "update_vo_status") {
    const sh = ss.getSheetByName("VO & Updates");
    const rowNum = Number(body.row || 0);
    if (!sh || rowNum < 2 || rowNum > sh.getLastRow()) return jsonOut_({ error: "Invalid VO row" });
    const statusCol = findCol_(sh, "Status");
    const newStatus = String(body.status || "Approved");
    if (statusCol > 0) sh.getRange(rowNum, statusCol).setValue(newStatus);
    return jsonOut_({ ok: true, action, row: rowNum, status: newStatus });
  }

  if (action === "toggle_electrical_status") {
    const sh = ss.getSheetByName("Electrical Plan");
    const rowNum = Number(body.row || 0);
    if (!sh || rowNum < 2 || rowNum > sh.getLastRow()) return jsonOut_({ error: "Invalid electrical row" });
    const statusCol = findCol_(sh, "Status");
    const newStatus = String(body.status || "Verified on Site");
    if (statusCol > 0) sh.getRange(rowNum, statusCol).setValue(newStatus);
    return jsonOut_({ ok: true, action, row: rowNum, status: newStatus });
  }

  if (action === "add_electrical_point") {
    let sh = ss.getSheetByName("Electrical Plan");
    if (!sh) {
      sh = ss.insertSheet("Electrical Plan");
      sh.appendRow([
        "Room / Zone", "Category", "Point / Item", "Qty", "New vs Reuse",
        "Control / Spec", "Placement / Route", "Smart / Fixture Type",
        "Unit Rate (S$)", "Est. Total (S$)", "Status", "Notes"
      ]);
    }
    const nextRow = sh.getLastRow() + 1;
    const qty = Number(body.qty || 1) || 1;
    const rate = Number(body.unitRate || 0) || 0;
    sh.appendRow([
      String(body.room || "Whole House / DB"),
      String(body.category || "Power 13A"),
      String(body.item || ""),
      qty,
      String(body.newOrReuse || "New"),
      String(body.spec || ""),
      String(body.placement || ""),
      String(body.fixtureType || ""),
      rate,
      "=D" + nextRow + "*I" + nextRow,
      String(body.status || "To Confirm on Site"),
      String(body.notes || "")
    ]);
    return jsonOut_({ ok: true, action, row: sh.getLastRow() });
  }

  if (action === "update_smart_bom_status") {
    const sh = ss.getSheetByName("Smart Home BOM");
    const rowNum = Number(body.row || 0);
    if (!sh || rowNum < 2 || rowNum > sh.getLastRow()) return jsonOut_({ error: "Invalid Smart Home BOM row" });
    const statusCol = findCol_(sh, "Status");
    const newStatus = String(body.status || "Ordered");
    if (statusCol > 0) sh.getRange(rowNum, statusCol).setValue(newStatus);
    return jsonOut_({ ok: true, action, row: rowNum, status: newStatus });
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

function buildDesignFileList_(designFolderId, configRows) {
  const files = designFolderId ? scanDesignFolder_(designFolderId) : [];
  const seen = {};
  files.forEach(f => { seen[f.id] = true; });
  const pinned = collectPinnedDesignDocs_(configRows || [], seen);
  return files.concat(pinned).sort((a, b) => (b.modified || "").localeCompare(a.modified || ""));
}

function collectPinnedDesignDocs_(configRows, seen) {
  const out = [];
  configRows.forEach(r => {
    const cat = String(r.Category || "").trim().toLowerCase();
    const key = String(r.Key || "").trim();
    const val = String(r.Value || "").trim();
    const url = String(r["URL / Notes"] || "").trim();
    const isPin = cat === "designpin" || (cat === "vault" && /electric|smart|brief|floor|plan/i.test(key + " " + val));
    if (!isPin || !url) return;
    const m = url.match(/\/d\/([a-zA-Z0-9_-]{15,})/);
    if (!m) return;
    const id = m[1];
    if (seen[id]) return;
    try {
      const f = DriveApp.getFileById(id);
      const mime = f.getMimeType();
      const isDoc = mime === MimeType.GOOGLE_DOCS;
      let group = "Electrical & Briefs";
      if (/floor|draw/i.test(key + " " + val)) group = "Floor Plan & Drawings";
      seen[id] = true;
      out.push({
        id: id,
        name: f.getName() || val || key,
        group: group,
        mime: mime,
        modified: Utilities.formatDate(f.getLastUpdated(), Session.getScriptTimeZone(), "yyyy-MM-dd"),
        previewUrl: isDoc
          ? "https://docs.google.com/document/d/" + id + "/preview"
          : "https://drive.google.com/file/d/" + id + "/preview",
        viewUrl: f.getUrl()
      });
    } catch (err) {}
  });
  return out;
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

function buildFilePreview_(fileId) {
  try {
    const f = DriveApp.getFileById(fileId);
    const name = f.getName();
    const mime = f.getMimeType();
    const viewUrl = f.getUrl();
    const modified = Utilities.formatDate(f.getLastUpdated(), Session.getScriptTimeZone(), "yyyy-MM-dd");

    if (mime === MimeType.GOOGLE_DOCS) {
      const docData = extractDocBlocks_(fileId);
      return {
        ok: true,
        kind: "doc",
        name: name,
        mime: mime,
        modified: modified,
        viewUrl: viewUrl,
        blocks: docData.blocks,
        truncated: docData.truncated
      };
    }

    if (/^image\/(jpeg|jpg|png|webp|gif)$/i.test(mime)) {
      const size = f.getSize();
      const maxBytes = 4 * 1024 * 1024;
      if (size > maxBytes) {
        return {
          ok: true,
          kind: "too_large",
          name: name,
          mime: mime,
          modified: modified,
          sizeBytes: size,
          viewUrl: viewUrl,
          message: "Image is over 4 MB — tap Open Fullscreen to view in full resolution."
        };
      }
      const b64 = Utilities.base64Encode(f.getBlob().getBytes());
      return {
        ok: true,
        kind: "image",
        name: name,
        mime: mime,
        modified: modified,
        sizeBytes: size,
        viewUrl: viewUrl,
        dataUrl: "data:" + mime + ";base64," + b64
      };
    }

    if (/^text\/(plain|markdown|csv)$/i.test(mime)) {
      const raw = f.getBlob().getDataAsString();
      const maxChars = 60000;
      return {
        ok: true,
        kind: "text",
        name: name,
        mime: mime,
        modified: modified,
        viewUrl: viewUrl,
        text: raw.slice(0, maxChars),
        truncated: raw.length > maxChars
      };
    }

    return {
      ok: true,
      kind: "iframe",
      name: name,
      mime: mime,
      modified: modified,
      viewUrl: viewUrl,
      previewUrl: "https://drive.google.com/file/d/" + fileId + "/preview"
    };
  } catch (err) {
    return {
      ok: false,
      kind: "error",
      message: "Could not load private preview (" + String(err && err.message ? err.message : err) + "). If you just updated Code.gs, run initSecretToken() once in Apps Script to authorize Google Docs read access, then redeploy."
    };
  }
}

function extractDocBlocks_(fileId) {
  const doc = DocumentApp.openById(fileId);
  const body = doc.getBody();
  const blocks = [];
  const maxBlocks = 600;
  let truncated = false;

  const numChildren = body.getNumChildren();
  for (let i = 0; i < numChildren; i++) {
    if (blocks.length >= maxBlocks) {
      truncated = true;
      break;
    }
    const el = body.getChild(i);
    const type = el.getType();

    if (type === DocumentApp.ElementType.PARAGRAPH) {
      const p = el.asParagraph();
      const text = p.getText().trim();
      const hasImg = hasInlineImage_(p);
      if (!text && !hasImg) continue;
      if (text) {
        const heading = p.getHeading();
        let kind = "p";
        if (heading === DocumentApp.ParagraphHeading.TITLE || heading === DocumentApp.ParagraphHeading.HEADING1) kind = "h1";
        else if (heading === DocumentApp.ParagraphHeading.SUBTITLE || heading === DocumentApp.ParagraphHeading.HEADING2) kind = "h2";
        else if (heading !== DocumentApp.ParagraphHeading.NORMAL) kind = "h3";
        blocks.push({ type: kind, text: text });
      }
      if (hasImg) {
        blocks.push({ type: "image_note", text: "Embedded image — tap Open Fullscreen to view" });
      }
    } else if (type === DocumentApp.ElementType.LIST_ITEM) {
      const li = el.asListItem();
      const text = li.getText().trim();
      if (text) {
        blocks.push({ type: "li", level: li.getNestingLevel(), text: text });
      }
    } else if (type === DocumentApp.ElementType.TABLE) {
      const tbl = el.asTable();
      const rows = [];
      const maxRows = Math.min(tbl.getNumRows(), 80);
      for (let r = 0; r < maxRows; r++) {
        const rowEl = tbl.getRow(r);
        const cells = [];
        for (let c = 0; c < rowEl.getNumCells(); c++) {
          cells.push(rowEl.getCell(c).getText().trim().replace(/\s+/g, " "));
        }
        if (cells.some(v => v !== "")) rows.push(cells);
      }
      if (rows.length) blocks.push({ type: "table", rows: rows });
    } else if (type === DocumentApp.ElementType.HORIZONTAL_RULE) {
      blocks.push({ type: "hr" });
    }
  }
  return { blocks: blocks, truncated: truncated };
}

function hasInlineImage_(container) {
  try {
    const n = container.getNumChildren();
    for (let i = 0; i < n; i++) {
      const t = container.getChild(i).getType();
      if (t === DocumentApp.ElementType.INLINE_IMAGE || t === DocumentApp.ElementType.INLINE_DRAWING) return true;
    }
  } catch (e) {}
  return false;
}

function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
