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
    { Key: "Partner 1", Value: "Partner A", Category: "Project", "URL / Notes": "Co-owner 1 label" },
    { Key: "Partner 2", Value: "Partner B", Category: "Project", "URL / Notes": "Co-owner 2 label" },
    { Key: "Reno Start", Value: "2027-01-04", Category: "Project", "URL / Notes": "Kickoff date" },
    { Key: "Target Move-In", Value: "Q3 2027", Category: "Project", "URL / Notes": "" },
    { Key: "Current Stage", Value: "Design & 3D", Category: "Setting", "URL / Notes": "" },
    { Key: "00_Inbox", Value: "Mobile Drop Folder", Category: "Vault", "URL / Notes": "https://drive.google.com" },
    { Key: "3D Renderings", Value: "3D Folder", Category: "Vault", "URL / Notes": "https://drive.google.com" }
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
    { _row: 2, Type: "Selection", "Room / Zone": "Living & Foyer", Item: "Whole-House Flooring", "Contract Cap / Budget": "Offset via VO", "Selected Model / SKU": "Stone-Look Vinyl Series A", Vendor: "Flooring Co", "Price (S$)": 7500, "Dimensions / Cutout / Power Req": "950 sqft, no skirting", Status: "Ordered", "Warranty / Delivery": "Est. Feb 2027 install; $1k paid", "Doc / Manual Link": "", Notes: "Confirm transition strip at toilet kerbs" },
    { _row: 3, Type: "Appliance", "Room / Zone": "Kitchen", Item: "Induction Hob", "Contract Cap / Budget": "Purchased", "Selected Model / SKU": "Model IH-200", Vendor: "Retail Store", "Price (S$)": 850, "Dimensions / Cutout / Power Req": "Cutout 680x380mm; 20A dedicated isolator", Status: "Ordered", "Warranty / Delivery": "Paid • Hold for Carpentry", "Doc / Manual Link": "", Notes: "Share cutout sheet with carpenter" },
    { _row: 4, Type: "Selection", "Room / Zone": "Bathrooms", Item: "Floor & Wall Tiles", "Contract Cap / Budget": "$3.50 psf", "Selected Model / SKU": "300x600 Anti-slip R10 (Shortlist)", Vendor: "Studio Demo", "Price (S$)": 0, "Dimensions / Cutout / Power Req": "Rectified edge, matching grout", Status: "Shortlisted", "Warranty / Delivery": "Per ID contract", "Doc / Manual Link": "", Notes: "Finalize grout shade together" },
    { _row: 5, Type: "Smart Home", "Room / Zone": "Whole House", Item: "Smart Switches & Neutral Wire", "Contract Cap / Budget": "$1,500 est.", "Selected Model / SKU": "Zigbee Neutral Switches", Vendor: "DIY / Electrician", "Price (S$)": 1500, "Dimensions / Cutout / Power Req": "Neutral wire required at every switch box", Status: "Confirmed", "Warranty / Delivery": "Brief before hacking", "Doc / Manual Link": "", Notes: "Brief electrician during site walk" }
  ],
  openItems: [
    { _row: 2, Date: "2026-12-22", "Topic / Room": "Flooring VO", "Item / Question": "Confirm written VO credit for removing standard flooring from ID contract", Owner: "ID (Alex)", Status: "Waiting on ID", "Cost Impact (S$)": -6500, "Resolution / Next Step": "Get revised breakdown before Tranche 2", Priority: "High", "Last Chased": "2026-12-23" },
    { _row: 3, Date: "2026-12-24", "Topic / Room": "Design & 3D", "Item / Question": "Send master renovation schedule & 3D Render Rev 1 for Living & Kitchen", Owner: "ID (Alex)", Status: "Waiting on ID", "Cost Impact (S$)": 0, "Resolution / Next Step": "Review together once uploaded to 3D folder", Priority: "High", "Last Chased": "2026-12-26" },
    { _row: 4, Date: "2026-12-26", "Topic / Room": "Aircon", "Item / Question": "Compare final System 4 quotes & confirm 2-trip installation schedule", Owner: "Partner A", Status: "Open", "Cost Impact (S$)": 4500, "Resolution / Next Step": "Confirm copper pipe gauge & insulation class", Priority: "High", "Last Chased": "" },
    { _row: 5, Date: "2026-12-27", "Topic / Room": "Bathrooms", "Item / Question": "Pick shower screen frame finish (matte black vs brushed nickel)", Owner: "Partner A / Partner B", Status: "Open", "Cost Impact (S$)": 0, "Resolution / Next Step": "Discuss against shortlisted bathroom tiles", Priority: "Medium", "Last Chased": "" },
    { _row: 6, Date: "2026-12-27", "Topic / Room": "Kitchen", "Item / Question": "Confirm kitchen backsplash tone & under-cabinet lighting warmth", Owner: "Partner B", Status: "Open", "Cost Impact (S$)": 0, "Resolution / Next Step": "Check sample under warm 3000K light", Priority: "Medium", "Last Chased": "" }
  ],
  schedule: [
    { _row: 2, "Target Date": "2027-01-04", Stage: "Hacking", Type: "Milestone", Milestone: "Renovation Kickoff & Site Protection", Owner: "ID (Alex)", Status: "Confirmed", "Dependencies / Notes": "HDB permit posted; confirm master schedule from ID" },
    { _row: 3, "Target Date": "2027-01-08", Stage: "Wet Works", Type: "Handoff Gate", Milestone: "Electrical, Neutral Wire & Robot Vacuum Plumbing Walkthrough", Owner: "Partner A / Partner B", Status: "Planned", "Dependencies / Notes": "Must sign off before tiling & wet works close walls" },
    { _row: 4, "Target Date": "Est. Mid Jan 2027", Stage: "Wet Works", Type: "Handoff Gate", Milestone: "Aircon 1st-Trip Trunking & Piping", Owner: "Vendor", Status: "Waiting on ID", "Dependencies / Notes": "Schedule before false ceiling / box-up" },
    { _row: 5, "Target Date": "Est. Feb 2027", Stage: "Carpentry", Type: "Delivery", Milestone: "Whole-House Vinyl Flooring Installation", Owner: "Vendor", Status: "Planned", "Dependencies / Notes": "After wet works & first coat painting; before carpentry" },
    { _row: 6, "Target Date": "Est. Late Feb 2027", Stage: "Carpentry", Type: "Delivery", Milestone: "Kitchen & Laundry Appliances Delivery", Owner: "Partner A / Partner B", Status: "Planned", "Dependencies / Notes": "Coordinate hob cutout & cabinet clearances with carpenter" },
    { _row: 7, "Target Date": "Est. Mar 2027", Stage: "Handover", Type: "Handoff Gate", Milestone: "Defect Inspection & Tranche 4 (5%) Release", Owner: "Partner A / Partner B", Status: "Planned", "Dependencies / Notes": "Release final 5% only after snag list is cleared" }
  ],
  designFiles: []
};

