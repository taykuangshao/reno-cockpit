/* Renovation Cockpit — Zero-PII Client-Side PWA */

const STAGES = [
  { name: "Pre-Reno", short: "Pre-Reno" },
  { name: "Design & 3D", short: "Design" },
  { name: "Hacking", short: "Hacking" },
  { name: "Wet Works", short: "Wet Works" },
  { name: "Carpentry", short: "Carpentry" },
  { name: "Handover", short: "Handover" }
];
const STORAGE_URL = "rc_bridge_url";
const STORAGE_TOKEN = "rc_bridge_token";

const DEMO_PAYLOAD = {
  updatedAt: new Date().toISOString(),
  sheetTitle: "Sample Renovation Trix (Demo)",
  sheetUrl: "",
  config: [
    { Key: "Budget Cap (S$)", Value: 80000, Category: "Setting", "URL / Notes": "Demo target budget" },
    { Key: "Unit", Value: "Sample 4-Room Flat", Category: "Project", "URL / Notes": "Demo Mode" },
    { Key: "ID Firm", Value: "Studio Demo (Alex)", Category: "Project", "URL / Notes": "Demo ID" },
    { Key: "Signed Contract Sum (S$)", Value: 55000, Category: "Project", "URL / Notes": "4 tranches: 10% / 40% / 45% / 5%" },
    { Key: "Reno Start", Value: "2027-01-04", Category: "Project", "URL / Notes": "Kickoff date" },
    { Key: "Target Move-In", Value: "Q3 2027", Category: "Project", "URL / Notes": "" },
    { Key: "Current Stage", Value: "Design & 3D", Category: "Setting", "URL / Notes": "" },
    { Key: "00_Inbox", Value: "Mobile Drop Folder", Category: "Vault", "URL / Notes": "https://drive.google.com" },
    { Key: "3D Renderings", Value: "3D Folder", Category: "Vault", "URL / Notes": "https://drive.google.com" },
    { Key: "Signed ID Contract (PDF)", Value: "Sample_ID_Contract_Signed.pdf", Category: "Vault", "URL / Notes": "https://drive.google.com" },
    { Key: "ID Electrical Pricing (PDF)", Value: "Sample_Electrical_Pricing.pdf", Category: "Vault", "URL / Notes": "https://drive.google.com" }
  ],
  budget: [
    { _row: 2, Date: "2026-11-20", Category: "ID Contract", Item: "ID Contract — Tranche 1 (10% Deposit)", Vendor: "Studio Demo", "Budgeted (S$)": 5500, "Committed (S$)": 5500, "Paid (S$)": 5500, Status: "Fully Paid", Payer: "Partner A", "Payment Method": "Bank Transfer", "Receipt Link": "" },
    { _row: 3, Date: "Est. Jan 2027", Category: "ID Contract", Item: "ID Contract — Tranche 2 (40% Commencement)", Vendor: "Studio Demo", "Budgeted (S$)": 22000, "Committed (S$)": 22000, "Paid (S$)": 0, Status: "Committed", Payer: "Together", "Payment Method": "Bank Transfer", "Receipt Link": "" },
    { _row: 4, Date: "Est. Feb 2027", Category: "ID Contract", Item: "ID Contract — Tranche 3 (45% Pre-Carpentry)", Vendor: "Studio Demo", "Budgeted (S$)": 24750, "Committed (S$)": 24750, "Paid (S$)": 0, Status: "Committed", Payer: "Together", "Payment Method": "Bank Transfer", "Receipt Link": "" },
    { _row: 5, Date: "Est. Mar 2027", Category: "ID Contract", Item: "ID Contract — Tranche 4 (5% Handover)", Vendor: "Studio Demo", "Budgeted (S$)": 2750, "Committed (S$)": 2750, "Paid (S$)": 0, Status: "Committed", Payer: "Together", "Payment Method": "Bank Transfer", "Receipt Link": "" },
    { _row: 6, Date: "2026-12-10", Category: "Flooring", Item: "Vinyl Flooring Package (Deposit Paid)", Vendor: "Flooring Co", "Budgeted (S$)": 7500, "Committed (S$)": 7500, "Paid (S$)": 1000, Status: "Deposit Paid", Payer: "Partner A", "Payment Method": "PayNow", "Receipt Link": "" },
    { _row: 7, Date: "2026-11-15", Category: "Appliances", Item: "Kitchen & Laundry Appliances Bundle", Vendor: "Retail Store", "Budgeted (S$)": 8200, "Committed (S$)": 8200, "Paid (S$)": 8200, Status: "Fully Paid", Payer: "Together", "Payment Method": "Card", "Receipt Link": "" },
    { _row: 8, Date: "TBD", Category: "Aircon", Item: "System 4 Inverter Aircon", Vendor: "TBD", "Budgeted (S$)": 4500, "Committed (S$)": 0, "Paid (S$)": 0, Status: "Researching", Payer: "Together", "Payment Method": "TBD", "Receipt Link": "" },
    { _row: 9, Date: "TBD", Category: "VO", Item: "Expected Flooring Offset Credit", Vendor: "Studio Demo", "Budgeted (S$)": -6500, "Committed (S$)": 0, "Paid (S$)": 0, Status: "Quoted", Payer: "Together", "Payment Method": "Offset", "Receipt Link": "" }
  ],
  decisions: [
    { _row: 2, Type: "Selection", "Room / Zone": "Living & Foyer", Item: "Whole-House Flooring", "Contract Cap / Budget": "Offset via VO", "Selected Model / SKU": "Stone-Look Vinyl Series A", Vendor: "Flooring Co", "Price (S$)": 7500, "Dimensions / Cutout / Power Req": "950 sqft, no skirting", Status: "Ordered", "Warranty / Delivery": "Est. Feb 2027 install; $1k paid", "Doc / Manual Link": "", Notes: "Confirm transition strip at toilet kerbs", "Buy By": "Bought" },
    { _row: 3, Type: "Appliance", "Room / Zone": "Kitchen", Item: "Induction Hob", "Contract Cap / Budget": "Purchased", "Selected Model / SKU": "Model IH-200", Vendor: "Retail Store", "Price (S$)": 850, "Dimensions / Cutout / Power Req": "Cutout 680x380mm; 20A dedicated isolator", Status: "Ordered", "Warranty / Delivery": "Paid • Hold for Carpentry", "Doc / Manual Link": "", Notes: "Share cutout sheet with carpenter", "Buy By": "Bought" },
    { _row: 4, Type: "Selection", "Room / Zone": "Bathrooms", Item: "Floor & Wall Tiles", "Contract Cap / Budget": "$3.50 psf", "Selected Model / SKU": "300x600 Anti-slip R10 (Confirmed)", Vendor: "Studio Demo", "Price (S$)": 0, "Dimensions / Cutout / Power Req": "Rectified edge, matching grout", Status: "Confirmed", "Warranty / Delivery": "Per ID contract", "Doc / Manual Link": "", Notes: "Finalize grout shade together", "Buy By": "" },
    { _row: 5, Type: "Selection", "Room / Zone": "Whole House", Item: "Carpentry Laminates", "Contract Cap / Budget": "Per ID contract", "Selected Model / SKU": "TBD — Warm oak vs matte sand", Vendor: "Studio Demo", "Price (S$)": 0, "Dimensions / Cutout / Power Req": "Unlocks updated 3D renders & fabrication", Status: "Researching", "Warranty / Delivery": "Before 3D & Carpentry", "Doc / Manual Link": "", Notes: "Pair laminate samples with vinyl flooring sample", "Buy By": "" },
    { _row: 6, Type: "Selection", "Room / Zone": "Bathrooms", Item: "Toilet Doors", "Contract Cap / Budget": "Per ID contract / VO", "Selected Model / SKU": "TBD — Bi-fold or Slide & Swing", Vendor: "Studio Demo", "Price (S$)": 0, "Dimensions / Cutout / Power Req": "Waterproof frame matching bathroom tiles", Status: "Researching", "Warranty / Delivery": "Before Wet Works", "Doc / Manual Link": "", Notes: "Confirm if included in contract or VO", "Buy By": "" },
    { _row: 7, Type: "Smart Home", "Room / Zone": "Whole House", Item: "Smart Switches & Neutral Wire", "Contract Cap / Budget": "$1,500 est.", "Selected Model / SKU": "Zigbee Neutral Switches", Vendor: "DIY / Electrician", "Price (S$)": 1500, "Dimensions / Cutout / Power Req": "Neutral wire required at every switch box", Status: "Planned", "Warranty / Delivery": "Brief before hacking", "Doc / Manual Link": "", Notes: "Brief electrician during site walk", "Buy By": "Before Wet Works" },
    { _row: 8, Type: "Smart Home", "Room / Zone": "Letterbox", Item: "Digital Letterbox Lock", "Contract Cap / Budget": "$20 DIY", "Selected Model / SKU": "Sample 8-Digit Keypad Cam Lock (20mm Anti-CW)", Vendor: "Local Hardware", "Price (S$)": 20, "Dimensions / Cutout / Power Req": "20mm barrel, Anti-Clockwise; add rubber washer behind nut", Status: "Planned", "Warranty / Delivery": "Buy with Main Door Lock if not bundled", "Doc / Manual Link": "", Notes: "Change Admin & User PINs on arrival", "Buy By": "Before Handover" },
    { _row: 9, Type: "Comparison", "Room / Zone": "Sample Aircon System 4", Item: "Retailer A — Smart Model", "Contract Cap / Budget": "~$4,100 nett (3-trip, after voucher)", "Selected Model / SKU": "Sample Smart Inverter 9+9+12+24", Vendor: "Retailer A (3rd-party installer)", "Price (S$)": 4100, "Dimensions / Cutout / Power Req": "50ft cap; verify SWG22 & Class 0", Status: "Archived", "Warranty / Delivery": "1-yr 3rd-party install", "Doc / Manual Link": "", Notes: "1-Trip Cash Total: $3,900; 3-Trip Cash Total: [+] ~$4,100 (+$200); Nett Total (incl. Vouchers): [+] ~$4,100 cash; Piping Allowance: 50ft cap; Materials: [!] Verify SWG22 + Class 0; Dismantling & Disposal: [-] Not included; Installer & Warranty: [-] 3rd-party • 1-yr workmanship; Smart System / HA: [+] Built-in Wi-Fi", "Buy By": "" },
    { _row: 10, Type: "Comparison", "Room / Zone": "Sample Aircon System 4", Item: "Retailer B — Smart Model", "Contract Cap / Budget": "~$4,310 nett ($4,670 - $360 voucher)", "Selected Model / SKU": "Sample Smart Inverter 9+9+12+24", Vendor: "Retailer B (In-house team)", "Price (S$)": 4310, "Dimensions / Cutout / Power Req": "50ft cap; SWG22 + Class 0 included", Status: "Selected", "Warranty / Delivery": "3-yr in-house install", "Doc / Manual Link": "", Notes: "1-Trip Cash Total: $4,500; 3-Trip Cash Total: $4,670 (+$170); Nett Total (incl. Vouchers): [+] ~$4,310 nett ($4,670 - $360 voucher); Piping Allowance: 50ft cap; Materials: [+] Free upgrade SWG22 + Class 0; Dismantling & Disposal: [+] Free std dismantle & disposal; Installer & Warranty: [+] In-house • 3-yr install warranty; Smart System / HA: [+] Built-in Wi-Fi", "Buy By": "" },
    { _row: 11, Type: "Comparison", "Room / Zone": "Sample Aircon System 4", Item: "Retailer A — Standard Model", "Contract Cap / Budget": "~$4,300 nett (3-trip, after voucher)", "Selected Model / SKU": "Sample Standard Inverter 9+9+12+24", Vendor: "Retailer A (3rd-party installer)", "Price (S$)": 4300, "Dimensions / Cutout / Power Req": "50ft cap; verify SWG22 & Class 0", Status: "Archived", "Warranty / Delivery": "1-yr 3rd-party install", "Doc / Manual Link": "", Notes: "1-Trip Cash Total: $4,100; 3-Trip Cash Total: ~$4,300 (+$200); Nett Total (incl. Vouchers): ~$4,300 cash; Piping Allowance: 50ft cap; Materials: [!] Verify SWG22 + Class 0; Dismantling & Disposal: [-] Not included; Installer & Warranty: [-] 3rd-party • 1-yr workmanship; Smart System / HA: [-] No built-in Wi-Fi (needs add-on)", "Buy By": "" }
  ],
  voUpdates: [
    { _row: 2, Date: "2026-12-27", Kind: "VO Credit", "VO # / Ref": "VO-01", "Room / Area": "Whole House", Description: "Omit standard flooring from ID contract (shifted to direct vinyl vendor)", "Amount (S$)": -6500, Status: "Quoted", "Notes / Doc Link": "Verify unit rate and confirm written VO before Tranche 2" },
    { _row: 3, Date: "2026-12-23", Kind: "VO Add-on", "VO # / Ref": "VO-01", "Room / Area": "Bedrooms", Description: "Replace existing bedroom doors (old frames worn)", "Amount (S$)": 0, Status: "Pending Quote", "Notes / Doc Link": "Confirm door style & colour against updated 3D" },
    { _row: 4, Date: "2026-12-23", Kind: "VO Add-on", "VO # / Ref": "VO-01", "Room / Area": "Living & Kitchen", Description: "Subfloor levelling & surface prep prior to direct vinyl install", "Amount (S$)": 0, Status: "Pending Quote", "Notes / Doc Link": "Must complete before flooring installation" },
    { _row: 5, Date: "2026-12-23", Kind: "ID Update", "VO # / Ref": "Permit", "Room / Area": "Whole House", Description: "HDB renovation & hacking permit approved", "Amount (S$)": 0, Status: "Logged", "Notes / Doc Link": "Cleared for Jan 4 kickoff" }
  ],
  openItems: [
    { _row: 2, Date: "2026-12-22", "Topic / Room": "Flooring VO", "Item / Question": "Confirm written VO credit for removing standard flooring from ID contract", Owner: "ID (Alex)", Status: "Waiting on ID", "Cost Impact (S$)": -6500, "Resolution / Next Step": "Get revised breakdown before Tranche 2", Priority: "High", "Last Chased": "2026-12-23" },
    { _row: 3, Date: "2026-12-24", "Topic / Room": "Design & 3D", "Item / Question": "Send master renovation schedule & updated 3D renders for Living & Kitchen", Owner: "ID (Alex)", Status: "Waiting on ID", "Cost Impact (S$)": 0, "Resolution / Next Step": "Review together once uploaded to 3D folder", Priority: "High", "Last Chased": "2026-12-26" },
    { _row: 4, Date: "2026-12-26", "Topic / Room": "Aircon", "Item / Question": "Compare final System 4 quotes & confirm 2-trip installation schedule", Owner: "Us", Status: "Open", "Cost Impact (S$)": 4500, "Resolution / Next Step": "Confirm copper pipe gauge & insulation class", Priority: "High", "Last Chased": "" },
    { _row: 5, Date: "2026-12-27", "Topic / Room": "Bathrooms", "Item / Question": "Pick shower screen frame finish (matte black vs brushed nickel)", Owner: "Us", Status: "Open", "Cost Impact (S$)": 0, "Resolution / Next Step": "Discuss against shortlisted bathroom tiles", Priority: "Medium", "Last Chased": "" }
  ],
  schedule: [
    { _row: 2, "Target Date": "2027-01-04", Stage: "Hacking", Type: "Milestone", Milestone: "Renovation Kickoff & Site Protection", Owner: "ID (Alex)", Status: "Confirmed", "Dependencies / Notes": "HDB permit posted; confirm master schedule from ID" },
    { _row: 3, "Target Date": "2027-01-08", Stage: "Wet Works", Type: "Handoff Gate", Milestone: "Electrical, Neutral Wire & Robot Vacuum Plumbing Walkthrough", Owner: "Us", Status: "Planned", "Dependencies / Notes": "Must sign off before tiling & wet works close walls" },
    { _row: 4, "Target Date": "Est. Mid Jan 2027", Stage: "Wet Works", Type: "Handoff Gate", Milestone: "Aircon 1st-Trip Trunking & Piping", Owner: "Vendor", Status: "Waiting on ID", "Dependencies / Notes": "Schedule before false ceiling / box-up" },
    { _row: 5, "Target Date": "Est. Feb 2027", Stage: "Carpentry", Type: "Delivery", Milestone: "Whole-House Vinyl Flooring Installation", Owner: "Vendor", Status: "Planned", "Dependencies / Notes": "After wet works & first coat painting; before carpentry" },
    { _row: 6, "Target Date": "Est. Late Feb 2027", Stage: "Carpentry", Type: "Delivery", Milestone: "Kitchen & Laundry Appliances Delivery", Owner: "Us", Status: "Planned", "Dependencies / Notes": "Coordinate hob cutout & cabinet clearances with carpenter" },
    { _row: 7, "Target Date": "Est. Mar 2027", Stage: "Handover", Type: "Handoff Gate", Milestone: "Defect Inspection & Tranche 4 (5%) Release", Owner: "Us", Status: "Planned", "Dependencies / Notes": "Release final 5% only after snag list is cleared" }
  ],
  capabilities: { nativePreview: true },
  designFiles: [
    {
      id: "demo-brief-doc",
      name: "00_Sample_Renovation_Brief",
      group: "Brief & General",
      mime: "application/vnd.google-apps.document",
      modified: "2026-12-28",
      previewUrl: "",
      viewUrl: "https://docs.google.com"
    },
    {
      id: "demo-floorplan-img",
      name: "Sample_Floor_Plan_Layout.svg",
      group: "Floor Plan & Drawings",
      mime: "image/svg+xml",
      modified: "2026-12-24",
      previewUrl: "",
      viewUrl: "https://drive.google.com"
    }
  ]
};

const DEMO_DESIGN_PREVIEWS = {
  "demo-brief-doc": {
    ok: true,
    kind: "doc",
    name: "00_Sample_Renovation_Brief",
    modified: "2026-12-28",
    viewUrl: "https://docs.google.com",
    truncated: false,
    blocks: [
      { type: "h1", text: "Sample 4-Room Flat — Renovation Brief" },
      { type: "p", text: "Warm minimalist aesthetic with durable easy-clean surfaces, concealed wiring, and smart-home neutral switches throughout." },
      { type: "h2", text: "Key Design Priorities" },
      { type: "li", level: 0, text: "Living & Foyer: Seamless stone-look vinyl flooring (no skirting), recessed warm cove lighting." },
      { type: "li", level: 0, text: "Kitchen: Induction hob (680x380mm cutout, 20A isolator), full-height pantry with appliance garage." },
      { type: "li", level: 0, text: "Bathrooms: Anti-slip R10 300x600 tiles, vanity storage with concealed socket inside mirror cabinet." },
      { type: "h2", text: "Trade Handoff Checklist" },
      {
        type: "table",
        rows: [
          ["Trade Gate", "Owner", "Status"],
          ["Neutral wire + LAN rough-in", "Electrician / Us", "Confirm before wet works"],
          ["Aircon 1st-trip trunking", "Vendor / ID", "Before false ceiling"],
          ["Direct vinyl flooring", "Flooring Co", "Before carpentry install"]
        ]
      }
    ]
  },
  "demo-floorplan-img": {
    ok: true,
    kind: "image",
    name: "Sample_Floor_Plan_Layout.svg",
    modified: "2026-12-24",
    viewUrl: "https://drive.google.com",
    dataUrl: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">` +
      `<rect width="640" height="360" fill="#0b1220"/>` +
      `<rect x="40" y="36" width="560" height="288" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>` +
      `<line x1="260" y1="36" x2="260" y2="324" stroke="#475569" stroke-width="2"/>` +
      `<line x1="260" y1="185" x2="600" y2="185" stroke="#475569" stroke-width="2"/>` +
      `<line x1="430" y1="36" x2="430" y2="185" stroke="#475569" stroke-width="2"/>` +
      `<text x="150" y="185" fill="#e2e8f0" font-family="sans-serif" font-size="16" font-weight="600" text-anchor="middle">Living &amp; Dining</text>` +
      `<text x="345" y="115" fill="#94a3b8" font-family="sans-serif" font-size="14" text-anchor="middle">Kitchen</text>` +
      `<text x="515" y="115" fill="#94a3b8" font-family="sans-serif" font-size="14" text-anchor="middle">Bathrooms</text>` +
      `<text x="430" y="260" fill="#94a3b8" font-family="sans-serif" font-size="14" text-anchor="middle">Bedrooms (Sample 4-Room Flat)</text>` +
      `</svg>`
    )
  }
};

let STATE = {
  mode: "unpaired", // unpaired | demo | live
  data: null,
  tab: "home",
  scheduleTypeFilter: "ALL",
  showDoneMilestones: true,
  designGroup: "ALL",
  selectedDesignId: null,
  designPreviews: {},
  designForceIframe: {},
  roomFilter: "ALL",
  voFilter: "ALL",
  researchType: "buy_plan",
  researchQuery: "",
  researchExpandAll: false,
  comparePair: {},
  budgetCat: "ALL",
  budgetStatus: "ALL",
  budgetQuery: "",
  showCompletedTodos: false
};

const esc = s => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const fmtSGD = n => {
  const v = Number(n || 0);
  const sign = v < 0 ? "-" : "";
  return `${sign}S$${Math.abs(v).toLocaleString("en-SG", { minimumFractionDigits: Math.abs(v) % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
};

function localTodayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function parseLocalDate(dateStr) {
  if (!dateStr) return null;
  const s = String(dateStr).trim();
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return null;
}

function daysSince(dateStr) {
  const d = parseLocalDate(dateStr);
  if (!d) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.round((today - d) / 86400000));
}

function daysUntil(dateStr) {
  const d = parseLocalDate(dateStr);
  if (!d) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((d - today) / 86400000);
}

function getConfig(key, fallback = "") {
  const rows = (STATE.data && STATE.data.config) || [];
  const hit = rows.find(r => String(r.Key || "").trim().toLowerCase() === key.toLowerCase());
  return hit && hit.Value !== "" && hit.Value !== undefined ? hit.Value : fallback;
}

function getIdShortName() {
  const firm = String(getConfig("ID Firm", "")).trim();
  const paren = firm.match(/\(([^)]+)\)/);
  if (paren && paren[1]) return paren[1].trim().split(/\s+/)[0];
  return "ID";
}

function isIdChaseItem(it) {
  const owner = String(it.Owner || "").toLowerCase();
  const status = String(it.Status || "").toLowerCase();
  const idFirm = String(getConfig("ID Firm", "")).toLowerCase();
  const idTokens = idFirm.split(/[^a-z0-9]+/).filter(w => w.length >= 4);
  const matchesIdName = idTokens.some(tok => owner.includes(tok));
  return status.includes("waiting") || owner.includes("id") || owner.includes("designer") || matchesIdName;
}

function ownerBadge(ownerStr) {
  const raw = String(ownerStr || "").trim() || "Us";
  let cls = "bg-emerald-500/15 text-emerald-300 border-emerald-500/35";
  if (/vendor/i.test(raw)) cls = "bg-slate-800 text-slate-300 border-slate-700";
  else if (isIdChaseItem({ Owner: raw, Status: "" })) cls = "bg-amber-500/15 text-amber-300 border-amber-500/35";
  return `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap ${cls}">${esc(raw)}</span>`;
}

function isDone(it) {
  return /^(done|decided|vo approved|closed|completed)$/i.test(String(it.Status || "").trim());
}

function isApprovedVO(r) {
  return /^(approved|vo approved|confirmed|applied|settled|done|fully paid)$/i.test(String(r.Status || "").trim());
}

function priorityRank(p) {
  const s = String(p || "").toLowerCase();
  if (s === "high") return 0;
  if (s === "medium") return 1;
  return 2;
}

function statusPill(st) {
  const s = String(st || "");
  let cls = "bg-slate-800 text-slate-300 border-slate-700";
  if (/Archived/i.test(s)) cls = "bg-slate-800/80 text-slate-400 border-slate-700";
  else if (/Fully Paid|Ordered|Delivered|Installed|Selected|Done|VO Approved|Decided|Completed|Preferred/i.test(s)) cls = "bg-emerald-500/15 text-emerald-300 border-emerald-500/35";
  else if (/Deposit Paid|Committed|Confirmed|Shortlisted|Planned|Benchmark/i.test(s)) cls = "bg-sky-500/15 text-sky-300 border-sky-500/35";
  else if (/Waiting|Researching|Quoted/i.test(s)) cls = "bg-amber-500/15 text-amber-300 border-amber-500/35";
  else if (/Open|Blocked|Delayed/i.test(s)) cls = "bg-rose-500/15 text-rose-300 border-rose-500/35";
  return `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border whitespace-nowrap ${cls}">${esc(s)}</span>`;
}

function isComparisonRow(d) {
  return /^comparison\b/i.test(String((d && d.Type) || "").trim());
}

function isComparisonArchived(group) {
  if (!group || !Array.isArray(group.options)) return false;
  return group.options.some(o =>
    /archived/i.test(String(o.Type || "")) ||
    /^(selected|decided|ordered|archived|closed|done)$/i.test(String(o.Status || "").trim())
  );
}

function getComparisonGroups(mode = "all") {
  const rows = ((STATE.data && STATE.data.decisions) || []).filter(isComparisonRow);
  const map = new Map();
  rows.forEach(r => {
    const group = String(r["Room / Zone"] || "Quote Comparison").trim();
    if (!map.has(group)) map.set(group, []);
    map.get(group).push(r);
  });
  const all = Array.from(map.entries()).map(([title, options]) => ({ title, options }));
  if (mode === "active") return all.filter(g => !isComparisonArchived(g));
  if (mode === "archived") return all.filter(isComparisonArchived);
  return all;
}

function classifyDecision(d) {
  const st = String((d && d.Status) || "").trim();
  const buyBy = String((d && d["Buy By"]) || "").trim();
  const type = String((d && d.Type) || "").trim();
  if (/^(ordered|delivered|installed|paid|purchased|fully paid)$/i.test(st) || /^bought$/i.test(buyBy)) {
    return "bought";
  }
  if (/^selection$/i.test(type) && !buyBy) {
    return "id_spec";
  }
  if (buyBy || /^(researching|shortlisted|planned|decided)$/i.test(st) || /^(appliance|smart home|purchase|furniture)$/i.test(type)) {
    return "to_buy";
  }
  return "id_spec";
}

function isIdSelectionDecided(d) {
  const st = String((d && d.Status) || "").trim();
  return /^(confirmed|decided|selected|ordered|delivered|installed|done|completed)$/i.test(st);
}

function isVoFinancialKind(kind) {
  return !/update/i.test(String(kind || ""));
}

function getVoUpdateRows() {
  const explicit = (STATE.data && Array.isArray(STATE.data.voUpdates) && STATE.data.voUpdates.length) ? STATE.data.voUpdates : null;
  if (explicit) return { rows: explicit, derived: false };

  // Zero-downtime fallback before Code.gs is redeployed with VO & Updates support
  const derived = [];
  const budgetRows = (STATE.data && STATE.data.budget) || [];
  budgetRows.filter(r => /^vo$/i.test(String(r.Category || "").trim())).forEach((r, idx) => {
    const amt = Number(r["Budgeted (S$)"] || 0);
    derived.push({
      _row: -(idx + 1),
      Date: r.Date || "TBD",
      Kind: amt < 0 ? "VO Credit" : "VO Add-on",
      "VO # / Ref": "VO-01",
      "Room / Area": "Whole House",
      Description: r.Item,
      "Amount (S$)": amt,
      Status: r.Status || "Quoted",
      "Notes / Doc Link": "From Budget & Payments (redeploy Code.gs for live VO & Updates tab)"
    });
  });
  const decRows = ((STATE.data && STATE.data.decisions) || []).filter(d => !isComparisonRow(d));
  decRows.filter(d => /pending vo/i.test(String(d["Contract Cap / Budget"] || ""))).forEach((d, idx) => {
    derived.push({
      _row: -(20 + idx),
      Date: "TBD",
      Kind: "VO Add-on",
      "VO # / Ref": "VO-01",
      "Room / Area": d["Room / Zone"] || "General",
      Description: `${d.Item}${d["Selected Model / SKU"] ? ` — ${d["Selected Model / SKU"]}` : ""}`,
      "Amount (S$)": Number(d["Price (S$)"] || 0),
      Status: "Pending Quote",
      "Notes / Doc Link": d.Notes || "From Decisions & Specs"
    });
  });
  return { rows: derived, derived: true };
}

function getVoSummary() {
  const { rows, derived } = getVoUpdateRows();
  const budgetRows = (STATE.data && STATE.data.budget) || [];
  const trancheSum = budgetRows.filter(r => r.Category === "ID Contract").reduce((s, r) => s + Number(r["Committed (S$)"] || r["Budgeted (S$)"] || 0), 0);
  const signedContract = Number(getConfig("Signed Contract Sum (S$)", 0)) || trancheSum;

  const voRows = rows.filter(r => isVoFinancialKind(r.Kind) && !/^dropped$/i.test(String(r.Status || "").trim()));
  let approvedNet = 0;
  let pendingQuotedNet = 0;
  let pendingTbdCount = 0;
  let pendingCount = 0;

  voRows.forEach(r => {
    const amt = Number(r["Amount (S$)"] || 0);
    if (isApprovedVO(r)) {
      approvedNet += amt;
    } else {
      pendingCount += 1;
      if (amt !== 0) pendingQuotedNet += amt;
      else pendingTbdCount += 1;
    }
  });

  const hasExplicit = !derived && rows.length > 0;
  const projectedIdTotal = signedContract + approvedNet + pendingQuotedNet;
  return {
    signedContract,
    approvedNet,
    pendingQuotedNet,
    pendingTbdCount,
    pendingCount,
    projectedIdTotal,
    hasExplicit,
    voRows,
    allRows: rows,
    derived
  };
}

function buyStageRank(buyBy) {
  const s = String(buyBy || "").toLowerCase();
  if (/pre-reno|now|asap/i.test(s)) return 1;
  if (/hack/i.test(s)) return 2;
  if (/wet|til|electr|plumb/i.test(s)) return 3;
  if (/paint|floor/i.test(s)) return 4;
  if (/carpentr/i.test(s)) return 5;
  if (/handover|move/i.test(s)) return 6;
  return 7;
}

function parseComparisonNotes(notesStr) {
  const raw = String(notesStr || "").trim();
  if (!raw) return [];
  const pairs = [];
  raw.split(/\s*;\s*/).forEach(part => {
    const idx = part.indexOf(":");
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      if (k && v) pairs.push([k, v]);
    }
  });
  return pairs;
}

function jumpToComparison() {
  STATE.researchType = "all";
  STATE.researchQuery = "";
  setTab("research");
}

function priorityPill(p) {
  const s = String(p || "Medium");
  const cls = /^high$/i.test(s)
    ? "bg-rose-500/15 text-rose-300 border-rose-500/35"
    : /^low$/i.test(s)
      ? "bg-slate-800 text-slate-400 border-slate-700"
      : "bg-amber-500/15 text-amber-300 border-amber-500/35";
  return `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap ${cls}">${esc(s)}</span>`;
}