let STATE = {
  mode: "unpaired", // unpaired | demo | live
  data: null,
  tab: "home",
  todoOwnerFilter: "ALL", // ALL | P1 | P2 | TOGETHER
  scheduleTypeFilter: "ALL",
  showDoneMilestones: true,
  designGroup: "ALL",
  selectedDesignId: null,
  roomFilter: "ALL",
  researchType: "ALL",
  researchQuery: "",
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

function getPartnerNames() {
  let p1 = String(getConfig("Partner 1", "")).trim();
  let p2 = String(getConfig("Partner 2", "")).trim();
  if (!p1 || !p2) {
    const open = (STATE.data && STATE.data.openItems) || [];
    for (const it of open) {
      const o = String(it.Owner || "").trim();
      const m = o.match(/^([A-Za-z0-9]{2,12})\s*[/&]\s*([A-Za-z0-9]{2,12})$/);
      if (m && !/^(me|owner|partner)$/i.test(m[1])) {
        p1 = p1 || m[1];
        p2 = p2 || m[2];
        break;
      }
    }
  }
  p1 = p1 || "Partner A";
  p2 = p2 || "Partner B";
  return { p1, p2, both: `${p1} / ${p2}` };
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

function classifyTodoOwner(ownerStr) {
  const { p1, p2 } = getPartnerNames();
  const raw = String(ownerStr || "").trim();
  const low = raw.toLowerCase();
  const hasP1 = low.includes(p1.toLowerCase());
  const hasP2 = low.includes(p2.toLowerCase());
  if ((hasP1 && hasP2) || /together|both|me\s*\/\s*partner|owner/i.test(low) || !raw) return "TOGETHER";
  if (hasP1) return "P1";
  if (hasP2) return "P2";
  return "OTHER";
}

function matchesTodoOwnerFilter(it, filter) {
  if (filter === "ALL") return true;
  const kind = classifyTodoOwner(it.Owner);
  if (filter === "TOGETHER") return kind === "TOGETHER";
  if (filter === "P1") return kind === "P1" || kind === "TOGETHER";
  if (filter === "P2") return kind === "P2" || kind === "TOGETHER";
  return true;
}

function ownerBadge(ownerStr) {
  const raw = String(ownerStr || "").trim() || "Together";
  const kind = classifyTodoOwner(raw);
  let cls = "bg-slate-800 text-slate-300 border-slate-700";
  if (kind === "P1") cls = "bg-sky-500/15 text-sky-300 border-sky-500/35";
  else if (kind === "P2") cls = "bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/35";
  else if (kind === "TOGETHER") cls = "bg-emerald-500/15 text-emerald-300 border-emerald-500/35";
  else if (/id|designer/i.test(raw) || isIdChaseItem({ Owner: raw })) cls = "bg-amber-500/15 text-amber-300 border-amber-500/35";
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
  if (/Fully Paid|Confirmed|Ordered|Installed|Done|VO Approved|Decided|Completed/i.test(s)) cls = "bg-emerald-500/15 text-emerald-300 border-emerald-500/35";
  else if (/Deposit Paid|Committed|Shortlisted|Planned/i.test(s)) cls = "bg-sky-500/15 text-sky-300 border-sky-500/35";
  else if (/Waiting|Researching|Quoted/i.test(s)) cls = "bg-amber-500/15 text-amber-300 border-amber-500/35";
  else if (/Open|Blocked|Delayed/i.test(s)) cls = "bg-rose-500/15 text-rose-300 border-rose-500/35";
  return `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border whitespace-nowrap ${cls}">${esc(s)}</span>`;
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
  const decRows = (STATE.data && STATE.data.decisions) || [];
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
    const tabs = [
      { id: "home",     icon: "🏠", short: "Home",     full: "Home", badge: activeOpen },
      { id: "schedule", icon: "📅", short: "Schedule", full: "Schedule" },
      { id: "design",   icon: "🎨", short: "Design",   full: "Design & 3D" },
      { id: "research", icon: "🔍", short: "Specs",    full: "Research" },
      { id: "budget",   icon: "💰", short: "Budget",   full: "Budget" },
      { id: "vault",    icon: "📁", short: "Vault",    full: "Vault" }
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
  const { p1, p2 } = getPartnerNames();
  const idLabel = getIdShortName();

  const allOpen = (STATE.data.openItems || []).slice();
  const myTodos = allOpen.filter(it => !isIdChaseItem(it)).sort((a, b) => Number(isDone(a)) - Number(isDone(b)) || priorityRank(a.Priority) - priorityRank(b.Priority));
  const idChase = allOpen.filter(it => isIdChaseItem(it)).sort((a, b) => Number(isDone(a)) - Number(isDone(b)) || priorityRank(a.Priority) - priorityRank(b.Priority));

  const ownerFilteredTodos = myTodos.filter(it => matchesTodoOwnerFilter(it, STATE.todoOwnerFilter));
  const visibleTodos = STATE.showCompletedTodos ? ownerFilteredTodos : ownerFilteredTodos.filter(it => !isDone(it));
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

  const ownerFilters = [
    { id: "ALL", label: "All" },
    { id: "P1", label: p1 },
    { id: "P2", label: p2 },
    { id: "TOGETHER", label: "Together" }
  ];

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
      <!-- Our To-Dos (Two-Person Friendly) -->
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-3 flex flex-col justify-between">
        <div class="space-y-3">
          <div class="flex items-start justify-between gap-2">
            <div>
              <h2 class="text-sm font-bold text-slate-100">Our To-Dos</h2>
              <p class="text-[11px] text-slate-400">${myTodos.filter(x => !isDone(x)).length} open items across ${esc(p1)} &amp; ${esc(p2)}</p>
            </div>
            <button type="button" onclick="STATE.showCompletedTodos=!STATE.showCompletedTodos;render()" class="min-h-[32px] px-2 py-1 rounded-lg text-[11px] text-slate-300 hover:text-white hover:bg-slate-800 whitespace-nowrap">${STATE.showCompletedTodos ? "Hide done" : "Show done"}</button>
          </div>
          <div class="flex flex-wrap gap-1.5" role="group" aria-label="Filter to-dos by owner">
            ${ownerFilters.map(f => `<button type="button" onclick="STATE.todoOwnerFilter='${f.id}';render()" class="min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${STATE.todoOwnerFilter === f.id ? "bg-sky-700 text-white" : "bg-slate-950 border border-slate-800 text-slate-300 hover:text-white"}">${esc(f.label)}</button>`).join("")}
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
                      ${ownerBadge(it.Owner)}
                      ${cost !== 0 ? `<span class="text-[11px] font-bold tabular-nums ${cost < 0 ? "text-emerald-400" : "text-amber-300"}">${cost > 0 ? "+" : ""}${fmtSGD(cost)}</span>` : ""}
                    </div>
                    ${priorityPill(it.Priority)}
                  </div>
                  <div class="text-xs sm:text-sm font-medium ${done ? "line-through text-slate-500" : "text-slate-100"}">${esc(it["Item / Question"])}</div>
                  ${it["Resolution / Next Step"] ? `<div class="text-[11px] text-slate-400">${esc(it["Resolution / Next Step"])}</div>` : ""}
                </div>
              </div>`;
            }).join("") : `<div class="p-4 rounded-xl bg-slate-950/50 border border-slate-800 text-xs text-slate-400 text-center">All caught up for this filter!</div>`}
          </div>
        </div>
        <button type="button" onclick="openAddModal('TOGETHER')" class="w-full min-h-[42px] mt-2 rounded-xl border border-dashed border-slate-700 hover:border-sky-500/60 hover:bg-slate-800/50 text-xs font-semibold text-slate-300 transition">+ Add To-Do</button>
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

    <!-- Upcoming Milestones & Deliveries Strip -->
    <section class="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2.5">
      <div class="flex items-center justify-between gap-2">
        <h2 class="text-xs font-bold uppercase tracking-wider text-slate-300">Upcoming Milestones &amp; Handoff Gates</h2>
        <button type="button" onclick="setTab('schedule')" class="min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-semibold text-sky-300 hover:bg-slate-800 transition">Full Schedule →</button>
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

function renderDesign() {
  const files = STATE.data.designFiles || [];
  const groups = ["ALL", "Floor Plan & Drawings", "3D Renders", "Site Photos", "Brief & General"];
  const filteredFiles = STATE.designGroup === "ALL" ? files : files.filter(f => f.group === STATE.designGroup);
  const currentFile = filteredFiles.find(f => f.id === STATE.selectedDesignId) || filteredFiles[0] || null;

  // Group decisions by real rooms; route unmatched cross-room open items to General / Cross-Room
  const decisions = STATE.data.decisions || [];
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
          <div class="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
            <iframe src="${esc(currentFile.previewUrl)}" class="rc-preview-frame" allow="autoplay" title="${esc(currentFile.name)}"></iframe>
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
              <button type="button" onclick="openAddModal('TOGETHER', '${esc(room === "General / Cross-Room" ? "" : room)}')" class="w-full min-h-[38px] py-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-sky-300 transition">+ Add Discussion Note for ${esc(room)}</button>
            </article>`;
          }).join("")}
        </div>
      </div>
    </section>
  `;
}

/* ---------- Tab 4: Research & Specs ---------- */

function renderResearchCards() {
  const q = STATE.researchQuery.trim().toLowerCase();
  const items = (STATE.data.decisions || []).filter(d => {
    if (STATE.researchType !== "ALL" && d.Type !== STATE.researchType) return false;
    if (q && !`${d.Item} ${d["Room / Zone"]} ${d["Selected Model / SKU"]} ${d["Dimensions / Cutout / Power Req"]} ${d["Warranty / Delivery"]} ${d.Notes}`.toLowerCase().includes(q)) return false;
    return true;
  });

  if (!items.length) {
    return `<div class="md:col-span-2 p-6 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-400 text-center">No specs match "${esc(STATE.researchQuery)}".</div>`;
  }

  return items.map(d => `
    <article class="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-2.5 flex flex-col justify-between">
      <div class="space-y-2">
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="text-[11px] font-semibold text-sky-400 uppercase tracking-wider">${esc(d.Type)} • ${esc(d["Room / Zone"])}</div>
            <h3 class="text-sm font-bold text-slate-100 mt-0.5">${esc(d.Item)}</h3>
          </div>
          ${statusPill(d.Status)}
        </div>
        <div class="text-xs text-slate-200 font-medium">${esc(d["Selected Model / SKU"])}</div>
        <div class="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs space-y-1">
          <div class="text-[10px] font-semibold uppercase tracking-wider text-amber-300">Dimensions / Cutout / Site Req</div>
          <div class="text-slate-200">${esc(d["Dimensions / Cutout / Power Req"] || "—")}</div>
        </div>
        ${d["Warranty / Delivery"] ? `<div class="text-[11px] text-sky-300/90 flex items-center gap-1.5"><span aria-hidden="true">🚚</span><span><strong>Delivery / Warranty:</strong> ${esc(d["Warranty / Delivery"])}</span></div>` : ""}
        ${d.Notes ? `<div class="text-xs text-slate-400">${esc(d.Notes)}</div>` : ""}
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800 text-xs">
        <div class="text-slate-400">
          ${Number(d["Price (S$)"]) > 0 ? `<strong class="text-slate-100 tabular-nums">${fmtSGD(d["Price (S$)"])}</strong> • ` : ""}${esc(d["Contract Cap / Budget"])}
        </div>
        ${d["Doc / Manual Link"] ? `<a href="${esc(d["Doc / Manual Link"])}" target="_blank" rel="noopener" class="min-h-[34px] inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sky-300">📐 Research / Spec ↗</a>` : ""}
      </div>
    </article>
  `).join("");
}

function updateResearchList() {
  const el = document.getElementById("researchList");
  if (el) el.innerHTML = renderResearchCards();
}

function renderResearch() {
  const types = ["ALL", "Selection", "Appliance", "Smart Home"];
  return `
    <section class="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
      <div class="flex flex-wrap items-center gap-2">
        <input id="researchSearch" type="search" value="${esc(STATE.researchQuery)}" oninput="STATE.researchQuery=this.value;updateResearchList()" placeholder="Search aircon, tiles, lock, cutout dimensions..." class="flex-1 min-w-[200px] min-h-[40px] bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-100" />
        <div class="flex flex-wrap gap-1.5">
          ${types.map(t => `<button type="button" onclick="STATE.researchType='${t}';render()" class="min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition ${STATE.researchType === t ? "bg-sky-700 text-white" : "bg-slate-950 border border-slate-800 text-slate-300 hover:text-white"}">${t === "ALL" ? "All" : t}</button>`).join("")}
        </div>
      </div>
    </section>

    <section id="researchList" class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
      ${renderResearchCards()}
    </section>
  `;
}

/* ---------- Tab 5: Budget (Honest Cashflow & VO Exposure) ---------- */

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
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-1">
        <div class="text-[11px] font-medium text-slate-400 uppercase tracking-wider">${pendingVO < 0 ? "Pending VO Credit" : "VO Credit"}</div>
        <div class="text-xl sm:text-2xl font-bold text-amber-300 tabular-nums">${fmtSGD(totalVO)}</div>
        <div class="text-xs text-slate-400">${pendingVO < 0 ? "Awaiting written ID VO" : "Confirmed deductions"}</div>
      </div>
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
  const { p1, p2, both } = getPartnerNames();
  const idLabel = getIdShortName();
  const sel = document.getElementById(selectId);
  const opts = [
    { value: both, label: `${both} (Together)` },
    { value: p1, label: p1 },
    { value: p2, label: p2 },
    { value: idLabel === "ID" ? "ID" : idLabel, label: `${idLabel} (ID Chase)` },
    { value: "Vendor", label: "Vendor" }
  ];
  sel.innerHTML = opts.map(o => `<option value="${esc(o.value)}">${esc(o.label)}</option>`).join("");
  if (defaultVal === "ID") sel.value = opts[3].value;
  else if (defaultVal === "TOGETHER" || defaultVal === "Owner") sel.value = opts[0].value;
  else if (opts.some(o => o.value === defaultVal)) sel.value = defaultVal;
}

function openAddModal(defaultOwner = "TOGETHER", prefillTopic = "") {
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
  populateOwnerSelect("mOwner", "ID");
  document.getElementById("btnMilestoneSubmit").textContent = STATE.mode === "live" ? "Save to Trix" : "Save (Demo)";
  document.getElementById("milestoneModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
  document.getElementById("mDate").focus();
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
  const targetDate = document.getElementById("mDate").value.trim();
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
    showToast(res.demo ? "Milestone added (Demo Mode)" : "Milestone saved to Trix!");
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
  toggleSettings(false);
  render();
}

function loadDemoMode() {
  STATE.mode = "demo";
  STATE.data = structuredClone(DEMO_PAYLOAD);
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
  }
});

["addModal", "milestoneModal"].forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener("click", ev => {
      if (ev.target === el) {
        if (id === "addModal") closeAddModal();
        else closeMilestoneModal();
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