function showToast(msg, tone = "ok") {
  const root = document.getElementById("toastRoot");
  const el = document.createElement("div");
  const cls = tone === "err"
    ? "bg-rose-950/95 border-rose-700 text-rose-100"
    : "bg-slate-900/95 border-emerald-600/60 text-emerald-100";
  el.className = `pointer-events-auto px-3.5 py-2.5 rounded-xl border text-xs font-medium shadow-lg ${cls}`;
  el.textContent = msg;
  root.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

/* ---------- Schedule Helpers ---------- */

function getScheduleRows() {
  const explicit = (STATE.data && Array.isArray(STATE.data.schedule) && STATE.data.schedule.length) ? STATE.data.schedule : null;
  if (explicit) return { rows: explicit, derived: false };

  // Fallback synthesis before the user adds the Schedule tab & redeploys Code.gs
  const derived = [];
  const start = getConfig("Reno Start", "");
  if (start) {
    derived.push({
      _row: -1,
      "Target Date": start,
      Stage: "Hacking",
      Type: "Milestone",
      Milestone: "Renovation Start Date",
      Owner: getIdShortName(),
      Status: "Confirmed",
      "Dependencies / Notes": "From Config & Links — waiting for ID master schedule"
    });
  }
  const budgetRows = (STATE.data && STATE.data.budget) || [];
  budgetRows.filter(r => r.Category === "ID Contract" && !isDone(r) && String(r.Status || "").toLowerCase() !== "fully paid").forEach((t, idx) => {
    derived.push({
      _row: -(10 + idx),
      "Target Date": t.Date || "TBD",
      Stage: /commencement/i.test(t.Item) ? "Hacking" : /carpentry/i.test(t.Item) ? "Carpentry" : /handover/i.test(t.Item) ? "Handover" : "Wet Works",
      Type: "Tranche",
      Milestone: `${t.Item} (${fmtSGD(t["Committed (S$)"])})`,
      Owner: "Together",
      Status: t.Status || "Committed",
      "Dependencies / Notes": "From Budget & Payments"
    });
  });
  const decRows = ((STATE.data && STATE.data.decisions) || []).filter(d => !isComparisonRow(d));
  decRows.filter(d => d["Warranty / Delivery"] && /est\.|before|install|deliver|jan|feb|mar|apr|may|jun/i.test(String(d["Warranty / Delivery"]))).forEach((d, idx) => {
    derived.push({
      _row: -(50 + idx),
      "Target Date": d["Warranty / Delivery"],
      Stage: /floor/i.test(d.Item) ? "Carpentry" : /electric|smart/i.test(d.Item) ? "Wet Works" : "Carpentry",
      Type: "Delivery",
      Milestone: `${d.Item} — ${d["Selected Model / SKU"]}`,
      Owner: d.Vendor || "Vendor",
      Status: d.Status || "Planned",
      "Dependencies / Notes": d["Dimensions / Cutout / Power Req"] || d.Notes || ""
    });
  });
  return { rows: derived, derived: true };
}

/* ---------- Navigation & Shell ---------- */

function setTab(t) {
  STATE.tab = t;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderHeader() {
  const paired = STATE.mode === "live" || STATE.mode === "demo";
  document.getElementById("onboardingBox").classList.toggle("hidden", paired);
  document.getElementById("mainTabs").classList.toggle("hidden", !paired);
  document.getElementById("appView").classList.toggle("hidden", !paired);
  document.getElementById("btnRefresh").classList.toggle("hidden", STATE.mode !== "live");

  const vaultBtn = document.getElementById("btnVault");
  if (vaultBtn) {
    vaultBtn.classList.toggle("hidden", !paired);
    const vAct = STATE.tab === "vault";
    vaultBtn.className = `${paired ? "inline-flex" : "hidden"} min-h-[40px] px-2.5 sm:px-3 py-2 rounded-xl text-xs font-semibold border whitespace-nowrap transition items-center gap-1.5 ${vAct ? "bg-sky-700 border-sky-500 text-white" : "bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200"}`;
  }

  const editBtn = document.getElementById("btnEditSheet");
  if (STATE.data && STATE.data.sheetUrl) {
    editBtn.href = STATE.data.sheetUrl;
    editBtn.classList.remove("hidden");
  } else {
    editBtn.classList.add("hidden");
  }

  const pill = document.getElementById("syncPill");
  if (STATE.mode === "live") {
    pill.textContent = "Live Synced";
    pill.className = "inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 whitespace-nowrap shrink-0";
  } else if (STATE.mode === "demo") {
    pill.textContent = "Demo Mode";
    pill.className = "inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 border border-amber-500/35 text-amber-300 whitespace-nowrap shrink-0";
  } else {
    pill.textContent = "Not Paired";
    pill.className = "inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-800 border border-slate-700 text-slate-300 whitespace-nowrap shrink-0";
  }

  if (paired) {
    const unit = getConfig("Unit", "Renovation Project");
    const idFirm = getConfig("ID Firm", "");
    const target = getConfig("Target Move-In", "");
    document.getElementById("appSub").textContent = [unit, idFirm, target ? `Target ${target}` : ""].filter(Boolean).join(" • ");

    const activeOpen = (STATE.data.openItems || []).filter(it => !isDone(it)).length;
    const voSum = getVoSummary();
    const pendingDecisions = ((STATE.data.decisions || []).filter(d => !isComparisonRow(d) && classifyDecision(d) === "id_spec" && !isIdSelectionDecided(d))).length;
    const idBadge = voSum.pendingCount + pendingDecisions;
    const tabs = [
      { id: "home",     icon: "🏠", short: "Home",     full: "Home", badge: activeOpen },
      { id: "schedule", icon: "📅", short: "Schedule", full: "Schedule" },
      { id: "design",   icon: "🎨", short: "Design",   full: "Design & 3D" },
      { id: "id_vos",   icon: "📝", short: "ID & VOs", full: "ID & VOs", badge: idBadge },
      { id: "research", icon: "🛒", short: "Buy",      full: "Buy & Specs" },
      { id: "budget",   icon: "💰", short: "Budget",   full: "Budget" }
    ];
    document.getElementById("mainTabs").innerHTML = tabs.map(t => {
      const act = STATE.tab === t.id;
      return `<button type="button" onclick="setTab('${t.id}')" class="relative min-w-0 w-full md:w-auto overflow-hidden min-h-[54px] md:min-h-[40px] px-1 md:px-3.5 py-1.5 rounded-lg text-xs font-semibold transition flex flex-col md:flex-row items-center justify-center gap-0.5 md:gap-1.5 whitespace-nowrap ${act ? "bg-sky-700 text-white shadow-sm" : "text-slate-300 hover:text-white md:hover:bg-slate-800/70"}">
        <span class="text-base md:text-xs leading-none">${t.icon}</span>
        <span class="md:hidden text-[10px] leading-tight truncate max-w-full">${t.short}</span>
        <span class="hidden md:inline">${t.full}</span>
        ${t.badge > 0 ? `<span class="md:hidden absolute top-1 right-1 px-1 rounded-full text-[9px] font-bold bg-rose-500/30 text-rose-200">${t.badge}</span>` : ""}
      </button>`;
    }).join("");
  }
}

/* ---------- Tab 1: Home (Action, Progress & Upcoming Gates) ---------- */

function renderHome() {
  const currentStage = String(getConfig("Current Stage", "Design & 3D"));
  const stageIdx = Math.max(0, STAGES.findIndex(s => s.name.toLowerCase() === currentStage.toLowerCase()));
  const idLabel = getIdShortName();

  const allOpen = (STATE.data.openItems || []).slice();
  const myTodos = allOpen.filter(it => !isIdChaseItem(it)).sort((a, b) => Number(isDone(a)) - Number(isDone(b)) || priorityRank(a.Priority) - priorityRank(b.Priority));
  const idChase = allOpen.filter(it => isIdChaseItem(it)).sort((a, b) => Number(isDone(a)) - Number(isDone(b)) || priorityRank(a.Priority) - priorityRank(b.Priority));

  const visibleTodos = STATE.showCompletedTodos ? myTodos : myTodos.filter(it => !isDone(it));
  const visibleChase = idChase.filter(it => !isDone(it));

  // Honest cashflow math: never subtract unapproved VO credits from signed Committed Due
  const budgetRows = STATE.data.budget || [];
  const cap = Number(getConfig("Budget Cap (S$)", 95000)) || 95000;
  const paid = budgetRows.reduce((s, r) => s + Number(r["Paid (S$)"] || 0), 0);
  const balDue = budgetRows.reduce((s, r) => s + Math.max(0, Number(r["Committed (S$)"] || 0) - Number(r["Paid (S$)"] || 0)), 0);
  const pendingVO = budgetRows.filter(r => Number(r["Budgeted (S$)"] || 0) < 0 && !isApprovedVO(r)).reduce((s, r) => s + Number(r["Budgeted (S$)"] || 0), 0);
  const approvedVO = budgetRows.filter(r => Number(r["Budgeted (S$)"] || 0) < 0 && isApprovedVO(r)).reduce((s, r) => s + Number(r["Budgeted (S$)"] || 0), 0);
  const pctPaid = Math.min(100, (paid / cap) * 100);
  const pctDue = Math.min(100 - pctPaid, (Math.max(0, balDue + approvedVO) / cap) * 100);

  // Upcoming milestones strip
  const sched = getScheduleRows();
  const upcoming = sched.rows.filter(m => !isDone(m)).slice(0, 3);
  const renoStart = getConfig("Reno Start", "");
  const startDiff = daysUntil(renoStart);
  const startBadge = startDiff === null ? ""
    : startDiff > 0 ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-sky-500/15 border border-sky-500/35 text-sky-300">Starts in ${startDiff}d (${esc(renoStart)})</span>`
    : startDiff === 0 ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 border border-emerald-500/35 text-emerald-300">Starts Today!</span>`
    : `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 border border-emerald-500/35 text-emerald-300">Day ${Math.abs(startDiff) + 1} of Reno</span>`;

  return `
    <!-- Stage Progress Bar -->
    <section class="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2 flex-wrap">
          <h2 class="text-xs font-semibold uppercase tracking-wider text-slate-400">Renovation Stage Progress</h2>
          ${startBadge}
        </div>
        <span class="text-[11px] text-slate-400">Tap a stage to update</span>
      </div>
      <div class="grid grid-cols-3 sm:grid-cols-6 gap-2">
        ${STAGES.map((st, idx) => {
          const done = idx < stageIdx;
          const active = idx === stageIdx;
          const ring = done
            ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
            : active
              ? "bg-sky-500/20 border-sky-400 text-white rc-stage-pulse"
              : "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700";
          return `<button type="button" onclick="updateStage('${esc(st.name)}')" class="min-w-0 p-2 sm:p-2.5 rounded-xl border text-left transition flex flex-col gap-1 ${ring}">
            <div class="flex items-center justify-between">
              <span class="text-[11px] font-bold">${done ? "✓" : idx + 1}</span>
              <span class="text-[10px] opacity-80">${done ? "Done" : active ? "Now" : "Next"}</span>
            </div>
            <div class="text-[11px] sm:text-xs font-semibold truncate sm:hidden">${esc(st.short)}</div>
            <div class="text-xs font-semibold truncate hidden sm:block">${esc(st.name)}</div>
          </button>`;
        }).join("")}
      </div>
    </section>

    <!-- Main 2-Column Hero: Our To-Dos + Chase ID -->
    <section class="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
      <!-- Our To-Dos -->
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-3 flex flex-col justify-between">
        <div class="space-y-3">
          <div class="flex items-start justify-between gap-2">
            <div>
              <h2 class="text-sm font-bold text-slate-100">Our To-Dos</h2>
              <p class="text-[11px] text-slate-400">${myTodos.filter(x => !isDone(x)).length} open items to decide or action together</p>
            </div>
            <button type="button" onclick="STATE.showCompletedTodos=!STATE.showCompletedTodos;render()" class="min-h-[32px] px-2 py-1 rounded-lg text-[11px] text-slate-300 hover:text-white hover:bg-slate-800 whitespace-nowrap">${STATE.showCompletedTodos ? "Hide done" : "Show done"}</button>
          </div>
          <div class="space-y-2">
            ${visibleTodos.length ? visibleTodos.map(it => {
              const done = isDone(it);
              const cost = Number(it["Cost Impact (S$)"] || 0);
              return `<div class="p-3 rounded-xl bg-slate-950/75 border border-slate-800 flex items-start gap-2.5">
                <button type="button" onclick="toggleItemDone(${it._row})" aria-label="Toggle done" class="w-8 h-8 -ml-1 -mt-1 rounded-lg flex items-center justify-center shrink-0 hover:bg-slate-800/70 transition">
                  <span class="w-5 h-5 rounded-md border flex items-center justify-center text-xs ${done ? "bg-emerald-600 border-emerald-500 text-white" : "border-slate-500"}">${done ? "✓" : ""}</span>
                </button>
                <div class="min-w-0 flex-1 space-y-1">
                  <div class="flex items-center justify-between gap-1.5 flex-wrap">
                    <div class="flex items-center gap-1.5 flex-wrap">
                      <span class="text-[11px] font-semibold text-sky-400">${esc(it["Topic / Room"])}</span>
                      ${cost !== 0 ? `<span class="text-[11px] font-bold tabular-nums ${cost < 0 ? "text-emerald-400" : "text-amber-300"}">${cost > 0 ? "+" : ""}${fmtSGD(cost)}</span>` : ""}
                    </div>
                    ${priorityPill(it.Priority)}
                  </div>
                  <div class="text-xs sm:text-sm font-medium ${done ? "line-through text-slate-500" : "text-slate-100"}">${esc(it["Item / Question"])}</div>
                  ${it["Resolution / Next Step"] ? `<div class="text-[11px] text-slate-400">${esc(it["Resolution / Next Step"])}</div>` : ""}
                </div>
              </div>`;
            }).join("") : `<div class="p-4 rounded-xl bg-slate-950/50 border border-slate-800 text-xs text-slate-400 text-center">All caught up! No open to-dos.</div>`}
          </div>
        </div>
        <button type="button" onclick="openAddModal('Us')" class="w-full min-h-[42px] mt-2 rounded-xl border border-dashed border-slate-700 hover:border-sky-500/60 hover:bg-slate-800/50 text-xs font-semibold text-slate-300 transition">+ Add To-Do</button>
      </div>

      <!-- Chase ID -->
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-3 flex flex-col justify-between">
        <div class="space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="text-sm font-bold text-slate-100">Chase ${esc(idLabel)}</h2>
              <p class="text-[11px] text-slate-400">${visibleChase.length} pending items waiting on ID</p>
            </div>
            <button type="button" onclick="copyAllChaseWhatsApp()" class="min-h-[34px] px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-300 whitespace-nowrap transition">📋 Copy All WhatsApp</button>
          </div>
          <div class="space-y-2.5">
            ${visibleChase.length ? visibleChase.map(it => {
              const refDate = it["Last Chased"] || it.Date;
              const waitDays = daysSince(refDate);
              const waitBadge = waitDays === null ? "" : waitDays >= 4
                ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-500/15 border border-rose-500/35 text-rose-300 whitespace-nowrap">Waiting ${waitDays}d</span>`
                : `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/15 border border-amber-500/35 text-amber-300 whitespace-nowrap">Waiting ${waitDays}d</span>`;
              const cost = Number(it["Cost Impact (S$)"] || 0);
              return `<div class="p-3 rounded-xl bg-slate-950/75 border border-slate-800 space-y-2">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="text-[11px] font-semibold text-sky-400">${esc(it["Topic / Room"])}</span>
                    ${cost !== 0 ? `<span class="text-[11px] font-bold tabular-nums ${cost < 0 ? "text-emerald-400" : "text-amber-300"}">${cost > 0 ? "+" : ""}${fmtSGD(cost)}</span>` : ""}
                  </div>
                  ${waitBadge}
                </div>
                <div class="text-xs sm:text-sm font-medium text-slate-100">${esc(it["Item / Question"])}</div>
                <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <button type="button" onclick="copyOneChase(${it._row})" class="min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 transition">📋 Copy WhatsApp</button>
                    <button type="button" onclick="markItemChased(${it._row})" class="min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/35 text-sky-300 transition">✓ Chased Today</button>
                  </div>
                  <button type="button" onclick="toggleItemDone(${it._row})" class="min-h-[34px] px-2 py-1 rounded-lg text-[11px] text-slate-400 hover:text-emerald-300 hover:bg-slate-800/60">Mark Resolved</button>
                </div>
              </div>`;
            }).join("") : `<div class="p-4 rounded-xl bg-slate-950/50 border border-slate-800 text-xs text-slate-400 text-center">Nothing pending on ID right now.</div>`}
          </div>
        </div>
        <button type="button" onclick="openAddModal('ID')" class="w-full min-h-[42px] mt-2 rounded-xl border border-dashed border-slate-700 hover:border-sky-500/60 hover:bg-slate-800/50 text-xs font-semibold text-slate-300 transition">+ Add ID Chase Item</button>
      </div>
    </section>

    <!-- Upcoming Next Steps & Milestones Strip -->
    <section class="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2 class="text-xs font-bold uppercase tracking-wider text-slate-300">Upcoming Next Steps &amp; Milestones</h2>
        <div class="flex items-center gap-1.5">
          <button type="button" onclick="openMilestoneModal()" class="min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-sky-700 hover:bg-sky-600 text-white transition">+ Add Next Step</button>
          <button type="button" onclick="setTab('schedule')" class="min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold text-sky-300 hover:bg-slate-800 transition">Full Schedule →</button>
        </div>
      </div>
      ${upcoming.length ? `
        <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          ${upcoming.map(m => `
            <div class="p-3 rounded-xl bg-slate-950/75 border border-slate-800 space-y-1">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-bold text-sky-400">${esc(m["Target Date"] || "TBD")}</span>
                ${statusPill(m.Status || "Planned")}
              </div>
              <div class="text-xs font-semibold text-slate-100">${esc(m.Milestone)}</div>
              <div class="text-[11px] text-slate-400">${esc(m.Type || "Milestone")} • ${esc(m.Stage || "")}</div>
            </div>
          `).join("")}
        </div>
      ` : `<div class="text-xs text-slate-400">No upcoming milestones logged yet. Tap Full Schedule to add handoff gates and deliveries.</div>`}
    </section>

    ${(() => {
      const compGroups = getComparisonGroups("active");
      if (!compGroups.length) return "";
      return compGroups.map(g => {
        const pref = g.options.find(o => /preferred/i.test(String(o.Status || ""))) || g.options[0];
        return `
          <section class="bg-slate-900 border border-sky-500/30 rounded-xl p-4 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <span aria-hidden="true">⚖️</span>
                <h2 class="text-xs font-bold uppercase tracking-wider text-sky-300 truncate">Quote Comparison: ${esc(g.title)}</h2>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-800 text-slate-300 whitespace-nowrap">${g.options.length} options</span>
              </div>
              <button type="button" onclick="jumpToComparison()" class="min-h-[34px] px-3 py-1 rounded-lg text-[11px] font-semibold bg-sky-700 hover:bg-sky-600 text-white transition whitespace-nowrap">Compare Side-by-Side →</button>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
              ${g.options.map(o => {
                const isPref = o === pref && /preferred/i.test(String(o.Status || ""));
                return `
                  <button type="button" onclick="jumpToComparison()" class="text-left p-2.5 rounded-lg border transition ${isPref ? "bg-emerald-500/10 border-emerald-500/35 hover:border-emerald-400/60" : "bg-slate-950/75 border-slate-800 hover:border-slate-700"} space-y-1">
                    <div class="flex items-center justify-between gap-1.5">
                      <span class="text-xs font-bold text-slate-100 truncate">${esc(o.Item)}</span>
                      ${statusPill(o.Status || "Option")}
                    </div>
                    <div class="text-xs font-semibold tabular-nums ${isPref ? "text-emerald-300" : "text-slate-200"}">${esc(o["Contract Cap / Budget"] || fmtSGD(o["Price (S$)"]))}</div>
                    <div class="text-[11px] text-slate-400 line-clamp-1">${esc(o["Warranty / Delivery"] || o.Vendor || "")}</div>
                  </button>
                `;
              }).join("")}
            </div>
          </section>
        `;
      }).join("");
    })()}

    <!-- Honest Budget Burn Strip -->
    <button type="button" onclick="setTab('budget')" class="w-full text-left bg-slate-900 hover:border-slate-700 border border-slate-800 rounded-xl p-4 space-y-2.5 transition">
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="flex items-center gap-x-3 gap-y-1 flex-wrap">
          <span class="font-bold text-slate-100">Budget Burn</span>
          <span class="tabular-nums text-emerald-400 font-semibold">${fmtSGD(paid)} Paid</span>
          <span class="tabular-nums text-sky-400 font-semibold">${fmtSGD(balDue)} Signed Due</span>
          ${pendingVO < 0 ? `<span class="tabular-nums text-amber-300 font-semibold">${fmtSGD(pendingVO)} Pending VO</span>` : ""}
        </div>
        <span class="tabular-nums text-slate-400 font-semibold">${fmtSGD(cap)} Cap →</span>
      </div>
      <div class="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden flex">
        <div style="width:${pctPaid}%" class="bg-emerald-500 h-full"></div>
        <div style="width:${pctDue}%" class="bg-sky-500 h-full"></div>
      </div>
    </button>
  `;
}

/* ---------- Tab 2: Schedule & Deliveries ---------- */

function renderSchedule() {
  const { rows, derived } = getScheduleRows();
  const types = [
    { id: "ALL", label: "All" },
    { id: "Handoff Gate", label: "Handoff Gates" },
    { id: "Delivery", label: "Deliveries" },
    { id: "Milestone", label: "Milestones" },
    { id: "Tranche", label: "Tranches" }
  ];
  const filtered = rows.filter(m => {
    if (!STATE.showDoneMilestones && isDone(m)) return false;
    if (STATE.scheduleTypeFilter !== "ALL" && String(m.Type || "Milestone") !== STATE.scheduleTypeFilter) return false;
    return true;
  });

  const renoStart = getConfig("Reno Start", "");
  const targetMoveIn = getConfig("Target Move-In", "");

  return `
    <section class="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="text-sm font-bold text-slate-100">Renovation Schedule &amp; Deliveries</h2>
          <p class="text-[11px] text-slate-400">
            ${renoStart ? `Kickoff: <strong class="text-slate-200">${esc(renoStart)}</strong>` : "Kickoff date: set 'Reno Start' in Config"}
            ${targetMoveIn ? ` • Target Move-In: <strong class="text-slate-200">${esc(targetMoveIn)}</strong>` : ""}
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" onclick="STATE.showDoneMilestones=!STATE.showDoneMilestones;render()" class="min-h-[36px] px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-950 border border-slate-800 text-slate-300 hover:text-white">${STATE.showDoneMilestones ? "Hide done" : "Show done"}</button>
          <button type="button" onclick="openMilestoneModal()" class="min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-700 hover:bg-sky-600 text-white transition">+ Add Milestone</button>
        </div>
      </div>

      <div class="flex flex-wrap gap-1.5">
        ${types.map(t => `<button type="button" onclick="STATE.scheduleTypeFilter='${t.id}';render()" class="min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold transition ${STATE.scheduleTypeFilter === t.id ? "bg-sky-700 text-white" : "bg-slate-950 border border-slate-800 text-slate-300 hover:text-white"}">${t.label}</button>`).join("")}
      </div>

      ${derived ? `
        <div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 leading-relaxed">
          Showing auto-derived dates from <strong>Budget</strong> and <strong>Specs</strong>. Add a <code>Schedule</code> tab to your Master Trix and redeploy <code>apps_script/Code.gs</code> to check off and add custom milestones directly here.
        </div>
      ` : ""}

      <div class="space-y-2.5">
        ${filtered.length ? filtered.map(m => {
          const done = isDone(m);
          const canToggle = !derived && m._row > 0;
          const diff = daysUntil(m["Target Date"]);
          const countdown = !done && diff !== null
            ? (diff < 0 ? `<span class="text-[10px] font-semibold text-rose-300">${Math.abs(diff)}d past target</span>`
              : diff === 0 ? `<span class="text-[10px] font-semibold text-emerald-300">Today</span>`
              : `<span class="text-[10px] font-semibold text-sky-300">In ${diff}d</span>`)
            : "";
          return `<div class="p-3.5 rounded-xl bg-slate-950/75 border border-slate-800 flex items-start gap-3">
            ${canToggle ? `
              <button type="button" onclick="toggleMilestoneDone(${m._row})" aria-label="Toggle milestone done" class="w-8 h-8 -ml-1 -mt-0.5 rounded-lg flex items-center justify-center shrink-0 hover:bg-slate-800/70 transition">
                <span class="w-5 h-5 rounded-md border flex items-center justify-center text-xs ${done ? "bg-emerald-600 border-emerald-500 text-white" : "border-slate-500"}">${done ? "✓" : ""}</span>
              </button>
            ` : `<span class="mt-1 w-2.5 h-2.5 rounded-full shrink-0 ${done ? "bg-emerald-400" : "bg-sky-400"}"></span>`}
            <div class="min-w-0 flex-1 space-y-1">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="text-xs font-bold text-sky-400 tabular-nums">${esc(m["Target Date"] || "TBD")}</span>
                  ${countdown}
                  <span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">${esc(m.Type || "Milestone")}</span>
                  <span class="text-[10px] text-slate-400">${esc(m.Stage || "")}</span>
                </div>
                <div class="flex items-center gap-1.5">
                  ${m.Owner ? ownerBadge(m.Owner) : ""}
                  ${statusPill(m.Status || "Planned")}
                </div>
              </div>
              <div class="text-xs sm:text-sm font-semibold ${done ? "line-through text-slate-500" : "text-slate-100"}">${esc(m.Milestone)}</div>
              ${m["Dependencies / Notes"] ? `<div class="text-[11px] text-slate-400">${esc(m["Dependencies / Notes"])}</div>` : ""}
            </div>
          </div>`;
        }).join("") : `<div class="p-6 rounded-xl bg-slate-950/50 border border-slate-800 text-xs text-slate-400 text-center">No milestones match this filter.</div>`}
      </div>
    </section>
  `;
}

/* ---------- Tab 3: Design & 3D Studio (Split Screen) ---------- */

function isNativePreviewMime(mime) {
  const m = String(mime || "").toLowerCase();
  return m === "application/vnd.google-apps.document"
    || /^image\/(jpeg|jpg|png|webp|gif|svg\+xml)$/i.test(m)
    || /^text\/(plain|markdown|csv)$/i.test(m);
}

function bridgeSupportsNativePreview() {
  if (STATE.mode === "demo") return true;
  return Boolean(STATE.data && STATE.data.capabilities && STATE.data.capabilities.nativePreview);
}

function renderDocBlocks(blocks) {
  return (blocks || []).map(b => {
    if (b.type === "h1") return `<h3 class="text-base font-bold text-white pt-2 pb-1 border-b border-slate-800">${esc(b.text)}</h3>`;
    if (b.type === "h2") return `<h4 class="text-sm font-bold text-sky-300 pt-3">${esc(b.text)}</h4>`;
    if (b.type === "h3") return `<h5 class="text-xs font-bold uppercase tracking-wide text-slate-300 pt-2">${esc(b.text)}</h5>`;
    if (b.type === "li") {
      const pad = Math.min(Number(b.level || 0), 3) * 14;
      return `<div class="flex gap-2 text-xs text-slate-200 leading-relaxed" style="padding-left:${pad}px"><span class="text-sky-400 shrink-0">•</span><span>${esc(b.text)}</span></div>`;
    }
    if (b.type === "table" && Array.isArray(b.rows) && b.rows.length) {
      const [head, ...body] = b.rows;
      return `
        <div class="overflow-x-auto rounded-lg border border-slate-800 my-2">
          <table class="w-full text-[11px] text-left border-collapse">
            <thead class="bg-slate-900/90 text-slate-300">
              <tr>${head.map(c => `<th class="px-2.5 py-1.5 font-semibold border-b border-slate-800">${esc(c)}</th>`).join("")}</tr>
            </thead>
            <tbody class="divide-y divide-slate-800/80 text-slate-200">
              ${body.map(r => `<tr class="bg-slate-950/60">${r.map(c => `<td class="px-2.5 py-1.5 align-top">${esc(c)}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </div>
      `;
    }
    if (b.type === "hr") return `<hr class="border-slate-800 my-2">`;
    if (b.type === "image_note") return `<div class="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-400 italic">🖼️ ${esc(b.text)}</div>`;
    return `<p class="text-xs text-slate-200 leading-relaxed whitespace-pre-line">${esc(b.text)}</p>`;
  }).join("");
}

function updateDesignViewerSlot(file) {
  const slot = document.getElementById("designViewerSlot");
  if (!slot || STATE.tab !== "design") return;
  const files = STATE.data && STATE.data.designFiles || [];
  const filteredFiles = STATE.designGroup === "ALL" ? files : files.filter(f => f.group === STATE.designGroup);
  const active = filteredFiles.find(f => f.id === STATE.selectedDesignId) || filteredFiles[0] || null;
  if (!active || active.id !== file.id) return;
  slot.innerHTML = renderDesignViewerInner(active);
}

async function loadDesignPreview(file, force = false) {
  if (!file || !file.id) return;
  if (!force && STATE.designPreviews[file.id]) return;

  if (STATE.mode === "demo") {
    const demo = DEMO_DESIGN_PREVIEWS[file.id];
    STATE.designPreviews[file.id] = demo
      ? { status: "ready", data: demo }
      : { status: "error", error: "No sample preview available for this file." };
    updateDesignViewerSlot(file);
    return;
  }

  const url = localStorage.getItem(STORAGE_URL);
  const token = localStorage.getItem(STORAGE_TOKEN);
  if (!url || !token) return;

  STATE.designPreviews[file.id] = { status: "loading" };
  updateDesignViewerSlot(file);

  try {
    const reqUrl = `${url}?token=${encodeURIComponent(token)}&action=file_preview&fileId=${encodeURIComponent(file.id)}`;
    const res = await fetch(reqUrl);
    const json = await res.json();
    if (!json || json.error || json.ok === false || !json.kind) {
      throw new Error((json && (json.message || json.error)) || "Preview endpoint unavailable — redeploy Code.gs.");
    }
    STATE.designPreviews[file.id] = { status: "ready", data: json };
  } catch (err) {
    STATE.designPreviews[file.id] = { status: "error", error: err.message || "Could not load preview." };
  }
  updateDesignViewerSlot(file);
}

function retryDesignPreview(fileId) {
  const files = (STATE.data && STATE.data.designFiles) || [];
  const file = files.find(f => f.id === fileId);
  if (!file) return;
  delete STATE.designPreviews[fileId];
  loadDesignPreview(file, true);
}

function forceDesignIframe(fileId) {
  STATE.designForceIframe[fileId] = true;
  render();
}

function renderDesignViewerInner(currentFile) {
  const wantsNative = isNativePreviewMime(currentFile.mime) && !STATE.designForceIframe[currentFile.id];

  if (wantsNative && !bridgeSupportsNativePreview()) {
    return `
      <div class="p-5 sm:p-6 bg-slate-950/90 text-center space-y-3">
        <div class="text-2xl">🔒</div>
        <div class="space-y-1">
          <div class="text-sm font-semibold text-slate-100">${esc(currentFile.name)}</div>
          <p class="text-xs text-slate-400 max-w-md mx-auto">Private Google Docs &amp; images are blocked inside cross-site iframes on mobile browsers. Redeploy the updated <code>apps_script/Code.gs</code> to view them natively here, or open directly in Google Drive.</p>
        </div>
        <div class="flex flex-wrap justify-center gap-2 pt-1">
          <a href="${esc(currentFile.viewUrl)}" target="_blank" rel="noopener" class="min-h-[38px] inline-flex items-center px-3.5 py-2 rounded-lg text-xs font-semibold bg-sky-600 hover:bg-sky-500 text-white">Open in Google Drive ↗</a>
          ${currentFile.previewUrl ? `<button type="button" onclick="forceDesignIframe('${esc(currentFile.id)}')" class="min-h-[38px] inline-flex items-center px-3 py-2 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300">Try Embedded Frame</button>` : ""}
        </div>
      </div>
    `;
  }

  if (wantsNative) {
    const entry = STATE.designPreviews[currentFile.id];
    if (!entry) {
      queueMicrotask(() => loadDesignPreview(currentFile));
    }
    if (!entry || entry.status === "loading") {
      return `
        <div class="rc-doc-preview p-5 space-y-3 animate-pulse">
          <div class="flex items-center justify-between gap-2">
            <div class="h-4 w-48 bg-slate-800 rounded"></div>
            <div class="h-4 w-28 bg-slate-800 rounded-full"></div>
          </div>
          <div class="h-3 w-full bg-slate-800/80 rounded"></div>
          <div class="h-3 w-5/6 bg-slate-800/80 rounded"></div>
          <div class="h-3 w-4/6 bg-slate-800/80 rounded"></div>
          <div class="pt-2 text-[11px] text-slate-400">Loading private preview via Apps Script bridge...</div>
        </div>
      `;
    }
    if (entry.status === "error") {
      return `
        <div class="p-5 sm:p-6 bg-slate-950/90 text-center space-y-3">
          <div class="text-xl">⚠️</div>
          <div class="space-y-1">
            <div class="text-sm font-semibold text-slate-100">Private preview couldn't load</div>
            <p class="text-xs text-slate-400 max-w-md mx-auto">${esc(entry.error)}</p>
          </div>
          <div class="flex flex-wrap justify-center gap-2 pt-1">
            <a href="${esc(currentFile.viewUrl)}" target="_blank" rel="noopener" class="min-h-[38px] inline-flex items-center px-3.5 py-2 rounded-lg text-xs font-semibold bg-sky-600 hover:bg-sky-500 text-white">Open Fullscreen ↗</a>
            <button type="button" onclick="retryDesignPreview('${esc(currentFile.id)}')" class="min-h-[38px] inline-flex items-center px-3 py-2 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200">Retry</button>
          </div>
        </div>
      `;
    }

    const p = entry.data;
    if (p.kind === "doc") {
      return `
        <div class="flex items-center justify-between gap-2 px-3.5 py-2 bg-slate-900/90 border-b border-slate-800 text-[11px]">
          <span class="font-semibold text-slate-200 truncate">${esc(p.name || currentFile.name)}</span>
          <span class="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-semibold">🔒 Private Preview</span>
        </div>
        <div class="rc-doc-preview p-4 sm:p-5 space-y-2.5">
          ${p.blocks && p.blocks.length ? renderDocBlocks(p.blocks) : `<p class="text-xs text-slate-400">This document has no text content yet.</p>`}
          ${p.truncated ? `<div class="pt-2 text-[11px] text-amber-300">Preview trimmed for mobile speed — tap <strong>Open Fullscreen ↗</strong> to read the full document.</div>` : ""}
        </div>
      `;
    }

    if (p.kind === "image" && p.dataUrl) {
      return `
        <div class="flex items-center justify-between gap-2 px-3.5 py-2 bg-slate-900/90 border-b border-slate-800 text-[11px]">
          <span class="font-semibold text-slate-200 truncate">${esc(p.name || currentFile.name)}</span>
          <span class="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-semibold">🔒 Private Preview</span>
        </div>
        <div class="p-2 bg-slate-950">
          <img src="${esc(p.dataUrl)}" alt="${esc(p.name || currentFile.name)}" class="rc-image-preview rounded-lg" />
        </div>
      `;
    }

    if (p.kind === "text") {
      return `
        <div class="flex items-center justify-between gap-2 px-3.5 py-2 bg-slate-900/90 border-b border-slate-800 text-[11px]">
          <span class="font-semibold text-slate-200 truncate">${esc(p.name || currentFile.name)}</span>
          <span class="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-semibold">🔒 Private Preview</span>
        </div>
        <pre class="rc-doc-preview p-4 text-xs text-slate-200 whitespace-pre-wrap font-mono leading-relaxed">${esc(p.text || "")}</pre>
      `;
    }

    if (p.kind === "too_large") {
      return `
        <div class="p-6 bg-slate-950/90 text-center space-y-3">
          <div class="text-2xl">🖼️</div>
          <div class="text-sm font-semibold text-slate-100">${esc(p.name || currentFile.name)}</div>
          <p class="text-xs text-slate-400 max-w-md mx-auto">${esc(p.message || "File is too large for inline preview.")}</p>
          <a href="${esc(currentFile.viewUrl)}" target="_blank" rel="noopener" class="min-h-[38px] inline-flex items-center px-3.5 py-2 rounded-lg text-xs font-semibold bg-sky-600 hover:bg-sky-500 text-white">Open Fullscreen ↗</a>
        </div>
      `;
    }
  }

  return `
    <div class="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 bg-slate-900/90 border-b border-slate-800 text-[11px] text-slate-400">
      <span>Drive embedded viewer • Blocked by browser cookie protection?</span>
      <a href="${esc(currentFile.viewUrl)}" target="_blank" rel="noopener" class="text-sky-300 font-semibold hover:underline">Open Fullscreen ↗</a>
    </div>
    <iframe src="${esc(currentFile.previewUrl)}" class="rc-preview-frame" allow="autoplay" title="${esc(currentFile.name)}"></iframe>
  `;
}

function renderDesign() {
  const files = STATE.data.designFiles || [];
  const groups = ["ALL", "Floor Plan & Drawings", "3D Renders", "Site Photos", "Brief & General"];
  const filteredFiles = STATE.designGroup === "ALL" ? files : files.filter(f => f.group === STATE.designGroup);
  const currentFile = filteredFiles.find(f => f.id === STATE.selectedDesignId) || filteredFiles[0] || null;

  // Group decisions by real rooms; route unmatched cross-room open items to General / Cross-Room
  const decisions = (STATE.data.decisions || []).filter(d => !isComparisonRow(d));
  const openItems = (STATE.data.openItems || []).filter(it => !isDone(it));
  const roomsMap = {};
  decisions.forEach(d => {
    const r = d["Room / Zone"] || "Whole House";
    if (!roomsMap[r]) roomsMap[r] = { specs: [], open: [] };
    roomsMap[r].specs.push(d);
  });
  const baseRooms = Object.keys(roomsMap);
  openItems.forEach(it => {
    const topic = String(it["Topic / Room"] || "General");
    const matchedRoom = baseRooms.find(r => r.toLowerCase().includes(topic.toLowerCase()) || topic.toLowerCase().includes(r.toLowerCase()));
    const key = matchedRoom || "General / Cross-Room";
    if (!roomsMap[key]) roomsMap[key] = { specs: [], open: [] };
    roomsMap[key].open.push(it);
  });
  const roomNames = Object.keys(roomsMap);
  const visibleRooms = STATE.roomFilter === "ALL" ? roomNames : roomNames.filter(r => r === STATE.roomFilter);

  return `
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      <!-- Left 60%: Drive-Synced Design Viewer -->
      <div class="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-sm font-bold text-slate-100">Design &amp; 3D Studio</h2>
          ${currentFile ? `<a href="${esc(currentFile.viewUrl)}" target="_blank" rel="noopener" class="min-h-[34px] inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sky-300">Open Fullscreen ↗</a>` : ""}
        </div>

        <div class="flex flex-wrap gap-1.5">
          ${groups.map(g => `<button type="button" onclick="STATE.designGroup='${esc(g)}';STATE.selectedDesignId=null;render()" class="min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${STATE.designGroup === g ? "bg-sky-700 text-white" : "bg-slate-950 border border-slate-800 text-slate-300 hover:text-white"}">${g === "ALL" ? `All (${files.length})` : esc(g)}</button>`).join("")}
        </div>

        ${currentFile ? `
          <div id="designViewerSlot" class="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
            ${renderDesignViewerInner(currentFile)}
          </div>
          <div class="flex flex-wrap gap-2 pt-1">
            ${filteredFiles.map(f => {
              const sel = f.id === currentFile.id;
              return `<button type="button" onclick="STATE.selectedDesignId='${esc(f.id)}';render()" class="px-3 py-2 rounded-lg text-left text-xs border transition max-w-full ${sel ? "bg-sky-500/15 border-sky-500 text-white" : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700"}">
                <div class="font-semibold truncate max-w-[200px]">${esc(f.name)}</div>
                <div class="text-[10px] text-slate-400">${esc(f.group)} • ${esc(f.modified)}</div>
              </button>`;
            }).join("")}
          </div>
        ` : `
          <div class="p-8 rounded-xl bg-slate-950/70 border border-dashed border-slate-800 text-center space-y-2">
            <div class="text-2xl">📐</div>
            <div class="text-sm font-semibold text-slate-200">${STATE.mode === "demo" ? "Live Drive Preview Appears Here Once Paired" : "No files in this folder yet"}</div>
            <p class="text-xs text-slate-400 max-w-md mx-auto">Drop Floor Plans, your ID's 3D Renderings, or Site Photos into <code>01_Design_&_Drawings/</code> in Google Drive and they will appear here automatically.</p>
          </div>
        `}
      </div>

      <!-- Right 40%: Room-by-Room Decision & Discussion Cards -->
      <div class="lg:col-span-5 space-y-3">
        <div class="bg-slate-900 border border-slate-800 rounded-xl p-3.5 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-sm font-bold text-slate-100">Room-by-Room Decisions</h2>
            <select aria-label="Filter by room or zone" onchange="STATE.roomFilter=this.value;render()" class="min-h-[36px] bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-slate-200">
              <option value="ALL">All Zones (${roomNames.length})</option>
              ${roomNames.map(r => `<option value="${esc(r)}" ${STATE.roomFilter === r ? "selected" : ""}>${esc(r)}</option>`).join("")}
            </select>
          </div>
          <p class="text-[11px] text-slate-400">Review specs side-by-side with your floor plan &amp; 3D renders, and log discussion notes straight to Open Items.</p>
        </div>

        <div class="space-y-3">
          ${visibleRooms.map(room => {
            const group = roomsMap[room];
            return `<article class="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <h3 class="text-sm font-bold text-slate-100">${esc(room)}</h3>
                ${group.open.length ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/15 border border-amber-500/35 text-amber-300 whitespace-nowrap">${group.open.length} to discuss</span>` : `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 whitespace-nowrap">Aligned</span>`}
              </div>
              ${group.specs.length ? `
                <div class="space-y-1.5">
                  ${group.specs.map(s => `
                    <div class="text-xs flex items-start justify-between gap-2 py-1 border-b border-slate-800/70 last:border-0">
                      <div class="min-w-0">
                        <span class="font-semibold text-slate-200">${esc(s.Item)}:</span>
                        <span class="text-slate-300">${esc(s["Selected Model / SKU"])}</span>
                        ${s["Dimensions / Cutout / Power Req"] ? `<div class="text-[11px] text-slate-400">${esc(s["Dimensions / Cutout / Power Req"])}</div>` : ""}
                      </div>
                      ${statusPill(s.Status)}
                    </div>
                  `).join("")}
                </div>
              ` : ""}
              ${group.open.length ? `
                <div class="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/25 space-y-1.5">
                  <div class="text-[10px] font-bold uppercase tracking-wider text-amber-300">Open Discussion</div>
                  ${group.open.map(o => `<div class="text-xs text-slate-200 flex items-start justify-between gap-2">
                    <span>• ${esc(o["Item / Question"])}</span>
                    ${ownerBadge(o.Owner)}
                  </div>`).join("")}
                </div>
              ` : ""}
              <button type="button" onclick="openAddModal('Us', '${esc(room === "General / Cross-Room" ? "" : room)}')" class="w-full min-h-[38px] py-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-sky-300 transition">+ Add Discussion Note for ${esc(room)}</button>
            </article>`;
          }).join("")}
        </div>
      </div>
    </section>
  `;
}

/* ---------- Tab 4: Research & Specs ---------- */

function parseCellTone(rawVal) {
  const s = String(rawVal || "").trim();
  const m = s.match(/^\[(\+|!|-)\]\s*(.*)$/);
  if (m) {
    const tag = m[1];
    const text = m[2];
    if (tag === "+") return { cls: "text-emerald-200 bg-emerald-500/[0.07]", icon: "✓", iconCls: "text-emerald-400", text };
    if (tag === "!") return { cls: "text-amber-200 bg-amber-500/[0.07]", icon: "!", iconCls: "text-amber-400", text };
    if (tag === "-") return { cls: "text-rose-200 bg-rose-500/[0.07]", icon: "✕", iconCls: "text-rose-400", text };
  }
  return { cls: "text-slate-200", icon: "", iconCls: "", text: s || "—" };
}

function setComparePair(groupTitle, i, j) {
  STATE.comparePair[groupTitle] = [i, j];
  const compEl = document.getElementById("comparisonSlot");
  if (compEl) compEl.innerHTML = renderComparisonMatrices();
  const archEl = document.getElementById("archivedComparisonSlot");
  if (archEl) {
    const wasOpen = Array.from(archEl.querySelectorAll("details")).map(d => d.open);
    archEl.innerHTML = renderArchivedComparisons();
    Array.from(archEl.querySelectorAll("details")).forEach((d, idx) => {
      if (wasOpen[idx]) d.open = true;
    });
  }
}

function shortCompareLabel(itemStr) {
  return String(itemStr || "").replace(/\s*—\s*/g, " · ");
}

function renderComparisonGroupCard(g) {
  const parsedMaps = g.options.map(o => new Map(parseComparisonNotes(o.Notes)));
  const criteriaOrder = [];
  parsedMaps.forEach(m => {
    m.forEach((_, k) => {
      if (!criteriaOrder.includes(k)) criteriaOrder.push(k);
    });
  });
  const docLink = (g.options.find(o => o["Doc / Manual Link"]) || {})["Doc / Manual Link"] || "";

  const maxIdx = g.options.length - 1;
  const savedPair = STATE.comparePair[g.title];
  const [idxA, idxB] = (savedPair && savedPair[0] <= maxIdx && savedPair[1] <= maxIdx && savedPair[0] !== savedPair[1])
    ? savedPair
    : [0, Math.min(1, maxIdx)];
  const mobilePairs = [];
  for (let i = 0; i < g.options.length; i++) {
    for (let j = i + 1; j < g.options.length; j++) {
      mobilePairs.push([i, j]);
    }
  }
  const mobileIndices = g.options.length === 1 ? [0] : [idxA, idxB];

  return `
    <div class="space-y-3 max-w-full min-w-0">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[10px] text-slate-400">
          <span><strong class="text-emerald-400">✓</strong> Advantage</span>
          <span><strong class="text-amber-400">!</strong> Verify</span>
          <span><strong class="text-rose-400">✕</strong> Trade-off</span>
        </div>
        ${docLink ? `<a href="${esc(docLink)}" target="_blank" rel="noopener" class="min-h-[34px] inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sky-300 whitespace-nowrap">📐 Full Research Doc ↗</a>` : ""}
      </div>

      <!-- Desktop: Full Multi-Column Comparison Table -->
      <div class="hidden md:block max-w-full overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/80">
        <table class="w-full min-w-[680px] text-left border-collapse text-xs">
          <thead>
            <tr class="border-b border-slate-800">
              <th scope="col" class="sticky left-0 z-10 bg-slate-950 px-3 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 w-44 align-bottom border-r border-slate-800">Criteria</th>
              ${g.options.map(o => {
                const isPref = /preferred|selected/i.test(String(o.Status || ""));
                return `
                  <th scope="col" class="px-3 py-3 align-top border-r border-slate-800/70 last:border-r-0 ${isPref ? "bg-emerald-500/10" : "bg-slate-900/60"}">
                    <div class="flex items-start justify-between gap-1.5 flex-wrap">
                      <span class="text-sm font-bold ${isPref ? "text-emerald-200" : "text-slate-100"}">${esc(o.Item)}</span>
                      ${statusPill(o.Status || "Option")}
                    </div>
                    <div class="text-[11px] font-normal text-slate-400 mt-1">${esc(o["Selected Model / SKU"] || "")}</div>
                    ${Number(o["Price (S$)"]) > 0 ? `<div class="mt-1.5 text-sm font-bold tabular-nums ${isPref ? "text-emerald-300" : "text-sky-300"}">${fmtSGD(o["Price (S$)"])} <span class="text-[10px] font-medium text-slate-400">nett est.</span></div>` : ""}
                  </th>
                `;
              }).join("")}
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-800/80">
            ${criteriaOrder.length ? criteriaOrder.map(crit => `
              <tr class="hover:bg-slate-900/40">
                <th scope="row" class="sticky left-0 z-10 bg-slate-950 px-3 py-2.5 text-[11px] font-semibold text-slate-300 align-top border-r border-slate-800">${esc(crit)}</th>
                ${parsedMaps.map((m, idx) => {
                  const isPref = /preferred|selected/i.test(String(g.options[idx].Status || ""));
                  const cell = parseCellTone(m.get(crit));
                  const baseBg = cell.cls.includes("bg-") ? "" : (isPref ? "bg-emerald-500/[0.03]" : "");
                  return `<td class="px-3 py-2.5 align-top leading-relaxed border-r border-slate-800/60 last:border-r-0 ${cell.cls} ${baseBg}">${cell.icon ? `<span class="font-bold mr-1 ${cell.iconCls}" aria-hidden="true">${cell.icon}</span>` : ""}${esc(cell.text)}</td>`;
                }).join("")}
              </tr>
            `).join("") : `
              <tr>
                <th scope="row" class="sticky left-0 z-10 bg-slate-950 px-3 py-2.5 text-[11px] font-semibold text-slate-300 align-top border-r border-slate-800">Specs / Notes</th>
                ${g.options.map(o => `<td class="px-3 py-2.5 text-slate-200 align-top">${esc(o["Dimensions / Cutout / Power Req"] || o.Notes || "—")}</td>`).join("")}
              </tr>
            `}
          </tbody>
        </table>
      </div>

      <!-- Mobile: 2-Option VS Picker + Full-Width Criterion Rows (Zero Horizontal Scroll) -->
      <div class="md:hidden space-y-2.5 max-w-full min-w-0">
        ${mobilePairs.length > 1 ? `
          <div class="flex flex-wrap gap-1.5">
            ${mobilePairs.map(([i, j]) => {
              const active = i === idxA && j === idxB;
              return `<button type="button" onclick="setComparePair('${esc(g.title)}', ${i}, ${j})" class="min-h-[34px] px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition border max-w-full text-left leading-snug ${active ? "bg-sky-700 border-sky-500 text-white" : "bg-slate-950 border-slate-800 text-slate-300 hover:text-white"}">${esc(shortCompareLabel(g.options[i].Item))} <span class="opacity-70">vs</span> ${esc(shortCompareLabel(g.options[j].Item))}</button>`;
            }).join("")}
          </div>
        ` : ""}

        <div class="grid ${mobileIndices.length === 1 ? "grid-cols-1" : "grid-cols-2"} gap-2">
          ${mobileIndices.map(idx => {
            const o = g.options[idx];
            const isPref = /preferred|selected/i.test(String(o.Status || ""));
            return `
              <div class="p-2.5 rounded-xl border min-w-0 space-y-1 ${isPref ? "bg-emerald-500/10 border-emerald-500/35" : "bg-slate-950 border-slate-800"}">
                <div class="flex items-center justify-between gap-1 flex-wrap">
                  ${statusPill(o.Status || "Option")}
                </div>
                <div class="text-xs font-bold leading-snug ${isPref ? "text-emerald-200" : "text-slate-100"}">${esc(o.Item)}</div>
                ${Number(o["Price (S$)"]) > 0 ? `<div class="text-sm font-bold tabular-nums ${isPref ? "text-emerald-300" : "text-sky-300"}">${fmtSGD(o["Price (S$)"])} <span class="text-[10px] font-normal text-slate-400">nett</span></div>` : ""}
                <div class="text-[10px] text-slate-400 leading-snug">${esc(o["Selected Model / SKU"] || "")}</div>
              </div>
            `;
          }).join("")}
        </div>

        <div class="space-y-2">
          ${criteriaOrder.map(crit => `
            <div class="rounded-xl border border-slate-800 bg-slate-950/80 overflow-hidden">
              <div class="px-3 py-1.5 bg-slate-900/90 border-b border-slate-800 text-[10px] font-bold uppercase tracking-wider text-slate-300">${esc(crit)}</div>
              <div class="grid ${mobileIndices.length === 1 ? "grid-cols-1" : "grid-cols-2 divide-x divide-slate-800"}">
                ${mobileIndices.map(idx => {
                  const cell = parseCellTone(parsedMaps[idx].get(crit));
                  return `<div class="p-2.5 text-[11px] leading-relaxed min-w-0 break-words ${cell.cls}">${cell.icon ? `<span class="font-bold mr-1 ${cell.iconCls}" aria-hidden="true">${cell.icon}</span>` : ""}${esc(cell.text)}</div>`;
                }).join("")}
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

function renderComparisonMatrices() {
  if (STATE.researchType !== "buy_plan" && STATE.researchType !== "all") return "";
  const q = STATE.researchQuery.trim().toLowerCase();
  const groups = getComparisonGroups("active").filter(g => {
    if (!q) return true;
    const hay = `${g.title} ${g.options.map(o => `${o.Item} ${o.Vendor} ${o["Selected Model / SKU"]} ${o["Dimensions / Cutout / Power Req"]} ${o["Warranty / Delivery"]} ${o.Notes}`).join(" ")}`.toLowerCase();
    return hay.includes(q);
  });
  if (!groups.length) return "";

  return groups.map(g => `
    <section class="bg-slate-900 border border-sky-500/30 rounded-xl p-3.5 sm:p-4 space-y-3 max-w-full min-w-0">
      <div class="flex items-center gap-2 flex-wrap">
        <span aria-hidden="true">⚖️</span>
        <h2 class="text-sm font-bold text-slate-100">${esc(g.title)} — Active Comparison</h2>
        <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-sky-500/15 border border-sky-500/35 text-sky-300 whitespace-nowrap">${g.options.length} options</span>
      </div>
      ${renderComparisonGroupCard(g)}
    </section>
  `).join("");
}

function renderArchivedComparisons() {
  if (STATE.researchType === "to_buy" || STATE.researchType === "bought") return "";
  const q = STATE.researchQuery.trim().toLowerCase();
  const groups = getComparisonGroups("archived").filter(g => {
    if (!q) return true;
    const hay = `${g.title} ${g.options.map(o => `${o.Item} ${o.Vendor} ${o["Selected Model / SKU"]} ${o.Notes}`).join(" ")}`.toLowerCase();
    return hay.includes(q);
  });
  if (!groups.length) return "";

  return groups.map(g => {
    const picked = g.options.find(o => /^(selected|decided|ordered)$/i.test(String(o.Status || "").trim()));
    const pickedText = picked
      ? `Picked: <strong class="text-emerald-300">${esc(picked.Item)}${Number(picked["Price (S$)"]) > 0 ? ` (${fmtSGD(picked["Price (S$)"])})` : ""}</strong>`
      : `${g.options.length} archived options`;
    return `
      <details class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <summary class="cursor-pointer list-none px-3.5 py-2.5 flex items-center justify-between gap-2 hover:bg-slate-800/50 transition text-xs">
          <div class="min-w-0 truncate">
            <span class="font-bold text-slate-200">📦 Archived Comparison</span>
            <span class="text-slate-400"> · ${esc(g.title)} — ${pickedText}</span>
          </div>
          <span class="rc-chev text-sky-400 font-semibold shrink-0 transition-transform duration-150">▾</span>
        </summary>
        <div class="p-3.5 border-t border-slate-800">
          ${renderComparisonGroupCard(g)}
        </div>
      </details>
    `;
  }).join("");
}

function renderCompactDecisionRow(d) {
  const price = Number(d["Price (S$)"] || 0);
  const priceLabel = price === 0 ? "TBD" : fmtSGD(price);
  const modelVendor = [d["Selected Model / SKU"], d.Vendor].filter(Boolean).join(" · ");
  const siteReq = String(d["Dimensions / Cutout / Power Req"] || "").trim();
  const delivery = String(d["Warranty / Delivery"] || "").trim();
  const notes = String(d.Notes || "").trim();
  const docLink = String(d["Doc / Manual Link"] || "").trim();

  return `
    <details ${STATE.researchExpandAll ? "open" : ""} class="group border-b border-slate-800/80 last:border-b-0">
      <summary class="cursor-pointer list-none px-3.5 py-2.5 flex items-center justify-between gap-2.5 hover:bg-slate-800/40 transition">
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-1.5 min-w-0">
            <span class="text-xs sm:text-sm font-semibold text-slate-100 truncate">${esc(d.Item)}</span>
            ${d["Room / Zone"] ? `<span class="hidden sm:inline text-[11px] text-slate-400 truncate">• ${esc(d["Room / Zone"])}</span>` : ""}
          </div>
          ${modelVendor ? `<div class="text-[11px] text-slate-400 truncate">${esc(modelVendor)}</div>` : ""}
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <span class="text-xs sm:text-sm font-bold tabular-nums ${price < 0 ? "text-emerald-400" : price === 0 ? "text-slate-500 font-medium" : "text-slate-100"}">${priceLabel}</span>
          ${statusPill(d.Status)}
          <span class="rc-chev text-xs text-slate-500 transition-transform duration-150">▾</span>
        </div>
      </summary>
      <div class="px-3.5 pb-3 pt-2 bg-slate-950/75 border-t border-slate-800/70 space-y-1.5 text-xs">
        ${siteReq ? `<div><strong class="text-amber-300">Site / Fitment:</strong> <span class="text-slate-200">${esc(siteReq)}</span></div>` : ""}
        <div class="flex flex-wrap items-center justify-between gap-2">
          ${delivery ? `<span class="text-sky-300/90"><strong>🚚 Timing:</strong> ${esc(delivery)}</span>` : `<span class="text-slate-400">${esc(d["Contract Cap / Budget"] || "")}</span>`}
          ${docLink ? `<a href="${esc(docLink)}" target="_blank" rel="noopener" class="min-h-[30px] inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sky-300 whitespace-nowrap">📐 Spec / Link ↗</a>` : ""}
        </div>
        ${notes ? `<div class="text-[11px] text-slate-400 leading-relaxed">${esc(notes)}</div>` : ""}
      </div>
    </details>
  `;
}

function renderToBuyGroupedBox(list) {
  if (!list.length) {
    return `<div class="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-400 text-center">No planned buys match your filter.</div>`;
  }
  const sorted = list.slice().sort((a, b) => buyStageRank(a["Buy By"]) - buyStageRank(b["Buy By"]) || Number(b["Price (S$)"] || 0) - Number(a["Price (S$)"] || 0));
  const groups = new Map();
  sorted.forEach(d => {
    const stage = String(d["Buy By"] || "").trim() || "TBD";
    if (!groups.has(stage)) groups.set(stage, []);
    groups.get(stage).push(d);
  });

  return Array.from(groups.entries()).map(([stage, rows]) => {
    const isUrgent = buyStageRank(stage) <= 3;
    const subtotal = rows.reduce((s, r) => s + Math.max(0, Number(r["Price (S$)"] || 0)), 0);
    return `
      <section class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div class="px-3.5 py-2 border-b border-slate-800 flex items-center justify-between gap-2 ${isUrgent ? "bg-amber-500/10" : "bg-sky-500/10"}">
          <div class="flex items-center gap-1.5 text-xs font-bold ${isUrgent ? "text-amber-300" : "text-sky-300"}">
            <span>⏰ Buy ${esc(stage)}</span>
            <span class="font-medium opacity-80">(${rows.length})</span>
          </div>
          ${subtotal > 0 ? `<span class="text-xs font-bold tabular-nums text-slate-100">${fmtSGD(subtotal)}</span>` : ""}
        </div>
        <div>${rows.map(renderCompactDecisionRow).join("")}</div>
      </section>
    `;
  }).join("");
}

function renderDecisionGroupBox(title, list, accentCls, showSubtotal = false) {
  const subtotal = showSubtotal ? list.reduce((s, r) => s + Math.max(0, Number(r["Price (S$)"] || 0)), 0) : 0;
  return `
    <section class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
      <div class="px-3.5 py-2 border-b border-slate-800 flex items-center justify-between gap-2">
        <span class="text-xs font-bold ${accentCls}">${title} (${list.length})</span>
        ${subtotal > 0 ? `<span class="text-xs font-bold tabular-nums text-slate-100">${fmtSGD(subtotal)}</span>` : ""}
      </div>
      ${list.length
        ? `<div>${list.map(renderCompactDecisionRow).join("")}</div>`
        : `<div class="p-4 text-xs text-slate-400 text-center">No matching items.</div>`}
    </section>
  `;
}

/* ---------- Tab 4: ID Contract, Variation Orders & Finishes ---------- */

function voKindPill(kind) {
  const k = String(kind || "VO Add-on");
  if (/credit/i.test(k)) return `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap bg-emerald-500/15 text-emerald-300 border-emerald-500/35">VO Credit</span>`;
  if (/update/i.test(k)) return `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap bg-sky-500/15 text-sky-300 border-sky-500/35">ID Update</span>`;
  return `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap bg-amber-500/15 text-amber-300 border-amber-500/35">VO Add-on</span>`;
}

function renderIdSelectionRow(d) {
  const cap = String(d["Contract Cap / Budget"] || "").trim();
  const model = String(d["Selected Model / SKU"] || "").trim();
  const siteReq = String(d["Dimensions / Cutout / Power Req"] || "").trim();
  const timing = String(d["Warranty / Delivery"] || "").trim();
  const notes = String(d.Notes || "").trim();
  const docLink = String(d["Doc / Manual Link"] || "").trim();

  return `
    <details class="group border-b border-slate-800/80 last:border-b-0">
      <summary class="cursor-pointer list-none px-3.5 py-2.5 flex items-center justify-between gap-2.5 hover:bg-slate-800/40 transition">
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-1.5 min-w-0 flex-wrap">
            <span class="text-xs sm:text-sm font-semibold text-slate-100 truncate">${esc(d.Item)}</span>
            ${d["Room / Zone"] ? `<span class="text-[11px] text-slate-400 truncate">• ${esc(d["Room / Zone"])}</span>` : ""}
          </div>
          ${model ? `<div class="text-[11px] text-slate-400 truncate">${esc(model)}</div>` : ""}
        </div>
        <div class="flex items-center gap-2 shrink-0">
          ${cap ? `<span class="hidden sm:inline text-[11px] font-semibold text-slate-300 whitespace-nowrap">${esc(cap)}</span>` : ""}
          ${statusPill(d.Status || "Pending")}
          <span class="rc-chev text-xs text-slate-500 transition-transform duration-150">▾</span>
        </div>
      </summary>
      <div class="px-3.5 pb-3 pt-2 bg-slate-950/75 border-t border-slate-800/70 space-y-1.5 text-xs">
        ${cap ? `<div><strong class="text-sky-300">Contract Cap / Scope:</strong> <span class="text-slate-200">${esc(cap)}</span></div>` : ""}
        ${siteReq ? `<div><strong class="text-amber-300">Site / Finish Notes:</strong> <span class="text-slate-200">${esc(siteReq)}</span></div>` : ""}
        <div class="flex flex-wrap items-center justify-between gap-2">
          ${timing ? `<span class="text-slate-300"><strong>Timing:</strong> ${esc(timing)}</span>` : `<span></span>`}
          ${docLink ? `<a href="${esc(docLink)}" target="_blank" rel="noopener" class="min-h-[30px] inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sky-300 whitespace-nowrap">📐 Spec / Link ↗</a>` : ""}
        </div>
        ${notes ? `<div class="text-[11px] text-slate-400 leading-relaxed">${esc(notes)}</div>` : ""}
      </div>
    </details>
  `;
}

function renderIdVos() {
  const sum = getVoSummary();
  const idLabel = getIdShortName();
  const allRows = sum.allRows.slice().sort((a, b) => String(b.Date || "").localeCompare(String(a.Date || "")));

  const filterPills = [
    { id: "ALL",      label: `All (${allRows.length})` },
    { id: "VOS",      label: `VOs (${sum.voRows.length})` },
    { id: "PENDING",  label: `Pending (${sum.pendingCount})` },
    { id: "APPROVED", label: "Approved" },
    { id: "UPDATES",  label: "ID Updates" }
  ];

  const filteredVo = allRows.filter(r => {
    if (STATE.voFilter === "VOS") return isVoFinancialKind(r.Kind);
    if (STATE.voFilter === "PENDING") return isVoFinancialKind(r.Kind) && !isApprovedVO(r) && !/^dropped$/i.test(String(r.Status || "").trim());
    if (STATE.voFilter === "APPROVED") return isVoFinancialKind(r.Kind) && isApprovedVO(r);
    if (STATE.voFilter === "UPDATES") return !isVoFinancialKind(r.Kind);
    return true;
  });

  // Pull contract / electrical pricing links from Config & Links vault rows
  const contractLinks = (STATE.data.config || []).filter(r =>
    String(r.Category || "").toLowerCase() === "vault" &&
    r["URL / Notes"] &&
    /contract|electric|quote|vo/i.test(`${r.Key} ${r.Value}`)
  );

  // ID-contract selections & finishes (deciding along the way)
  const idSpecs = (STATE.data.decisions || []).filter(d => !isComparisonRow(d) && classifyDecision(d) === "id_spec");
  const toDecide = idSpecs.filter(d => !isIdSelectionDecided(d));
  const decided = idSpecs.filter(d => isIdSelectionDecided(d));

  return `
    <!-- Contract Math Strip -->
    <section class="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-3.5 sm:p-4 space-y-1">
        <div class="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Signed Contract</div>
        <div class="text-lg sm:text-2xl font-bold text-slate-100 tabular-nums">${fmtSGD(sum.signedContract)}</div>
        <div class="text-[11px] text-slate-400 truncate">${esc(getConfig("ID Firm", "ID Contract"))}</div>
      </div>
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-3.5 sm:p-4 space-y-1">
        <div class="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Approved VOs</div>
        <div class="text-lg sm:text-2xl font-bold tabular-nums ${sum.approvedNet < 0 ? "text-emerald-400" : sum.approvedNet > 0 ? "text-amber-300" : "text-slate-300"}">${sum.approvedNet > 0 ? "+" : ""}${fmtSGD(sum.approvedNet)}</div>
        <div class="text-[11px] text-slate-400">Written &amp; confirmed</div>
      </div>
      <div class="bg-slate-900 border border-amber-500/30 rounded-xl p-3.5 sm:p-4 space-y-1">
        <div class="text-[11px] font-medium text-amber-300/90 uppercase tracking-wider">Pending VO Exposure</div>
        <div class="text-lg sm:text-2xl font-bold tabular-nums text-amber-300">${sum.pendingQuotedNet > 0 ? "+" : ""}${fmtSGD(sum.pendingQuotedNet)}</div>
        <div class="text-[11px] text-slate-400">${sum.pendingTbdCount > 0 ? `+ ${sum.pendingTbdCount} item${sum.pendingTbdCount > 1 ? "s" : ""} awaiting quote` : "Excludes unapproved from Due"}</div>
      </div>
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-3.5 sm:p-4 space-y-1">
        <div class="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Projected ID Total</div>
        <div class="text-lg sm:text-2xl font-bold text-sky-300 tabular-nums">${fmtSGD(sum.projectedIdTotal)}</div>
        <div class="text-[11px] text-slate-400">Signed + Approved + Quoted</div>
      </div>
    </section>

    ${contractLinks.length ? `
      <section class="flex flex-wrap items-center gap-2">
        ${contractLinks.map(l => `
          <a href="${esc(l["URL / Notes"])}" target="_blank" rel="noopener" class="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sky-300 transition">📄 ${esc(l.Key)} ↗</a>
        `).join("")}
      </section>
    ` : ""}

    ${sum.derived ? `
      <section class="bg-amber-500/10 border border-amber-500/30 rounded-xl px-3.5 py-2.5 text-xs text-amber-100">
        Showing synthesized VO items from existing tabs. Redeploy <code>apps_script/Code.gs</code> to enable live sync with the <strong>VO &amp; Updates</strong> tab.
      </section>
    ` : ""}

    <!-- Variation Orders & ID Updates Register -->
    <section class="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="text-sm font-bold text-slate-100">Variation Orders &amp; ${esc(idLabel)} Updates</h2>
          <p class="text-[11px] text-slate-400">Track omission credits, add-on quotes, and site-walk decisions before signing VOs</p>
        </div>
        <button type="button" onclick="openVoModal()" class="min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-700 hover:bg-sky-600 text-white whitespace-nowrap transition">+ Log VO / Update</button>
      </div>

      <div class="flex flex-wrap gap-1.5 max-w-full min-w-0">
        ${filterPills.map(p => `<button type="button" onclick="STATE.voFilter='${p.id}';render()" class="min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${STATE.voFilter === p.id ? "bg-sky-700 border-sky-500 text-white" : "bg-slate-950 border-slate-800 text-slate-300 hover:text-white"}">${esc(p.label)}</button>`).join("")}
      </div>

      <div class="space-y-2">
        ${filteredVo.length ? filteredVo.map(r => {
          const isFin = isVoFinancialKind(r.Kind);
          const amt = Number(r["Amount (S$)"] || 0);
          const approved = isApprovedVO(r);
          const noteStr = String(r["Notes / Doc Link"] || "").trim();
          const isUrl = /^https?:\/\//i.test(noteStr);
          const amtHtml = !isFin
            ? `<span class="text-[11px] font-medium text-slate-500">Update</span>`
            : amt !== 0
              ? `<span class="text-sm font-bold tabular-nums ${amt < 0 ? "text-emerald-400" : "text-amber-300"}">${amt > 0 ? "+" : ""}${fmtSGD(amt)}</span>`
              : `<span class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-500/10 border border-dashed border-amber-500/40 text-amber-300 whitespace-nowrap">Quote TBD</span>`;
          return `
            <div class="p-3 rounded-xl bg-slate-950/75 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div class="space-y-1 min-w-0 flex-1">
                <div class="flex items-center gap-1.5 flex-wrap">
                  ${voKindPill(r.Kind)}
                  ${r["VO # / Ref"] ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">${esc(r["VO # / Ref"])}</span>` : ""}
                  <span class="text-[11px] font-semibold text-sky-400">${esc(r["Room / Area"] || "Whole House")}</span>
                  <span class="text-[11px] text-slate-500">• ${esc(r.Date || "TBD")}</span>
                </div>
                <div class="text-xs sm:text-sm font-medium text-slate-100">${esc(r.Description)}</div>
                ${noteStr ? (isUrl
                  ? `<a href="${esc(noteStr)}" target="_blank" rel="noopener" class="inline-block text-[11px] text-sky-300 hover:underline">📎 Reference Doc ↗</a>`
                  : `<div class="text-[11px] text-slate-400 leading-snug">${esc(noteStr)}</div>`) : ""}
              </div>
              <div class="flex items-center justify-between sm:justify-end gap-2 shrink-0 pt-1.5 sm:pt-0 border-t border-slate-800/70 sm:border-0">
                ${amtHtml}
                ${statusPill(r.Status || "Pending Quote")}
                ${isFin && r._row > 0 ? `<button type="button" onclick="toggleVoApproved(${r._row})" class="min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition whitespace-nowrap ${approved ? "bg-slate-900 border-slate-700 text-slate-400 hover:text-white" : "bg-emerald-500/15 border-emerald-500/35 text-emerald-300 hover:bg-emerald-500/25"}">${approved ? "Reopen" : "Approve"}</button>` : ""}
              </div>
            </div>
          `;
        }).join("") : `<div class="p-4 rounded-xl bg-slate-950/50 border border-slate-800 text-xs text-slate-400 text-center">No VO or update entries match this filter.</div>`}
      </div>
    </section>

    <!-- ID Contract Selections & Finishes (Deciding Along the Way) -->
    <section class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="text-sm font-bold text-slate-100">ID Contract Selections &amp; Finishes</h2>
          <p class="text-[11px] text-slate-400">Finishes and scope inside your ID contract — track what is still open to pick vs. locked in</p>
        </div>
        <button type="button" onclick="setTab('design')" class="min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold text-sky-300 hover:bg-slate-800 transition">View 3D &amp; Floor Plan →</button>
      </div>

      ${toDecide.length ? `
        <div class="bg-slate-900 border border-amber-500/35 rounded-xl overflow-hidden">
          <div class="px-3.5 py-2 border-b border-slate-800 bg-amber-500/10 flex items-center justify-between gap-2">
            <span class="text-xs font-bold text-amber-300">⏳ Still To Decide (${toDecide.length})</span>
            <span class="text-[11px] text-amber-200/80">Pick with ${esc(idLabel)}</span>
          </div>
          <div>${toDecide.map(renderIdSelectionRow).join("")}</div>
        </div>
      ` : ""}

      <div class="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <div class="px-3.5 py-2 border-b border-slate-800 flex items-center justify-between gap-2">
          <span class="text-xs font-bold text-emerald-300">✅ Decided / Confirmed in ID Scope (${decided.length})</span>
          <span class="text-[11px] text-slate-400">Tap row for contract cap &amp; notes</span>
        </div>
        ${decided.length
          ? `<div>${decided.map(renderIdSelectionRow).join("")}</div>`
          : `<div class="p-4 text-xs text-slate-400 text-center">No confirmed ID selections logged yet.</div>`}
      </div>
    </section>
  `;
}

/* ---------- Tab 5: Buy & Specs (Direct Purchases & Technical Fitment) ---------- */

function renderResearchCards() {
  const q = STATE.researchQuery.trim().toLowerCase();
  const base = (STATE.data.decisions || []).filter(d => !isComparisonRow(d));
  const match = d => !q || `${d.Item} ${d["Room / Zone"]} ${d["Selected Model / SKU"]} ${d.Vendor} ${d["Buy By"]} ${d["Dimensions / Cutout / Power Req"]} ${d["Warranty / Delivery"]} ${d.Notes}`.toLowerCase().includes(q);

  const toBuy = base.filter(d => classifyDecision(d) === "to_buy" && match(d));
  const bought = base.filter(d => classifyDecision(d) === "bought" && match(d));

  let html = "";
  if (STATE.researchType === "to_buy") {
    html += `<div class="space-y-3">${renderToBuyGroupedBox(toBuy)}</div>`;
  } else if (STATE.researchType === "bought") {
    html += renderDecisionGroupBox("✅ Bought / On Hold (Tap for Cutouts & Power)", bought, "text-emerald-300");
  } else {
    html += `<div class="space-y-3">${renderToBuyGroupedBox(toBuy)}</div>`;
    html += renderDecisionGroupBox("✅ Bought / On Hold (Tap for Cutouts & Power)", bought, "text-emerald-300");
  }
  return html;
}

function toggleResearchExpandAll() {
  STATE.researchExpandAll = !STATE.researchExpandAll;
  const btn = document.getElementById("btnResearchExpand");
  if (btn) btn.textContent = STATE.researchExpandAll ? "Collapse specs" : "Expand specs";
  updateResearchList();
}

function setResearchMode(mode) {
  STATE.researchType = mode;
  render();
}

function updateResearchList() {
  const compEl = document.getElementById("comparisonSlot");
  if (compEl) compEl.innerHTML = renderComparisonMatrices();
  const el = document.getElementById("researchList");
  if (el) el.innerHTML = renderResearchCards();
  const archEl = document.getElementById("archivedComparisonSlot");
  if (archEl) archEl.innerHTML = renderArchivedComparisons();
}

function renderResearch() {
  const base = (STATE.data.decisions || []).filter(d => !isComparisonRow(d));
  const toBuyAll = base.filter(d => classifyDecision(d) === "to_buy");
  const boughtAll = base.filter(d => classifyDecision(d) === "bought");
  const activeCompCount = getComparisonGroups("active").length;
  const archivedCount = getComparisonGroups("archived").length;

  const urgentCount = toBuyAll.filter(d => buyStageRank(d["Buy By"]) <= 3).length;
  const nextGate = toBuyAll.slice().sort((a, b) => buyStageRank(a["Buy By"]) - buyStageRank(b["Buy By"]))[0];
  const nextGateLabel = nextGate && nextGate["Buy By"] ? `Next: ${nextGate["Buy By"]}` : "All scheduled";

  const pills = [
    { id: "buy_plan", label: "Buy Plan" },
    { id: "to_buy",   label: `To Buy (${toBuyAll.length})` },
    { id: "bought",   label: `Bought (${boughtAll.length})` },
    { id: "all",      label: "All" }
  ];

  return `
    <!-- Compact 3-Column Readiness Strip (Spend Totals Live in Budget) -->
    <section class="grid grid-cols-3 gap-2">
      <button type="button" onclick="setResearchMode('to_buy')" class="text-left bg-slate-900 hover:border-amber-500/50 border border-slate-800 rounded-xl px-3 py-2.5 transition min-w-0">
        <div class="text-[11px] text-slate-400 truncate">To Buy</div>
        <div class="text-sm sm:text-base font-bold text-amber-300 truncate">${toBuyAll.length} item${toBuyAll.length === 1 ? "" : "s"}</div>
        <div class="text-[10px] text-slate-400 truncate">${urgentCount > 0 ? `${urgentCount} urgent • ${esc(nextGateLabel)}` : esc(nextGateLabel)}</div>
      </button>
      <button type="button" onclick="setResearchMode('bought')" class="text-left bg-slate-900 hover:border-emerald-500/50 border border-slate-800 rounded-xl px-3 py-2.5 transition min-w-0">
        <div class="text-[11px] text-slate-400 truncate">Bought / Hold</div>
        <div class="text-sm sm:text-base font-bold text-emerald-400 truncate">${boughtAll.length} ready</div>
        <div class="text-[10px] text-slate-400 truncate">Cutout &amp; power specs</div>
      </button>
      <button type="button" onclick="setTab('budget')" class="text-left bg-slate-900 hover:border-sky-500/50 border border-slate-800 rounded-xl px-3 py-2.5 transition min-w-0">
        <div class="text-[11px] text-slate-400 truncate">Quotes &amp; Spend</div>
        <div class="text-sm sm:text-base font-bold text-sky-400 truncate">${activeCompCount ? `${activeCompCount} active` : `${archivedCount} archived`}</div>
        <div class="text-[10px] text-slate-400 truncate">Totals in Budget →</div>
      </button>
    </section>

    <!-- Search + Compact Filter Pills + Expand All -->
    <section class="flex flex-wrap items-center gap-2 max-w-full min-w-0">
      <input id="researchSearch" type="search" value="${esc(STATE.researchQuery)}" oninput="STATE.researchQuery=this.value;updateResearchList()" placeholder="Search appliance, vendor, cutout..." class="flex-1 min-w-[160px] min-h-[38px] bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-100" />
      <div class="flex flex-wrap gap-1.5 max-w-full min-w-0">
        ${pills.map(p => `<button type="button" onclick="setResearchMode('${p.id}')" class="min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-semibold transition border ${STATE.researchType === p.id ? "bg-sky-700 border-sky-600 text-white" : "bg-slate-900 border-slate-800 text-slate-300 hover:text-white"}">${p.label}</button>`).join("")}
        <button type="button" id="btnResearchExpand" onclick="toggleResearchExpandAll()" class="min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-900 border border-slate-800 text-slate-400 hover:text-white whitespace-nowrap transition">${STATE.researchExpandAll ? "Collapse specs" : "Expand specs"}</button>
      </div>
    </section>

    <div id="comparisonSlot" class="space-y-4">
      ${renderComparisonMatrices()}
    </div>

    <div id="researchList" class="space-y-4">
      ${renderResearchCards()}
    </div>

    <div id="archivedComparisonSlot" class="space-y-3">
      ${renderArchivedComparisons()}
    </div>
  `;
}

/* ---------- Tab 6: Budget (Honest Cashflow & Payment Ledger) ---------- */

function renderBudgetLedgerRows() {
  const rows = STATE.data.budget || [];
  const q = STATE.budgetQuery.trim().toLowerCase();
  const filtered = rows.filter(r => {
    if (STATE.budgetCat !== "ALL" && r.Category !== STATE.budgetCat) return false;
    if (STATE.budgetStatus !== "ALL" && r.Status !== STATE.budgetStatus) return false;
    if (q && !`${r.Item} ${r.Vendor} ${r.Category} ${r.Payer}`.toLowerCase().includes(q)) return false;
    return true;
  });

  if (!filtered.length) {
    return `<div class="p-6 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-400 text-center">No budget items match your filter.</div>`;
  }

  return filtered.map(r => {
    const due = Math.max(0, Number(r["Committed (S$)"] || 0) - Number(r["Paid (S$)"] || 0));
    return `<div class="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
      <div class="space-y-1 min-w-0">
        <div class="flex items-center gap-1.5 flex-wrap">
          <span class="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">${esc(r.Category)}</span>
          ${statusPill(r.Status)}
          <span class="text-[11px] text-slate-400">${esc(r.Date)} • ${esc(r.Payer)} (${esc(r["Payment Method"])})</span>
        </div>
        <div class="text-xs sm:text-sm font-semibold text-slate-100">${esc(r.Item)}</div>
      </div>
      <div class="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-1 sm:pt-0 border-t border-slate-800/70 sm:border-0">
        <div class="text-left sm:text-right">
          <div class="text-sm font-bold tabular-nums ${Number(r["Budgeted (S$)"]) < 0 ? "text-emerald-400" : "text-slate-100"}">${fmtSGD(r["Budgeted (S$)"])}</div>
          <div class="text-[11px] tabular-nums text-slate-400">Paid ${fmtSGD(r["Paid (S$)"])}${due > 0 ? ` • <span class="text-sky-400">Due ${fmtSGD(due)}</span>` : ""}</div>
        </div>
        ${r["Receipt Link"] ? `<a href="${esc(r["Receipt Link"])}" target="_blank" rel="noopener" class="min-h-[34px] inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sky-300">📄 Doc</a>` : ""}
      </div>
    </div>`;
  }).join("");
}

function updateBudgetLedger() {
  const el = document.getElementById("budgetLedger");
  if (el) el.innerHTML = renderBudgetLedgerRows();
}

function renderBudget() {
  const rows = STATE.data.budget || [];
  const cap = Number(getConfig("Budget Cap (S$)", 95000)) || 95000;
  const netProjected = rows.reduce((s, r) => s + Number(r["Budgeted (S$)"] || 0), 0);
  const paid = rows.reduce((s, r) => s + Number(r["Paid (S$)"] || 0), 0);
  const balDue = rows.reduce((s, r) => s + Math.max(0, Number(r["Committed (S$)"] || 0) - Number(r["Paid (S$)"] || 0)), 0);
  const pendingVO = rows.filter(r => Number(r["Budgeted (S$)"] || 0) < 0 && !isApprovedVO(r)).reduce((s, r) => s + Number(r["Budgeted (S$)"] || 0), 0);
  const approvedVO = rows.filter(r => Number(r["Budgeted (S$)"] || 0) < 0 && isApprovedVO(r)).reduce((s, r) => s + Number(r["Budgeted (S$)"] || 0), 0);
  const totalVO = pendingVO + approvedVO;
  const voSum = getVoSummary();
  const headroom = cap - netProjected;

  // Roll up positive open-item cost impacts (potential add-ons not yet committed)
  const openAddOns = (STATE.data.openItems || []).filter(it => !isDone(it) && Number(it["Cost Impact (S$)"] || 0) > 0);
  const openAddOnTotal = openAddOns.reduce((s, it) => s + Number(it["Cost Impact (S$)"] || 0), 0);

  const catMap = {};
  rows.forEach(r => {
    const c = r.Category || "Other";
    if (!catMap[c]) catMap[c] = { budgeted: 0, paid: 0 };
    catMap[c].budgeted += Number(r["Budgeted (S$)"] || 0);
    catMap[c].paid += Number(r["Paid (S$)"] || 0);
  });
  const cats = Object.entries(catMap).sort((a, b) => Math.abs(b[1].budgeted) - Math.abs(a[1].budgeted));
  const maxCat = Math.max(...cats.map(([, v]) => Math.abs(v.budgeted)), 1);
  const tranches = rows.filter(r => r.Category === "ID Contract");

  const payerMap = {};
  rows.forEach(r => {
    const p = r.Payer || "Together";
    payerMap[p] = (payerMap[p] || 0) + Number(r["Paid (S$)"] || 0);
  });

  const catOpts = ["ALL", ...Array.from(new Set(rows.map(r => r.Category)))];
  const stOpts = ["ALL", ...Array.from(new Set(rows.map(r => r.Status)))];

  return `
    <section class="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
        <div class="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Paid to Date</div>
        <div class="text-xl sm:text-2xl font-bold text-emerald-400 tabular-nums">${fmtSGD(paid)}</div>
        <div class="text-xs text-slate-400">${((paid / cap) * 100).toFixed(1)}% of ${fmtSGD(cap)} cap</div>
      </div>
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
        <div class="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Signed Due</div>
        <div class="text-xl sm:text-2xl font-bold text-sky-400 tabular-nums">${fmtSGD(balDue)}</div>
        <div class="text-xs text-slate-400">Excludes unapproved VOs</div>
      </div>
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
        <div class="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Net Projected</div>
        <div class="text-xl sm:text-2xl font-bold text-slate-100 tabular-nums">${fmtSGD(netProjected)}</div>
        <div class="text-xs ${headroom >= 0 ? "text-emerald-400" : "text-rose-400"}">${headroom >= 0 ? `${fmtSGD(headroom)} under cap` : `${fmtSGD(-headroom)} over cap`}</div>
      </div>
      <button type="button" onclick="setTab('id_vos')" class="text-left bg-slate-900 hover:border-amber-500/50 border border-slate-800 rounded-xl p-4 space-y-1 transition">
        <div class="text-[11px] font-medium text-slate-400 uppercase tracking-wider">${pendingVO < 0 ? "Pending VO Credit" : "VO Exposure"}</div>
        <div class="text-xl sm:text-2xl font-bold text-amber-300 tabular-nums">${fmtSGD(totalVO)}</div>
        <div class="text-xs text-amber-200/80">${voSum.pendingCount > 0 ? `${voSum.pendingCount} pending in ID & VOs →` : "View ID & VOs →"}</div>
      </button>
    </section>

    ${openAddOns.length ? `
      <section class="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="text-amber-100">
          <strong>Pending Open-Item Exposure:</strong> <span class="tabular-nums font-bold text-amber-300">+${fmtSGD(openAddOnTotal)}</span> across ${openAddOns.length} undecided item${openAddOns.length > 1 ? "s" : ""} (${openAddOns.map(o => esc(o["Topic / Room"])).join(", ")})
        </div>
        <button type="button" onclick="setTab('home')" class="min-h-[32px] px-2.5 py-1 rounded-lg bg-slate-900/80 border border-amber-500/40 text-amber-200 font-semibold hover:bg-slate-900 transition">Review on Home →</button>
      </section>
    ` : ""}

    <section class="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-3">
        <h2 class="text-sm font-bold text-slate-100">Category Spend vs. Budget</h2>
        <div class="space-y-3">
          ${cats.map(([cat, v]) => {
            const isNeg = v.budgeted < 0;
            const w = Math.max(4, (Math.abs(v.budgeted) / maxCat) * 100);
            const pw = v.budgeted > 0 ? Math.min(100, (v.paid / v.budgeted) * 100) : 0;
            return `<div class="space-y-1">
              <div class="flex items-center justify-between gap-2 text-xs">
                <span class="font-medium text-slate-200">${esc(cat)}</span>
                <span class="tabular-nums ${isNeg ? "text-amber-300 font-semibold" : "text-slate-300"}">${fmtSGD(v.budgeted)} ${isNeg ? `<span class="text-[10px] text-slate-400">(credit / offset)</span>` : v.paid > 0 ? `<span class="text-slate-400">(paid ${fmtSGD(v.paid)})</span>` : ""}</span>
              </div>
              ${isNeg ? `
                <div class="w-full h-2 rounded-full bg-slate-800/60 border border-dashed border-amber-500/40 overflow-hidden">
                  <div style="width:${w}%" class="h-full rounded-full bg-amber-400/35"></div>
                </div>
              ` : `
                <div class="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div style="width:${w}%" class="h-full rounded-full bg-sky-500/40">
                    ${pw > 0 ? `<div style="width:${pw}%" class="h-full rounded-full bg-emerald-400"></div>` : ""}
                  </div>
                </div>
              `}
            </div>`;
          }).join("")}
        </div>
      </div>

      <div class="space-y-4">
        <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-2.5">
          <h2 class="text-sm font-bold text-slate-100">ID Contract Payment Tranches</h2>
          ${tranches.map(t => `
            <div class="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 text-xs">
              <div class="min-w-0">
                <div class="font-medium text-slate-200 truncate">${esc(t.Item)}</div>
                <div class="text-[11px] text-slate-400">${esc(t.Date)}</div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <span class="font-semibold tabular-nums text-slate-100">${fmtSGD(t["Committed (S$)"])}</span>
                ${statusPill(t.Status)}
              </div>
            </div>
          `).join("")}
        </div>

        <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2.5">
          <h2 class="text-sm font-bold text-slate-100">Paid to Date by Payer</h2>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 text-center">
            ${Object.entries(payerMap).map(([p, amt]) => `
              <div class="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800">
                <div class="text-[11px] text-slate-400">${esc(p)}</div>
                <div class="text-sm font-bold text-slate-100 tabular-nums mt-0.5">${fmtSGD(amt)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    </section>

    <section class="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
      <div class="flex flex-wrap items-center gap-2">
        <input id="budgetSearch" type="search" value="${esc(STATE.budgetQuery)}" oninput="STATE.budgetQuery=this.value;updateBudgetLedger()" placeholder="Search ledger..." class="flex-1 min-w-[160px] min-h-[40px] bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-100" />
        <select aria-label="Filter by category" onchange="STATE.budgetCat=this.value;updateBudgetLedger()" class="min-h-[40px] bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-100">
          ${catOpts.map(c => `<option value="${esc(c)}" ${STATE.budgetCat === c ? "selected" : ""}>${c === "ALL" ? "All Categories" : esc(c)}</option>`).join("")}
        </select>
        <select aria-label="Filter by status" onchange="STATE.budgetStatus=this.value;updateBudgetLedger()" class="min-h-[40px] bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-100">
          ${stOpts.map(s => `<option value="${esc(s)}" ${STATE.budgetStatus === s ? "selected" : ""}>${s === "ALL" ? "All Statuses" : esc(s)}</option>`).join("")}
        </select>
      </div>
      <div id="budgetLedger" class="space-y-2">
        ${renderBudgetLedgerRows()}
      </div>
    </section>
  `;
}

/* ---------- Tab 6: Vault ---------- */

function renderVault() {
  const vaultRows = (STATE.data.config || []).filter(r => String(r.Category || "").toLowerCase() === "vault" && r["URL / Notes"]);
  const iconFor = name => {
    const s = name.toLowerCase();
    if (s.includes("inbox")) return "📥";
    if (s.includes("3d")) return "🎨";
    if (s.includes("floor")) return "📐";
    if (s.includes("contract")) return "📝";
    if (s.includes("electric")) return "⚡";
    if (s.includes("brief")) return "🧭";
    if (s.includes("smart")) return "🏡";
    if (s.includes("receipt")) return "🧾";
    return "📁";
  };

  return `
    <section class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-1">
        <h2 class="text-sm font-bold text-slate-100">1-Tap Google Drive Vault</h2>
        <span class="text-xs text-slate-400">Managed via Config &amp; Links</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        ${STATE.data.sheetUrl ? `
          <a href="${esc(STATE.data.sheetUrl)}" target="_blank" rel="noopener" class="bg-sky-950/40 hover:bg-sky-900/40 border border-sky-700/60 rounded-xl p-4 flex items-center gap-3 transition">
            <span class="text-2xl">📊</span>
            <div class="min-w-0">
              <div class="text-sm font-bold text-sky-200 truncate">Renovation Master Trix</div>
              <div class="text-xs text-sky-300/80 truncate">Open Google Sheet to bulk edit</div>
            </div>
          </a>
        ` : ""}
        ${vaultRows.map(v => `
          <a href="${esc(v["URL / Notes"])}" target="_blank" rel="noopener" class="bg-slate-900 hover:bg-slate-800/90 border border-slate-800 hover:border-sky-500/50 rounded-xl p-4 flex items-center gap-3 transition">
            <span class="text-2xl shrink-0">${iconFor(v.Key)}</span>
            <div class="min-w-0">
              <div class="text-sm font-semibold text-slate-100 truncate">${esc(v.Key)}</div>
              <div class="text-xs text-slate-400 truncate">${esc(v.Value)}</div>
            </div>
          </a>
        `).join("")}
      </div>
    </section>
  `;
}

function render() {
  renderHeader();
  if (STATE.mode === "unpaired" || !STATE.data) return;
  const view = document.getElementById("appView");
  if (STATE.tab === "home") view.innerHTML = renderHome();
  else if (STATE.tab === "schedule") view.innerHTML = renderSchedule();
  else if (STATE.tab === "design") view.innerHTML = renderDesign();
  else if (STATE.tab === "id_vos") view.innerHTML = renderIdVos();
  else if (STATE.tab === "research") view.innerHTML = renderResearch();
  else if (STATE.tab === "budget") view.innerHTML = renderBudget();
  else view.innerHTML = renderVault();
}

/* ---------- Light Two-Way Actions ---------- */

async function postBridge(payload) {
  if (STATE.mode !== "live") return { ok: true, demo: true };
  const url = localStorage.getItem(STORAGE_URL);
  const token = localStorage.getItem(STORAGE_TOKEN);
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ ...payload, token })
  });
  const json = await res.json();
  if (json.error) throw new Error(json.error);
  return json;
}

async function toggleItemDone(rowNum) {
  const it = (STATE.data.openItems || []).find(x => x._row === rowNum);
  if (!it) return;
  const nextStatus = isDone(it) ? (isIdChaseItem(it) ? "Waiting on ID" : "Open") : "Done";
  it.Status = nextStatus;
  render();
  try {
    const res = await postBridge({ action: "toggle_done", row: rowNum, status: nextStatus });
    if (res.demo) showToast(nextStatus === "Done" ? "Marked Done (Demo Mode)" : "Reopened (Demo Mode)");
    else showToast(nextStatus === "Done" ? "Marked as Done in Trix" : "Reopened item");
  } catch (err) {
    showToast(`Sync failed: ${err.message}`, "err");
  }
}

async function markItemChased(rowNum) {
  const it = (STATE.data.openItems || []).find(x => x._row === rowNum);
  if (!it) return;
  it["Last Chased"] = localTodayISO();
  render();
  try {
    const res = await postBridge({ action: "mark_chased", row: rowNum });
    showToast(res.demo ? "Logged 'Chased Today' (Demo Mode)" : "Logged 'Chased Today' in Trix");
  } catch (err) {
    showToast(`Sync failed: ${err.message}`, "err");
  }
}

function copyOneChase(rowNum) {
  const it = (STATE.data.openItems || []).find(x => x._row === rowNum);
  if (!it) return;
  const text = `Hi! Just checking in on ${it["Topic / Room"]}: ${it["Item / Question"]}${it["Resolution / Next Step"] ? ` (${it["Resolution / Next Step"]})` : ""}. Thanks!`;
  navigator.clipboard?.writeText(text);
  showToast("WhatsApp follow-up copied!");
}

function copyAllChaseWhatsApp() {
  const pending = (STATE.data.openItems || []).filter(it => isIdChaseItem(it) && !isDone(it));
  if (!pending.length) return showToast("No pending ID items to copy");
  const lines = ["Hi! Quick follow-up on a few open items when you have a moment:", ""];
  pending.forEach((it, i) => lines.push(`${i + 1}. [${it["Topic / Room"]}] ${it["Item / Question"]}`));
  lines.push("", "Thank you!");
  navigator.clipboard?.writeText(lines.join("\n"));
  showToast(`Copied ${pending.length} ID follow-up items!`);
}

async function updateStage(stageName) {
  const current = String(getConfig("Current Stage", "Design & 3D"));
  if (current.toLowerCase() === stageName.toLowerCase()) return;
  if (!window.confirm(`Update renovation stage to "${stageName}"?`)) return;
  const row = (STATE.data.config || []).find(r => String(r.Key || "").trim() === "Current Stage");
  if (row) row.Value = stageName;
  else STATE.data.config.push({ Key: "Current Stage", Value: stageName, Category: "Setting" });
  render();
  try {
    const res = await postBridge({ action: "set_stage", stage: stageName });
    showToast(res.demo ? `Stage set to ${stageName} (Demo Mode)` : `Stage updated to ${stageName}`);
  } catch (err) {
    showToast(`Stage sync failed: ${err.message}`, "err");
  }
}

function populateOwnerSelect(selectId, defaultVal) {
  const idLabel = getIdShortName();
  const sel = document.getElementById(selectId);
  const opts = [
    { value: "Us", label: "Us (Together)" },
    { value: idLabel === "ID" ? "ID" : idLabel, label: `${idLabel} (ID Chase)` },
    { value: "Vendor", label: "Vendor" }
  ];
  sel.innerHTML = opts.map(o => `<option value="${esc(o.value)}">${esc(o.label)}</option>`).join("");
  if (defaultVal === "ID") sel.value = opts[1].value;
  else if (defaultVal === "Vendor") sel.value = opts[2].value;
  else sel.value = opts[0].value;
}

function openAddModal(defaultOwner = "Us", prefillTopic = "") {
  document.getElementById("addItemForm").reset();
  populateOwnerSelect("fOwner", defaultOwner);
  document.getElementById("fTopic").value = prefillTopic;
  document.getElementById("addModalTitle").textContent = defaultOwner === "ID" ? "Add ID Chase Item" : prefillTopic ? `Add Note — ${prefillTopic}` : "Add To-Do / Open Item";
  document.getElementById("btnAddItemSubmit").textContent = STATE.mode === "live" ? "Save to Trix" : "Save (Demo)";
  document.getElementById("addModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
  document.getElementById("fTopic").focus();
}

function closeAddModal() {
  document.getElementById("addModal").classList.add("hidden");
  document.body.style.overflow = "";
}

async function submitAddItem(ev) {
  ev.preventDefault();
  const topic = document.getElementById("fTopic").value.trim();
  const owner = document.getElementById("fOwner").value;
  const item = document.getElementById("fQuestion").value.trim();
  const priority = document.getElementById("fPriority").value;
  const costImpact = Number(document.getElementById("fCost").value || 0);
  const nextStep = document.getElementById("fNextStep").value.trim();
  const today = localTodayISO();
  const isId = isIdChaseItem({ Owner: owner, Status: "" });
  const status = isId ? `Waiting on ${getIdShortName()}` : "Open";

  const newRow = {
    _row: ((STATE.data.openItems || []).reduce((m, r) => Math.max(m, r._row || 1), 1)) + 1,
    Date: today,
    "Topic / Room": topic,
    "Item / Question": item,
    Owner: owner,
    Status: status,
    "Cost Impact (S$)": costImpact,
    "Resolution / Next Step": nextStep,
    Priority: priority,
    "Last Chased": ""
  };
  STATE.data.openItems.push(newRow);
  closeAddModal();
  render();

  try {
    const res = await postBridge({ action: "add_open_item", topic, owner, item, priority, costImpact, nextStep, status });
    if (res && res.row) newRow._row = res.row;
    showToast(res.demo ? "Added in Demo Mode (connect Trix to sync)" : "Saved to Renovation Master Trix!");
  } catch (err) {
    showToast(`Save failed: ${err.message}`, "err");
  }
}

/* ---------- Milestone Actions ---------- */

function openMilestoneModal() {
  document.getElementById("milestoneForm").reset();
  populateOwnerSelect("mOwner", "Us");
  const curStage = String(getConfig("Current Stage", "Pre-Reno"));
  const stageSel = document.getElementById("mStage");
  if (Array.from(stageSel.options).some(o => o.value === curStage)) stageSel.value = curStage;
  document.getElementById("btnMilestoneSubmit").textContent = STATE.mode === "live" ? "Save to Trix" : "Save (Demo)";
  document.getElementById("milestoneModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
  document.getElementById("mTitle").focus();
}

function closeMilestoneModal() {
  document.getElementById("milestoneModal").classList.add("hidden");
  document.body.style.overflow = "";
}

async function toggleMilestoneDone(rowNum) {
  const m = (STATE.data.schedule || []).find(x => x._row === rowNum);
  if (!m) return;
  const nextStatus = isDone(m) ? "Planned" : "Done";
  m.Status = nextStatus;
  render();
  try {
    const res = await postBridge({ action: "toggle_milestone", row: rowNum, status: nextStatus });
    showToast(res.demo ? `Milestone ${nextStatus} (Demo Mode)` : `Milestone marked ${nextStatus}`);
  } catch (err) {
    showToast(`Sync failed: ${err.message}`, "err");
  }
}

async function submitMilestone(ev) {
  ev.preventDefault();
  const targetDate = document.getElementById("mDate").value.trim() || "TBD";
  const stage = document.getElementById("mStage").value;
  const type = document.getElementById("mType").value;
  const owner = document.getElementById("mOwner").value;
  const milestone = document.getElementById("mTitle").value.trim();
  const dependencies = document.getElementById("mDeps").value.trim();

  if (!Array.isArray(STATE.data.schedule)) STATE.data.schedule = [];
  const newRow = {
    _row: (STATE.data.schedule.reduce((m, r) => Math.max(m, r._row || 1), 1)) + 1,
    "Target Date": targetDate,
    Stage: stage,
    Type: type,
    Milestone: milestone,
    Owner: owner,
    Status: "Planned",
    "Dependencies / Notes": dependencies
  };
  STATE.data.schedule.push(newRow);
  closeMilestoneModal();
  render();

  try {
    const res = await postBridge({ action: "add_milestone", targetDate, stage, type, milestone, owner, status: "Planned", dependencies });
    if (res && res.row) newRow._row = res.row;
    showToast(res.demo ? "Next step added (Demo Mode)" : "Next step saved to Trix!");
  } catch (err) {
    showToast(`Save failed: ${err.message}`, "err");
  }
}

/* ---------- VO & ID Update Actions ---------- */

function syncVoModalDefaults() {
  const kind = document.getElementById("vKind").value;
  const stSel = document.getElementById("vStatus");
  const refInp = document.getElementById("vRef");
  if (kind === "ID Update") {
    stSel.value = "Logged";
    if (!refInp.value) refInp.placeholder = "e.g. Site Walk or Permit";
  } else {
    if (stSel.value === "Logged") stSel.value = "Pending Quote";
    if (!refInp.value) refInp.placeholder = "e.g. VO-01 or VO-02";
  }
}

function openVoModal(defaultKind = "VO Add-on") {
  document.getElementById("voForm").reset();
  document.getElementById("vKind").value = defaultKind;
  syncVoModalDefaults();
  document.getElementById("btnVoSubmit").textContent = STATE.mode === "live" ? "Save to Trix" : "Save (Demo)";
  document.getElementById("voModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
  document.getElementById("vRoom").focus();
}

function closeVoModal() {
  document.getElementById("voModal").classList.add("hidden");
  document.body.style.overflow = "";
}

async function toggleVoApproved(rowNum) {
  const row = (STATE.data.voUpdates || []).find(x => x._row === rowNum);
  if (!row) return;
  const approved = isApprovedVO(row);
  const nextStatus = approved ? (Number(row["Amount (S$)"] || 0) !== 0 ? "Quoted" : "Pending Quote") : "Approved";
  const promptMsg = approved
    ? `Reopen "${row.Description}" as ${nextStatus}?`
    : `Mark "${row.Description}" as Approved VO?`;
  if (!window.confirm(promptMsg)) return;
  row.Status = nextStatus;
  render();
  try {
    const res = await postBridge({ action: "update_vo_status", row: rowNum, status: nextStatus });
    showToast(res.demo ? `VO marked ${nextStatus} (Demo Mode)` : `VO updated to ${nextStatus} in Trix`);
  } catch (err) {
    showToast(`Sync failed: ${err.message}`, "err");
  }
}

async function submitVoUpdate(ev) {
  ev.preventDefault();
  const kind = document.getElementById("vKind").value;
  const ref = document.getElementById("vRef").value.trim() || (kind === "ID Update" ? "Site Walk" : "TBD");
  const room = document.getElementById("vRoom").value.trim();
  const description = document.getElementById("vDesc").value.trim();
  let amount = Number(document.getElementById("vAmount").value || 0);
  if (kind === "VO Credit" && amount > 0) amount = -amount;
  if (kind === "ID Update") amount = 0;
  const status = document.getElementById("vStatus").value;
  const notes = document.getElementById("vNotes").value.trim();
  const date = localTodayISO();

  if (!Array.isArray(STATE.data.voUpdates)) STATE.data.voUpdates = [];
  const newRow = {
    _row: (STATE.data.voUpdates.reduce((m, r) => Math.max(m, r._row || 1), 1)) + 1,
    Date: date,
    Kind: kind,
    "VO # / Ref": ref,
    "Room / Area": room,
    Description: description,
    "Amount (S$)": amount,
    Status: status,
    "Notes / Doc Link": notes
  };
  STATE.data.voUpdates.unshift(newRow);
  closeVoModal();
  render();

  try {
    const res = await postBridge({ action: "add_vo_update", date, kind, ref, room, description, amount, status, notes });
    if (res && res.row) newRow._row = res.row;
    showToast(res.demo ? "Logged VO / update (Demo Mode)" : "Saved to VO & Updates in Trix!");
  } catch (err) {
    showToast(`Save failed: ${err.message}`, "err");
  }
}

/* ---------- Pairing & Sync ---------- */

function toggleSettings(force) {
  const el = document.getElementById("settingsPanel");
  const show = typeof force === "boolean" ? force : el.classList.contains("hidden");
  el.classList.toggle("hidden", !show);
  if (show) {
    document.getElementById("inpBridge").value = localStorage.getItem(STORAGE_URL) || "";
    document.getElementById("inpToken").value = localStorage.getItem(STORAGE_TOKEN) || "";
  }
}

function saveCredentials() {
  const url = document.getElementById("inpBridge").value.trim();
  const token = document.getElementById("inpToken").value.trim();
  if (!url || !token) return showToast("Enter both Bridge URL and Secret Token", "err");
  localStorage.setItem(STORAGE_URL, url);
  localStorage.setItem(STORAGE_TOKEN, token);
  syncLive(true);
}

function disconnectBridge() {
  localStorage.removeItem(STORAGE_URL);
  localStorage.removeItem(STORAGE_TOKEN);
  STATE.mode = "unpaired";
  STATE.data = null;
  STATE.designPreviews = {};
  STATE.designForceIframe = {};
  toggleSettings(false);
  render();
}

function loadDemoMode() {
  STATE.mode = "demo";
  STATE.data = structuredClone(DEMO_PAYLOAD);
  STATE.designPreviews = {};
  STATE.designForceIframe = {};
  toggleSettings(false);
  render();
  showToast("Loaded sample demo data (zero PII)");
}

function copyPartnerLink() {
  const url = localStorage.getItem(STORAGE_URL) || document.getElementById("inpBridge").value.trim();
  const token = localStorage.getItem(STORAGE_TOKEN) || document.getElementById("inpToken").value.trim();
  if (!url || !token) return showToast("Save Bridge URL & Token first", "err");
  const link = `${location.origin}${location.pathname}#bridge=${encodeURIComponent(url)}&token=${encodeURIComponent(token)}`;
  navigator.clipboard?.writeText(link);
  const msg = document.getElementById("settingsMsg");
  msg.textContent = "1-tap partner pairing link copied! Send privately to your partner.";
  msg.classList.remove("hidden");
}

async function syncLive(manual = false) {
  const url = localStorage.getItem(STORAGE_URL);
  const token = localStorage.getItem(STORAGE_TOKEN);
  if (!url || !token) return;
  document.getElementById("syncPill").textContent = "Syncing...";
  try {
    const res = await fetch(`${url}?token=${encodeURIComponent(token)}`);
    const json = await res.json();
    if (json.error) throw new Error(json.error);
    STATE.data = json;
    STATE.mode = "live";
    STATE.designPreviews = {};
    STATE.designForceIframe = {};
    toggleSettings(false);
    render();
    if (manual) showToast("Synced live from Renovation Master Trix");
  } catch (err) {
    document.getElementById("syncPill").textContent = "Sync Error";
    showToast(`Bridge sync failed: ${err.message}`, "err");
  }
}

document.addEventListener("keydown", ev => {
  if (ev.key === "Escape") {
    closeAddModal();
    closeMilestoneModal();
    closeVoModal();
  }
});

["addModal", "milestoneModal", "voModal"].forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener("click", ev => {
      if (ev.target === el) {
        if (id === "addModal") closeAddModal();
        else if (id === "milestoneModal") closeMilestoneModal();
        else closeVoModal();
      }
    });
  }
});

(function init() {
  if (location.hash.includes("bridge=")) {
    const p = new URLSearchParams(location.hash.slice(1));
    if (p.get("bridge") && p.get("token")) {
      localStorage.setItem(STORAGE_URL, p.get("bridge"));
      localStorage.setItem(STORAGE_TOKEN, p.get("token"));
      history.replaceState(null, "", location.pathname);
    }
  }
  if (localStorage.getItem(STORAGE_URL) && localStorage.getItem(STORAGE_TOKEN)) {
    syncLive(false);
  } else {
    render();
  }
})();
