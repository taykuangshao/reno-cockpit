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
    { Key: "Target Handover", Value: "2027-03-18", Category: "Project", "URL / Notes": "10-week schedule target" },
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
    { _row: 2, "Target Date": "2026-12-23", Stage: "Pre-Reno", Type: "Milestone", Milestone: "HDB Renovation Permit Approved", Owner: "ID (Alex)", Status: "Done", "Dependencies / Notes": "Permit posted; cleared for kickoff" },
    { _row: 3, "Target Date": "2027-01-04", Stage: "Hacking", Type: "Milestone", Milestone: "Hacking, Site Protection & Haulage (Kickoff)", Owner: "ID (Alex)", Status: "Confirmed", "Dependencies / Notes": "Commencement date; confirm Aircon Trip 1 timing" },
    { _row: 4, "Target Date": "2027-01-07", Stage: "Wet Works", Type: "Handoff Gate", Milestone: "Concealed Plumbing & Aircon Trip 1 (Masonry Prep)", Owner: "ID (Alex)", Status: "Planned", "Dependencies / Notes": "Homeowner note: confirm concealed plumbing & bathroom condenser drain before tiling" },
    { _row: 5, "Target Date": "2027-01-20", Stage: "Design & 3D", Type: "Handoff Gate", Milestone: "Finalise Carpentry Design & Laminates", Owner: "Us", Status: "Planned", "Dependencies / Notes": "Cutoff 1 wk before measurement; unlocks updated 3D renders" },
    { _row: 6, "Target Date": "2027-01-22", Stage: "Wet Works", Type: "Handoff Gate", Milestone: "Electrical Prep & Aircon Trip 2 (Main Rough-In)", Owner: "ID (Alex)", Status: "Planned", "Dependencies / Notes": "Homeowner note: confirm lights, powerpoints, neutral wire & LAN points before ceiling" },
    { _row: 7, "Target Date": "2027-02-05", Stage: "Carpentry", Type: "Delivery", Milestone: "Whole-House Vinyl Flooring Installation", Owner: "Vendor", Status: "Needs Check", "Dependencies / Notes": "[HOLIDAY CLASH: Public Holiday Eve] Direct vinyl vendor; confirm operating hours before holiday" },
    { _row: 8, "Target Date": "2027-02-25", Stage: "Carpentry", Type: "Delivery", Milestone: "Carpentry Installation (10 Days) + Built-In Appliances", Owner: "ID (Alex)", Status: "Planned", "Dependencies / Notes": "Homeowner note: deliver hood, induction hob & kitchen sink on site" },
    { _row: 9, "Target Date": "2027-03-10", Stage: "Carpentry", Type: "Milestone", Milestone: "Countertop & Backsplash Installation", Owner: "ID (Alex)", Status: "Needs Check", "Dependencies / Notes": "[HOLIDAY CLASH: Public Holiday] HDB restricts noisy works on PH — confirm alternate date" },
    { _row: 10, "Target Date": "2027-03-15", Stage: "Handover", Type: "Delivery", Milestone: "Lights & Powerpoints Fit-Out", Owner: "ID (Alex)", Status: "Needs Check", "Dependencies / Notes": "[DATE ORDER CHECK] Confirm install sequence with ID; Homeowner note: deliver lights & smart switches before this date" },
    { _row: 11, "Target Date": "2027-03-17", Stage: "Handover", Type: "Delivery", Milestone: "Final Cleaning (Chemical + General)", Owner: "ID (Alex)", Status: "Planned", "Dependencies / Notes": "Homeowner note: moving & large appliances (fridge, washer, TV) may commence after this date" },
    { _row: 12, "Target Date": "2027-03-18", Stage: "Handover", Type: "Handoff Gate", Milestone: "Rectification & Handover (Tranche 4 — 5%)", Owner: "Us", Status: "Planned", "Dependencies / Notes": "Release final 5% only after defect/snag list is cleared" }
  ],
  electrical: [
    { _row: 2, "Room / Zone": "Foyer & Entry", Category: "LAN / Network", "Point / Item": "Cat6 LAN Run #1 (Modem to Main Router)", Qty: 1, "New vs Reuse": "Check Reuse", "Control / Spec": "Concealed Cat6 + RJ45 wall plates", "Placement / Route": "Foyer FTP / DB Box -> Living TV Console", "Smart / Fixture Type": "Concealed Cat6", "Unit Rate (S$)": 210, "Est. Total (S$)": 210, Status: "To Confirm on Site", Notes: "Check existing DB patch panel first" },
    { _row: 3, "Room / Zone": "Master Bedroom", Category: "LAN / Network", "Point / Item": "Cat6 LAN Run #2 (Wired 2nd Mesh Backhaul)", Qty: 1, "New vs Reuse": "Check Reuse", "Control / Spec": "Point-to-point concealed Cat6", "Placement / Route": "Living TV Console -> Master BR Entry Wall", "Smart / Fixture Type": "Concealed Cat6", "Unit Rate (S$)": 210, "Est. Total (S$)": 210, Status: "To Confirm on Site", Notes: "Bypasses concrete shelter for full-speed Wi-Fi" },
    { _row: 4, "Room / Zone": "Foyer & Entry", Category: "Switches", "Point / Item": "Foyer Entry Switch Plate (3-Gang)", Qty: 3, "New vs Reuse": "Owner Supply", "Control / Spec": "G1: Foyer Light | G2: Curved Cove LED | G3: Living Main", "Placement / Route": "Main entry wall (deep >=47mm 86mm box)", "Smart / Fixture Type": "Smart Neutral (Decoupled)", "Unit Rate (S$)": 0, "Est. Total (S$)": 0, Status: "Starter Draft", Notes: "Neutral wire + offline relay-fallback" },
    { _row: 5, "Room / Zone": "Kitchen & Pantry", Category: "Switches", "Point / Item": "Kitchen & Pantry Switch Plate (3-Gang)", Qty: 3, "New vs Reuse": "Owner Supply", "Control / Spec": "G1: Pantry Light | G2: Kitchen Main | G3: Under-Cabinet LED", "Placement / Route": "Kitchen entrance wall", "Smart / Fixture Type": "Smart Neutral (ON/OFF)", "Unit Rate (S$)": 0, "Est. Total (S$)": 0, Status: "Starter Draft", Notes: "Neutral wire + deep box" },
    { _row: 6, "Room / Zone": "Master Bedroom", Category: "Switches", "Point / Item": "Master BR Bedside Smart Switch (2-Gang, Power-Only)", Qty: 2, "New vs Reuse": "New", "Control / Spec": "G1: MBR Lights Out | G2: Goodnight Scene", "Placement / Route": "Bedside wall (Live+Neutral only, no load wire)", "Smart / Fixture Type": "Smart Neutral (Wireless Scene)", "Unit Rate (S$)": 120, "Est. Total (S$)": 240, Status: "To Confirm on Site", Notes: "Zero coin batteries; skips physical 2-way wiring" },
    { _row: 7, "Room / Zone": "Common Bathroom", Category: "Switches", "Point / Item": "Common Bath Switch Plate (2-Gang)", Qty: 2, "New vs Reuse": "Owner Supply", "Control / Spec": "G1: Bath Ceiling Light | G2: Window Vent Fan", "Placement / Route": "Corridor wall outside Common Bath", "Smart / Fixture Type": "Smart Neutral (ON/OFF)", "Unit Rate (S$)": 0, "Est. Total (S$)": 0, Status: "Starter Draft", Notes: "Independent fan gang for 15-min auto shutoff" },
    { _row: 8, "Room / Zone": "Living Room", Category: "Lighting", "Point / Item": "Curved Ceiling COB LED Strip (<10m)", Qty: 1, "New vs Reuse": "New", "Control / Spec": "Smart Zigbee CCT strip + accessible driver", "Placement / Route": "Curved false ceiling ribbon", "Smart / Fixture Type": "Smart Zigbee CCT (Buy Smart)", "Unit Rate (S$)": 200, "Est. Total (S$)": 200, Status: "To Confirm on Site", Notes: "Keep driver in accessible pocket" },
    { _row: 9, "Room / Zone": "Kitchen & Pantry", Category: "Lighting", "Point / Item": "Kitchen Main + Under-Cabinet 4000K LEDs", Qty: 2, "New vs Reuse": "New", "Control / Spec": "Fixed 4000K single-colour (NO 3-tone cycling)", "Placement / Route": "Kitchen ceiling + upper cabinet underside", "Smart / Fixture Type": "Dumb 4000K Fixed (Voucher Eligible)", "Unit Rate (S$)": 120, "Est. Total (S$)": 240, Status: "Starter Draft", Notes: "Spend lighting voucher here" },
    { _row: 10, "Room / Zone": "Living Room", Category: "Power 13A", "Point / Item": "TV Console Power Bank (3x Double = 6 Outlets)", Qty: 3, "New vs Reuse": "New", "Control / Spec": "3x Concealed 13A double sockets", "Placement / Route": "Inside TV console (TV, Router, Smart Hub, Switch)", "Smart / Fixture Type": "Concealed 13A Double", "Unit Rate (S$)": 130, "Est. Total (S$)": 390, Status: "Confirmed", Notes: "" },
    { _row: 11, "Room / Zone": "Master Bedroom", Category: "Power 13A", "Point / Item": "Curtain Motor 13A Socket", Qty: 1, "New vs Reuse": "New", "Control / Spec": "Concealed high-corner 13A socket", "Placement / Route": "Window top corner (motor side, clear of bed)", "Smart / Fixture Type": "Concealed 13A Single", "Unit Rate (S$)": 120, "Est. Total (S$)": 120, Status: "To Confirm on Site", Notes: "" },
    { _row: 12, "Room / Zone": "Kitchen & Pantry", Category: "Heavy 20A / Aircon", "Point / Item": "Induction Hob Dedicated 20A Isolator", Qty: 1, "New vs Reuse": "New", "Control / Spec": "20A DP isolator (cutout 680x380mm)", "Placement / Route": "Hob backsplash", "Smart / Fixture Type": "Heavy 20A DP Isolator", "Unit Rate (S$)": 180, "Est. Total (S$)": 180, Status: "Confirmed", Notes: "" },
    { _row: 13, "Room / Zone": "Whole House / DB", Category: "Heavy 20A / Aircon", "Point / Item": "Neutral Wire Pull + Deep (>=35mm) Switch Boxes", Qty: 1, "New vs Reuse": "New", "Control / Spec": "Blue Neutral wire to every switch backbox", "Placement / Route": "Whole flat wall switches", "Smart / Fixture Type": "Smart-Ready Wiring Lot", "Unit Rate (S$)": 200, "Est. Total (S$)": 200, Status: "To Confirm on Site", Notes: "Verify before plastering" }
  ],
  smartBom: [
    { _row: 2, Stage: "Stage A: Fit-Out (2-3 wks before)", System: "Switches", "Item / Model": "Smart Neutral Wall Switches (1/2/3-Gang)", Qty: "10 pcs", Protocol: "Zigbee (Neutral)", "Est. Cost (S$)": 500, "GC Voucher?": "No", Status: "Planned", "Where to Buy / Notes": "Confirm offline relay-fallback; exact gang count synced from Switches tab" },
    { _row: 3, Stage: "Stage A: Fit-Out (2-3 wks before)", System: "Lighting", "Item / Model": "Smart Zigbee CCT Mood Lights + Cove COB Strip", Qty: "1 lot", Protocol: "Zigbee (CCT)", "Est. Cost (S$)": 550, "GC Voucher?": "Casings", Status: "Planned", "Where to Buy / Notes": "Require Power Loss Recovery ON; use lighting voucher for casings & utility LEDs" },
    { _row: 4, Stage: "Stage A: Fit-Out (2-3 wks before)", System: "Curtains", "Item / Model": "Motorised Zigbee Curtain Tracks (Living + MBR)", Qty: "2 sets", Protocol: "Zigbee", "Est. Cost (S$)": 800, "GC Voucher?": "No", Status: "Planned", "Where to Buy / Notes": "Motor top-up on blackout track (excl. fabric)" },
    { _row: 5, Stage: "Stage B: Move-In Week", System: "Hub", "Item / Model": "Local Smart Home Hub + Zigbee USB Coordinator", Qty: "1 set", Protocol: "Zigbee / Local", "Est. Cost (S$)": 210, "GC Voucher?": "No", Status: "Planned", "Where to Buy / Notes": "Sits inside TV console wired to router" },
    { _row: 6, Stage: "Stage B: Move-In Week", System: "Network", "Item / Model": "2-Node Wi-Fi 6E Mesh + 5-Port Gigabit Switch", Qty: "1 set", Protocol: "Wired Cat6 / Wi-Fi 6E", "Est. Cost (S$)": 310, "GC Voucher?": "No", Status: "Planned", "Where to Buy / Notes": "Main node at TV console + wired 2nd node in Master BR" },
    { _row: 7, Stage: "Stage B: Move-In Week", System: "Aircon", "Item / Model": "Flashed Wi-Fi Aircon Control Dongles (4 FCUs)", Qty: "4 pcs", Protocol: "Wi-Fi / Local", "Est. Cost (S$)": 110, "GC Voucher?": "No", Status: "Planned", "Where to Buy / Notes": "Direct plug-in for true 2-way local temperature sync" },
    { _row: 8, Stage: "Optional Later", System: "Presence", "Item / Model": "mmWave Presence Sensors (Toilets / Corridor)", Qty: "TBD", Protocol: "Zigbee", "Est. Cost (S$)": 70, "GC Voucher?": "No", Status: "Optional", "Where to Buy / Notes": "Add anytime later for hands-free toilet lighting" }
  ],
  capabilities: { nativePreview: true, electricalPlan: true, smartBom: true },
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
      id: "demo-elec-doc",
      name: "01_Sample_Electrical_&_Smart_Home_Plan",
      group: "Electrical & Briefs",
      mime: "application/vnd.google-apps.document",
      modified: "2026-12-30",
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
  "demo-elec-doc": {
    ok: true,
    kind: "doc",
    name: "01_Sample_Electrical_&_Smart_Home_Plan",
    modified: "2026-12-30",
    viewUrl: "https://docs.google.com",
    truncated: false,
    blocks: [
      { type: "h1", text: "Sample Electrical & Smart Home Briefing" },
      { type: "p", text: "Pinned directly from Workstreams so you can review electrical rules alongside room cards during site walks." },
      { type: "h2", text: "Storage Water Heater (Contactor Spec)" },
      { type: "li", level: 0, text: "Wire storage heater through a 25A/40A 2-pole hum-free DIN-rail contactor in the DB box." },
      { type: "li", level: 0, text: "Trigger the contactor coil using a standard neutral smart wall switch (milliamps only — avoids 20A relay burnout)." },
      { type: "li", level: 0, text: "Keep a simple dumb 20A DP isolator near the heater for safe servicing." }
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

const STORAGE_PREPLASTER = "rc_preplaster_checks";

function loadPrePlasterChecks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_PREPLASTER) || "{}") || {};
  } catch (e) {
    return {};
  }
}

let STATE = {
  mode: "unpaired", // unpaired | demo | live
  data: null,
  tab: "home",
  scheduleTypeFilter: "ALL",
  showDoneMilestones: true,
  designMode: "room", // room | electrical
  designGroup: "ALL",
  selectedDesignId: "__interactive_map__",
  designPreviews: {},
  designForceIframe: {},
  roomFilter: "ALL",
  voFilter: "ALL",
  elecSubView: "bom", // bom (Smart Plan) | rooms | switches | lighting | lan
  elecCatFilter: "ALL",
  showPrePlasterChecklist: false,
  prePlasterChecks: loadPrePlasterChecks(),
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
  else if (/Fully Paid|Ordered|Delivered|Installed|Selected|Done|VO Approved|Decided|Completed|Preferred|Verified/i.test(s)) cls = "bg-emerald-500/15 text-emerald-300 border-emerald-500/35";
  else if (/Deposit Paid|Committed|Confirmed|Shortlisted|Planned|Benchmark/i.test(s)) cls = "bg-sky-500/15 text-sky-300 border-sky-500/35";
  else if (/Waiting|Researching|Quoted|To Confirm|Pending/i.test(s)) cls = "bg-amber-500/15 text-amber-300 border-amber-500/35";
  else if (/Open|Blocked|Delayed|Discussing|Needs Check/i.test(s)) cls = "bg-rose-500/15 text-rose-300 border-rose-500/35";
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

function sortScheduleRows(rows) {
  return rows
    .map((r, idx) => ({ r, idx, d: parseLocalDate(r["Target Date"]) }))
    .sort((a, b) => {
      if (a.d && b.d) {
        const diff = a.d.getTime() - b.d.getTime();
        return diff !== 0 ? diff : a.idx - b.idx;
      }
      if (a.d) return -1;
      if (b.d) return 1;
      return a.idx - b.idx;
    })
    .map(x => x.r);
}

function getScheduleRows() {
  const explicit = (STATE.data && Array.isArray(STATE.data.schedule) && STATE.data.schedule.length) ? STATE.data.schedule : null;
  if (explicit) return { rows: sortScheduleRows(explicit), derived: false };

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
  return { rows: sortScheduleRows(derived), derived: true };
}

function getScheduleHandoverDate(rows) {
  const cfg = String(getConfig("Target Handover", "")).trim();
  if (cfg) return cfg;
  const dated = (rows || []).map(r => r["Target Date"]).filter(d => parseLocalDate(d));
  return dated.length ? dated[dated.length - 1] : "";
}

function isScheduleNeedsCheck(m) {
  if (isDone(m)) return false;
  const st = String(m.Status || "");
  const notes = String(m["Dependencies / Notes"] || "");
  return /needs check|blocked|delayed/i.test(st) || /\[(HOLIDAY CLASH|DATE ORDER CHECK)/i.test(notes);
}

function isHomeownerPrepRow(m) {
  const owner = String(m.Owner || "").trim();
  const type = String(m.Type || "").trim();
  const notes = String(m["Dependencies / Notes"] || "");
  const ownerIsUs = owner !== "" && !/vendor/i.test(owner) && !isIdChaseItem({ Owner: owner, Status: "" });
  return ownerIsUs || type === "Delivery" || /homeowner note:|deliver\b|finalise|cutoff|release final/i.test(notes);
}

function parseScheduleNotes(rawNotes) {
  let rest = String(rawNotes || "").trim();
  const alerts = [];
  const flagRe = /\[((?:HOLIDAY CLASH|DATE ORDER CHECK)[^\]]*)\]/gi;
  rest = rest.replace(flagRe, (_, inner) => {
    alerts.push(inner.trim());
    return "";
  }).replace(/^\s*[;•-]\s*/, "").replace(/\s{2,}/g, " ").trim();

  let prepNote = "";
  const prepMatch = rest.match(/Homeowner note:\s*([^;]+(?:;[^;]+)?)/i);
  if (prepMatch) {
    prepNote = prepMatch[1].trim();
    rest = rest.replace(prepMatch[0], "").replace(/^\s*[;•-]\s*|\s*[;•-]\s*$/g, "").replace(/\s{2,}/g, " ").trim();
  }
  return { alerts, prepNote, body: rest };
}

function formatScheduleDateShort(dateStr) {
  const d = parseLocalDate(dateStr);
  if (!d) return String(dateStr || "TBD");
  return d.toLocaleDateString("en-SG", { weekday: "short", day: "numeric", month: "short" });
}

function formatScheduleMonth(dateStr) {
  const d = parseLocalDate(dateStr);
  if (!d) return "Unscheduled / TBD";
  return d.toLocaleDateString("en-SG", { month: "long", year: "numeric" });
}

function scheduleWeekLabel(dateStr, startStr) {
  const d = parseLocalDate(dateStr);
  const s = parseLocalDate(startStr);
  if (!d || !s) return "";
  const diffDays = Math.round((d - s) / 86400000);
  if (diffDays < 0) return "Pre-Reno";
  return `Wk ${Math.floor(diffDays / 7) + 1}`;
}

function scheduleStagePill(stage) {
  const s = String(stage || "").trim();
  if (!s) return "";
  let cls = "bg-slate-800/90 text-slate-300 border-slate-700/80";
  if (/pre-reno/i.test(s)) cls = "bg-slate-800 text-slate-300 border-slate-700";
  else if (/design/i.test(s)) cls = "bg-violet-500/15 text-violet-300 border-violet-500/30";
  else if (/hacking/i.test(s)) cls = "bg-orange-500/15 text-orange-300 border-orange-500/30";
  else if (/wet works/i.test(s)) cls = "bg-cyan-500/15 text-cyan-300 border-cyan-500/30";
  else if (/carpentry/i.test(s)) cls = "bg-amber-500/15 text-amber-300 border-amber-500/30";
  else if (/handover/i.test(s)) cls = "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
  return `<span class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold border whitespace-nowrap ${cls}">${esc(s)}</span>`;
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
  const targetHandover = getScheduleHandoverDate(sched.rows);
  const startDiff = daysUntil(renoStart);
  const handoverDiff = daysUntil(targetHandover);
  const startBadge = startDiff === null ? ""
    : startDiff > 0 ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-sky-500/15 border border-sky-500/35 text-sky-300">Starts in ${startDiff}d (${esc(formatScheduleDateShort(renoStart))})</span>`
    : startDiff === 0 ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 border border-emerald-500/35 text-emerald-300">Starts Today!</span>`
    : `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 border border-emerald-500/35 text-emerald-300">Day ${Math.abs(startDiff) + 1} of Reno</span>`;
  const handoverBadge = targetHandover && handoverDiff !== null
    ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-800 border border-slate-700 text-slate-300">Handover ${esc(formatScheduleDateShort(targetHandover))}${handoverDiff > 0 ? ` (${handoverDiff}d)` : handoverDiff === 0 ? " (Today)" : ""}</span>`
    : "";

  return `
    <!-- Stage Progress Bar -->
    <section class="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2 flex-wrap">
          <h2 class="text-xs font-semibold uppercase tracking-wider text-slate-400">Renovation Stage Progress</h2>
          ${startBadge}
          ${handoverBadge}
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
          ${upcoming.map(m => {
            const diff = daysUntil(m["Target Date"]);
            const wk = scheduleWeekLabel(m["Target Date"], renoStart);
            const cd = diff === null ? ""
              : diff < 0 ? `<span class="text-[10px] font-semibold text-rose-300">${Math.abs(diff)}d past</span>`
              : diff === 0 ? `<span class="text-[10px] font-semibold text-emerald-300">Today</span>`
              : `<span class="text-[10px] font-semibold text-sky-300">In ${diff}d</span>`;
            const flagged = isScheduleNeedsCheck(m);
            return `
              <button type="button" onclick="setTab('schedule')" class="text-left p-3 rounded-xl bg-slate-950/75 border ${flagged ? "border-rose-500/40" : "border-slate-800"} hover:border-slate-700 space-y-1 transition">
                <div class="flex flex-wrap items-center justify-between gap-1.5">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="text-[11px] font-bold text-sky-400 tabular-nums">${esc(formatScheduleDateShort(m["Target Date"]))}</span>
                    ${wk ? `<span class="text-[10px] font-semibold text-slate-400">${esc(wk)}</span>` : ""}
                    ${cd}
                  </div>
                  ${statusPill(m.Status || "Planned")}
                </div>
                <div class="text-xs font-semibold text-slate-100">${esc(m.Milestone)}</div>
                <div class="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400">
                  <span>${esc(m.Type || "Milestone")} • ${esc(m.Stage || "")}</span>
                  ${isHomeownerPrepRow(m) ? `<span class="px-1.5 py-0.5 rounded text-[9px] font-semibold bg-sky-500/15 border border-sky-500/30 text-sky-300">Your Prep</span>` : ""}
                </div>
              </button>
            `;
          }).join("")}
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

function setScheduleFilter(filterId) {
  STATE.scheduleTypeFilter = (STATE.scheduleTypeFilter === filterId && filterId !== "ALL") ? "ALL" : filterId;
  render();
}

function renderSchedule() {
  const { rows, derived } = getScheduleRows();
  const renoStart = getConfig("Reno Start", "");
  const targetHandover = getScheduleHandoverDate(rows);
  const targetMoveIn = getConfig("Target Move-In", "");

  const totalCount = rows.length;
  const doneCount = rows.filter(isDone).length;
  const openRows = rows.filter(m => !isDone(m));
  const prepOpenCount = openRows.filter(isHomeownerPrepRow).length;
  const checkOpenCount = openRows.filter(isScheduleNeedsCheck).length;
  const pctDone = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

  // Calendar span & elapsed timeline metrics
  const startDate = parseLocalDate(renoStart);
  const handoverDate = parseLocalDate(targetHandover);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let spanWeeksLabel = "";
  let elapsedPct = 0;
  let timelineStatus = "";
  if (startDate && handoverDate && handoverDate > startDate) {
    const totalDays = Math.max(1, Math.round((handoverDate - startDate) / 86400000));
    const weeks = Math.max(1, Math.round(totalDays / 7));
    spanWeeksLabel = `${weeks}-Week Schedule`;
    const daysFromStart = Math.round((today - startDate) / 86400000);
    const daysToHandover = Math.round((handoverDate - today) / 86400000);
    if (daysFromStart < 0) {
      elapsedPct = 0;
      timelineStatus = `Starts in ${Math.abs(daysFromStart)}d • ${daysToHandover}d to handover`;
    } else if (daysToHandover >= 0) {
      elapsedPct = Math.min(100, Math.round((daysFromStart / totalDays) * 100));
      timelineStatus = `Day ${daysFromStart + 1} of ${totalDays} • ${daysToHandover === 0 ? "Handover today" : `${daysToHandover}d to handover`}`;
    } else {
      elapsedPct = 100;
      timelineStatus = `Target handover passed ${Math.abs(daysToHandover)}d ago`;
    }
  } else if (targetHandover) {
    const dLeft = daysUntil(targetHandover);
    if (dLeft !== null) timelineStatus = dLeft >= 0 ? `${dLeft}d to handover` : `${Math.abs(dLeft)}d past handover`;
  }

  const countFor = (fn) => rows.filter(m => (STATE.showDoneMilestones || !isDone(m)) && fn(m)).length;
  const types = [
    { id: "ALL", label: "All", count: countFor(() => true) },
    { id: "YOUR_PREP", label: "Your Prep", count: countFor(isHomeownerPrepRow), accent: "sky" },
    { id: "NEEDS_CHECK", label: "Needs Check", count: countFor(isScheduleNeedsCheck), accent: "rose" },
    { id: "Handoff Gate", label: "Handoff Gates", count: countFor(m => String(m.Type || "Milestone") === "Handoff Gate") },
    { id: "Delivery", label: "Deliveries", count: countFor(m => String(m.Type || "Milestone") === "Delivery") },
    { id: "Milestone", label: "Milestones", count: countFor(m => String(m.Type || "Milestone") === "Milestone") },
    { id: "Tranche", label: "Tranches", count: countFor(m => String(m.Type || "Milestone") === "Tranche") }
  ].filter(t => t.id === "ALL" || t.id === "YOUR_PREP" || t.id === "Handoff Gate" || t.id === "Delivery" || t.id === "Milestone" || t.count > 0 || STATE.scheduleTypeFilter === t.id);

  const filtered = rows.filter(m => {
    if (!STATE.showDoneMilestones && isDone(m)) return false;
    if (STATE.scheduleTypeFilter === "ALL") return true;
    if (STATE.scheduleTypeFilter === "YOUR_PREP") return isHomeownerPrepRow(m);
    if (STATE.scheduleTypeFilter === "NEEDS_CHECK") return isScheduleNeedsCheck(m);
    return String(m.Type || "Milestone") === STATE.scheduleTypeFilter;
  });

  // Group chronologically by month while preserving sorted order
  const groups = [];
  const groupMap = {};
  filtered.forEach(m => {
    const key = formatScheduleMonth(m["Target Date"]);
    if (!groupMap[key]) {
      groupMap[key] = { label: key, items: [] };
      groups.push(groupMap[key]);
    }
    groupMap[key].items.push(m);
  });

  return `
    <section class="bg-slate-900 border border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
      <div class="flex flex-wrap items-start justify-between gap-2.5">
        <div class="min-w-0 space-y-0.5">
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-sm font-bold text-slate-100">Renovation Schedule &amp; Deliveries</h2>
            ${spanWeeksLabel ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-sky-500/15 border border-sky-500/35 text-sky-300">${esc(spanWeeksLabel)}</span>` : ""}
          </div>
          <p class="text-[11px] text-slate-400">
            ${renoStart ? `Kickoff: <strong class="text-slate-200">${esc(formatScheduleDateShort(renoStart))}</strong>` : "Kickoff date: set 'Reno Start' in Config"}
            ${targetHandover ? ` • Handover: <strong class="text-emerald-300">${esc(formatScheduleDateShort(targetHandover))}</strong>` : ""}
            ${targetMoveIn ? ` • Move-In: <strong class="text-slate-200">${esc(targetMoveIn)}</strong>` : ""}
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2 max-w-full min-w-0">
          <button type="button" onclick="STATE.showDoneMilestones=!STATE.showDoneMilestones;render()" class="min-h-[36px] px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-950 border border-slate-800 text-slate-300 hover:text-white transition">${STATE.showDoneMilestones ? `Hide done (${doneCount})` : `Show done (${doneCount})`}</button>
          <button type="button" onclick="openMilestoneModal()" class="min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-700 hover:bg-sky-600 text-white transition">+ Add Milestone</button>
        </div>
      </div>

      <!-- 10-Week Timeline Progress & Action Radar -->
      <div class="p-3.5 rounded-xl bg-slate-950/75 border border-slate-800 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
            <span class="font-bold text-slate-100 tabular-nums">${doneCount}/${totalCount} Done (${pctDone}%)</span>
            ${timelineStatus ? `<span class="text-[11px] text-slate-400">${esc(timelineStatus)}</span>` : ""}
          </div>
          <div class="flex flex-wrap items-center gap-1.5 max-w-full min-w-0">
            <button type="button" onclick="setScheduleFilter('YOUR_PREP')" class="min-h-[28px] px-2.5 py-0.5 rounded-full text-[11px] font-semibold border transition ${STATE.scheduleTypeFilter === "YOUR_PREP" ? "bg-sky-600 border-sky-400 text-white" : "bg-sky-500/10 border-sky-500/35 text-sky-300 hover:bg-sky-500/20"}">📋 ${prepOpenCount} Your Prep</button>
            ${checkOpenCount > 0 ? `<button type="button" onclick="setScheduleFilter('NEEDS_CHECK')" class="min-h-[28px] px-2.5 py-0.5 rounded-full text-[11px] font-semibold border transition ${STATE.scheduleTypeFilter === "NEEDS_CHECK" ? "bg-rose-600 border-rose-400 text-white" : "bg-rose-500/15 border-rose-500/40 text-rose-300 hover:bg-rose-500/25"}">⚠️ ${checkOpenCount} Need Check</button>` : ""}
          </div>
        </div>
        <div class="relative w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
          <div style="width:${pctDone}%" class="bg-emerald-500 h-full transition-all duration-300"></div>
          ${elapsedPct > 0 && elapsedPct < 100 ? `<div style="left:${elapsedPct}%" title="Today on schedule" class="absolute top-0 bottom-0 w-0.5 bg-sky-300"></div>` : ""}
        </div>
        ${renoStart && targetHandover ? `
          <div class="flex items-center justify-between text-[10px] text-slate-400 tabular-nums">
            <span>${esc(formatScheduleDateShort(renoStart))} (Wk 1)</span>
            <span>${esc(formatScheduleDateShort(targetHandover))} (Handover)</span>
          </div>
        ` : ""}
      </div>

      <!-- Filter Chips -->
      <div class="flex flex-wrap gap-1.5 max-w-full min-w-0">
        ${types.map(t => {
          const active = STATE.scheduleTypeFilter === t.id;
          let cls = active
            ? "bg-sky-700 text-white border-sky-500"
            : "bg-slate-950 border-slate-800 text-slate-300 hover:text-white";
          if (!active && t.accent === "rose" && t.count > 0) {
            cls = "bg-rose-500/10 border-rose-500/35 text-rose-300 hover:bg-rose-500/20";
          } else if (active && t.accent === "rose") {
            cls = "bg-rose-600 text-white border-rose-400";
          }
          return `<button type="button" onclick="STATE.scheduleTypeFilter='${t.id}';render()" class="min-h-[34px] px-2.5 py-1 rounded-lg border text-xs font-semibold transition inline-flex items-center gap-1.5 ${cls}"><span>${esc(t.label)}</span><span class="text-[10px] opacity-80 tabular-nums">${t.count}</span></button>`;
        }).join("")}
      </div>

      ${derived ? `
        <div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 leading-relaxed">
          Showing auto-derived dates from <strong>Budget</strong> and <strong>Specs</strong>. Add a <code>Schedule</code> tab to your Master Trix and redeploy <code>apps_script/Code.gs</code> to check off and add custom milestones directly here.
        </div>
      ` : ""}

      <!-- Month-Grouped Chronological Timeline -->
      <div class="space-y-5">
        ${groups.length ? groups.map(g => {
          const gCheck = g.items.filter(isScheduleNeedsCheck).length;
          const gPrep = g.items.filter(m => !isDone(m) && isHomeownerPrepRow(m)).length;
          return `
            <div class="space-y-2.5">
              <div class="flex flex-wrap items-center justify-between gap-2 pb-1 border-b border-slate-800/90">
                <div class="flex flex-wrap items-center gap-2 min-w-0">
                  <h3 class="text-xs font-bold uppercase tracking-wider text-slate-300">${esc(g.label)}</h3>
                  <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 tabular-nums">${g.items.length} ${g.items.length === 1 ? "item" : "items"}</span>
                </div>
                <div class="flex flex-wrap items-center gap-1.5 text-[10px]">
                  ${gPrep > 0 ? `<span class="px-2 py-0.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 font-semibold">${gPrep} your prep</span>` : ""}
                  ${gCheck > 0 ? `<span class="px-2 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/35 text-rose-300 font-semibold">${gCheck} need check</span>` : ""}
                </div>
              </div>
              <div class="space-y-2.5 sm:border-l-2 sm:border-slate-800/90 sm:pl-3.5">
                ${g.items.map(m => {
                  const done = isDone(m);
                  const canToggle = !derived && m._row > 0;
                  const diff = daysUntil(m["Target Date"]);
                  const wk = scheduleWeekLabel(m["Target Date"], renoStart);
                  const flagged = isScheduleNeedsCheck(m);
                  const isPrep = !done && isHomeownerPrepRow(m);
                  const parsed = parseScheduleNotes(m["Dependencies / Notes"]);
                  const countdown = !done && diff !== null
                    ? (diff < 0 ? `<span class="text-[10px] font-semibold text-rose-300">${Math.abs(diff)}d past target</span>`
                      : diff === 0 ? `<span class="text-[10px] font-semibold text-emerald-300">Today</span>`
                      : `<span class="text-[10px] font-semibold text-sky-300">In ${diff}d</span>`)
                    : "";
                  const cardTone = done
                    ? "bg-slate-950/45 border-slate-800/70 opacity-75"
                    : flagged
                      ? "bg-rose-950/15 border-rose-500/40"
                      : isPrep
                        ? "bg-slate-950/85 border-sky-500/30"
                        : "bg-slate-950/75 border-slate-800";
                  return `<div class="p-3.5 rounded-xl border flex items-start gap-2.5 sm:gap-3 ${cardTone}">
                    ${canToggle ? `
                      <button type="button" onclick="toggleMilestoneDone(${m._row})" aria-label="Toggle milestone done" class="w-8 h-8 -ml-1 -mt-0.5 rounded-lg flex items-center justify-center shrink-0 hover:bg-slate-800/70 transition">
                        <span class="w-5 h-5 rounded-md border flex items-center justify-center text-xs ${done ? "bg-emerald-600 border-emerald-500 text-white" : "border-slate-500"}">${done ? "✓" : ""}</span>
                      </button>
                    ` : `<span class="mt-1.5 w-2.5 h-2.5 rounded-full shrink-0 ${done ? "bg-emerald-400" : flagged ? "bg-rose-400" : "bg-sky-400"}"></span>`}
                    <div class="min-w-0 flex-1 space-y-1.5">
                      <div class="flex flex-wrap items-center justify-between gap-1.5">
                        <div class="flex flex-wrap items-center gap-1.5 min-w-0">
                          <span class="text-xs font-bold text-sky-400 tabular-nums">${esc(formatScheduleDateShort(m["Target Date"]))}</span>
                          ${wk ? `<span class="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-800/90 text-slate-300 tabular-nums">${esc(wk)}</span>` : ""}
                          ${countdown}
                          ${scheduleStagePill(m.Stage)}
                          <span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">${esc(m.Type || "Milestone")}</span>
                          ${isPrep ? `<span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-sky-500/15 border border-sky-500/35 text-sky-300">Your Prep</span>` : ""}
                        </div>
                        <div class="flex flex-wrap items-center gap-1.5">
                          ${m.Owner ? ownerBadge(m.Owner) : ""}
                          ${statusPill(m.Status || "Planned")}
                        </div>
                      </div>
                      <div class="text-xs sm:text-sm font-semibold break-words ${done ? "line-through text-slate-500" : "text-slate-100"}">${esc(m.Milestone)}</div>
                      ${parsed.alerts.length ? parsed.alerts.map(al => `
                        <div class="px-2.5 py-1.5 rounded-lg bg-rose-500/15 border border-rose-500/35 text-[11px] font-semibold text-rose-200 leading-snug break-words">⚠️ ${esc(al)}</div>
                      `).join("") : ""}
                      ${parsed.prepNote ? `
                        <div class="px-2.5 py-1.5 rounded-lg bg-sky-500/10 border border-sky-500/30 text-[11px] text-sky-200 leading-snug break-words"><span class="font-semibold text-sky-300">📋 Your prep:</span> ${esc(parsed.prepNote)}</div>
                      ` : ""}
                      ${parsed.body ? `<div class="text-[11px] text-slate-400 leading-relaxed break-words">${esc(parsed.body)}</div>` : ""}
                    </div>
                  </div>`;
                }).join("")}
              </div>
            </div>
          `;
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

const CANONICAL_ZONES = [
  { id: "Foyer & Entry", short: "Foyer" },
  { id: "Living Room", short: "Living" },
  { id: "Dining & Study", short: "Dining / Study" },
  { id: "Kitchen & Pantry", short: "Kitchen / Pantry" },
  { id: "Service Yard", short: "Service Yard" },
  { id: "Master Bedroom", short: "Master BR" },
  { id: "Master Bathroom", short: "Master Bath" },
  { id: "Common Bathroom", short: "Common Bath" },
  { id: "Bedroom 2", short: "Bedroom 2" },
  { id: "Whole House / DB", short: "Whole House" }
];

const DEFAULT_FLOOR_PLAN_MAP = {
  viewBox: "0 0 660 326",
  caption: "Sample 4-Room Interactive Map (add private 'Floor Plan Map' JSON in Config & Links for your exact unit)",
  rooms: [
    { id: "Master Bedroom", x: 16, y: 16, w: 160, h: 145, label: "Master BR" },
    { id: "Bedroom 2", x: 182, y: 16, w: 145, h: 145, label: "Bedroom 2" },
    { id: "Dining & Study", x: 333, y: 16, w: 145, h: 145, label: "Dining / Study" },
    { id: "Living Room", x: 484, y: 16, w: 160, h: 195, label: "Living Room" },
    { id: "Master Bathroom", x: 16, y: 167, w: 115, h: 72, label: "Master Bath" },
    { id: "Common Bathroom", x: 137, y: 167, w: 115, h: 72, label: "Common Bath" },
    { id: "Service Yard", x: 137, y: 245, w: 115, h: 65, label: "Service Yard" },
    { id: "Kitchen & Pantry", x: 258, y: 217, w: 220, h: 93, label: "Kitchen & Pantry" },
    { id: "Foyer & Entry", x: 484, y: 217, w: 160, h: 93, label: "Foyer & Entry" }
  ],
  refs: [
    { x: 258, y: 167, w: 220, h: 44, label: "Corridor / Shelter", dashed: true }
  ]
};

const PRE_PLASTER_GATES = [
  { id: "pp_neutral", text: "Neutral wire pulled into every wall light switch backbox" },
  { id: "pp_depth", text: "Switch backboxes >=35mm deep (47mm preferred for multi-gang / heavy)" },
  { id: "pp_heater", text: "Storage heater: 2-pole hum-free DIN contactor in DB box + dumb 20A DP isolator near tank" },
  { id: "pp_driver", text: "Cove / recessed LED strip drivers placed in accessible pockets (never sealed in plaster)" },
  { id: "pp_cat6", text: "Concealed Cat6 LAN runs continuity-tested before ceiling closes" },
  { id: "pp_curtain", text: "Curtain motor 13A sockets positioned clear of track brackets" }
];

function resolveRoomZones(rawStr) {
  const s = String(rawStr || "").trim().toLowerCase();
  if (!s) return ["Whole House / DB"];
  const hit = [];
  const add = z => { if (!hit.includes(z)) hit.push(z); };

  if (/foyer|main door|gate|entry|letterbox|mailbox/.test(s)) add("Foyer & Entry");
  if (/\bliving\b|\blr\b|tv console|curved ceiling|surround/.test(s)) add("Living Room");
  if (/dining|study|br3|bedroom 3|room 3/.test(s)) add("Dining & Study");
  if (/kitchen|pantry|hob|fridge|dishwasher|dispenser|oven/.test(s)) add("Kitchen & Pantry");
  if (/yard|\bsy\b|laundry|washer|dryer|storage heater|robot|vacuum/.test(s)) add("Service Yard");
  if (/master bed|\bmbr\b/.test(s)) add("Master Bedroom");
  if (/bedroom 2|\bbr2\b/.test(s)) add("Bedroom 2");
  if (/\bbedrooms\b/.test(s) && !/master|br2|br3/.test(s)) {
    add("Master Bedroom");
    add("Bedroom 2");
  }
  if (/master.*(bath|toilet|wc)|bath\s*1/.test(s)) add("Master Bathroom");
  if (/common.*(bath|toilet|wc)|bath\s*2/.test(s)) add("Common Bathroom");
  if (/(bath|toilet|wc)/.test(s) && !/master|common|bath\s*1|bath\s*2/.test(s)) {
    add("Master Bathroom");
    add("Common Bathroom");
  }
  if (/whole house|general|db box|smart home|aircon|3d|schedule|flooring|window|shelter|laminate/.test(s) && !hit.length) {
    add("Whole House / DB");
  }
  return hit.length ? hit : ["Whole House / DB"];
}

function getFloorPlanMapConfig() {
  const rows = (STATE.data && STATE.data.config) || [];
  const hit = rows.find(r => String(r.Key || "").trim().toLowerCase() === "floor plan map");
  const raw = hit ? String(hit.Value || hit["URL / Notes"] || "").trim() : "";
  if (raw && raw.startsWith("{")) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.rooms) && parsed.rooms.length) return parsed;
    } catch (e) {}
  }
  return DEFAULT_FLOOR_PLAN_MAP;
}

function getElectricalRows() {
  const explicit = (STATE.data && Array.isArray(STATE.data.electrical) && STATE.data.electrical.length) ? STATE.data.electrical : null;
  if (explicit) return { rows: explicit, derived: false };

  // Fallback before user adds an Electrical Plan tab: surface Smart Home & power-req items from Decisions & Specs
  const decisions = (STATE.data && STATE.data.decisions || []).filter(d => !isComparisonRow(d));
  const derived = [];
  decisions.forEach((d, idx) => {
    const type = String(d.Type || "");
    const req = String(d["Dimensions / Cutout / Power Req"] || "");
    const item = String(d.Item || "");
    const isElec = /smart home/i.test(type) || /13a|15a|20a|neutral|lan|cat6|power|socket|isolator|heater|switch|contactor/i.test(`${item} ${req}`);
    if (!isElec) return;
    let cat = "Power 13A";
    if (/20a|15a|heater|contactor|hob|isolator/i.test(`${item} ${req}`)) cat = "Heavy 20A / Contactor";
    else if (/lan|cat6|smart|neutral|lock|curtain|sensor/i.test(`${item} ${req} ${type}`)) cat = "Data / Smart";
    else if (/light|led|cove/i.test(`${item} ${req}`)) cat = "Lighting";
    derived.push({
      _row: -(100 + idx),
      "Room / Zone": d["Room / Zone"] || "Whole House / DB",
      Category: cat,
      "Point / Item": d.Item || "",
      Qty: 1,
      "Control / Spec": d["Selected Model / SKU"] || "",
      "Placement / Height": req || d.Notes || "",
      "Unit Rate (S$)": 0,
      "Est. Total (S$)": 0,
      Status: /confirmed|ordered/i.test(String(d.Status || "")) ? "Confirmed" : "To Confirm on Site",
      Notes: d.Notes || ""
    });
  });
  return { rows: derived, derived: true };
}

function buildWholeHouseMap() {
  const map = {};
  CANONICAL_ZONES.forEach(z => {
    map[z.id] = { id: z.id, short: z.short, elec: [], specs: [], open: [] };
  });

  const decisions = (STATE.data.decisions || []).filter(d => !isComparisonRow(d));
  const openItems = (STATE.data.openItems || []).filter(it => !isDone(it));
  const { rows: elecRows } = getElectricalRows();

  elecRows.forEach(e => {
    resolveRoomZones(e["Room / Zone"]).forEach(z => {
      if (map[z]) map[z].elec.push(e);
    });
  });
  decisions.forEach(d => {
    resolveRoomZones(d["Room / Zone"]).forEach(z => {
      if (map[z]) map[z].specs.push(d);
    });
  });
  openItems.forEach(it => {
    const zones = resolveRoomZones(`${it["Topic / Room"] || ""} ${it["Item / Question"] || ""}`);
    zones.forEach(z => {
      if (map[z]) map[z].open.push(it);
    });
  });

  return map;
}

function computeZoneStatus(zData) {
  const highOpen = zData.open.filter(o => /^high$/i.test(String(o.Priority || ""))).length;
  const toConfirm = zData.elec.filter(e => /to confirm/i.test(String(e.Status || ""))).length;
  const researching = zData.specs.filter(s => /researching|waiting|open/i.test(String(s.Status || ""))).length;

  if (highOpen > 0) {
    return {
      level: "action",
      dotCls: "bg-rose-400",
      svgDot: "#fb7185",
      badgeCls: "bg-rose-500/15 border-rose-500/35 text-rose-300",
      label: `${highOpen} High Blocker${highOpen > 1 ? "s" : ""}`
    };
  }
  if (zData.open.length > 0 || toConfirm > 0 || researching > 0) {
    const parts = [];
    if (zData.open.length) parts.push(`${zData.open.length} open`);
    if (toConfirm) parts.push(`${toConfirm} to confirm`);
    if (!parts.length && researching) parts.push(`${researching} researching`);
    return {
      level: "review",
      dotCls: "bg-amber-400",
      svgDot: "#fbbf24",
      badgeCls: "bg-amber-500/15 border-amber-500/35 text-amber-300",
      label: parts.join(" · ")
    };
  }
  return {
    level: "ready",
    dotCls: "bg-emerald-400",
    svgDot: "#34d399",
    badgeCls: "bg-emerald-500/15 border-emerald-500/35 text-emerald-300",
    label: "Ready"
  };
}

function selectDesignZone(zoneId) {
  STATE.roomFilter = STATE.roomFilter === zoneId ? "ALL" : zoneId;
  render();
}

function togglePrePlasterGate(id) {
  STATE.prePlasterChecks[id] = !STATE.prePlasterChecks[id];
  try { localStorage.setItem(STORAGE_PREPLASTER, JSON.stringify(STATE.prePlasterChecks)); } catch (e) {}
  render();
}

function renderInteractiveFloorPlan(zoneMap) {
  const cfg = getFloorPlanMapConfig();
  const refs = Array.isArray(cfg.refs) ? cfg.refs : [];
  const lines = Array.isArray(cfg.lines) ? cfg.lines : [];
  const labels = Array.isArray(cfg.labels) ? cfg.labels : [];

  return `
    <div class="p-3 sm:p-4 bg-slate-950 space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
        <span>${esc(cfg.caption || "Interactive Floor Plan — tap any room to filter electrical points, specs & open items")}</span>
        ${STATE.roomFilter !== "ALL" ? `<button type="button" onclick="STATE.roomFilter='ALL';render()" class="text-sky-300 font-semibold hover:underline">Show All Zones</button>` : ""}
      </div>
      <div class="w-full overflow-x-auto">
        <svg viewBox="${esc(cfg.viewBox || "0 0 660 326")}" class="w-full min-w-[440px] h-auto rounded-lg select-none" role="img" aria-label="Interactive flat floor plan">
          ${refs.map(ref => {
            const clickable = ref.zone ? `onclick="selectDesignZone('${esc(ref.zone)}')" style="cursor:pointer"` : "";
            const sw = ref.thick ? 3 : 1;
            const dash = ref.dashed ? `stroke-dasharray="4 3"` : "";
            return `
              <g ${clickable}>
                <rect x="${Number(ref.x)}" y="${Number(ref.y)}" width="${Number(ref.w)}" height="${Number(ref.h)}" rx="4" fill="${ref.thick ? "#0f172a" : "#020617"}" stroke="${ref.thick ? "#94a3b8" : "#334155"}" stroke-width="${sw}" ${dash} />
                <text x="${Number(ref.x) + Number(ref.w) / 2}" y="${Number(ref.y) + Number(ref.h) / 2 + 4}" text-anchor="middle" fill="#94a3b8" font-size="11" font-family="sans-serif" font-weight="${ref.thick ? "700" : "500"}">${esc(ref.label || "")}</text>
              </g>
            `;
          }).join("")}

          ${cfg.rooms.map(r => {
            const zData = zoneMap[r.id] || { elec: [], specs: [], open: [] };
            const st = computeZoneStatus(zData);
            const active = STATE.roomFilter === r.id;
            const ePts = zData.elec.reduce((s, e) => s + (Number(e.Qty || 1) || 1), 0);
            const sub = r.sub || (ePts || zData.open.length
              ? `${ePts ? `⚡${ePts}` : ""}${ePts && zData.open.length ? " · " : ""}${zData.open.length ? `💬${zData.open.length}` : ""}`
              : `${zData.specs.length} specs`);
            return `
              <g onclick="selectDesignZone('${esc(r.id)}')" style="cursor:pointer">
                <rect x="${Number(r.x)}" y="${Number(r.y)}" width="${Number(r.w)}" height="${Number(r.h)}" rx="6" fill="${active ? "#0c4a6e" : "#0f172a"}" stroke="${active ? "#38bdf8" : "#334155"}" stroke-width="${active ? 2.5 : 1.5}" />
                <circle cx="${Number(r.x) + Number(r.w) - 11}" cy="${Number(r.y) + 11}" r="4.5" fill="${st.svgDot}" />
                <text x="${Number(r.x) + Number(r.w) / 2}" y="${Number(r.y) + Number(r.h) / 2 - 3}" text-anchor="middle" fill="${active ? "#ffffff" : "#f1f5f9"}" font-size="12" font-family="sans-serif" font-weight="700">${esc(r.label || r.id)}</text>
                <text x="${Number(r.x) + Number(r.w) / 2}" y="${Number(r.y) + Number(r.h) / 2 + 13}" text-anchor="middle" fill="${active ? "#bae6fd" : "#94a3b8"}" font-size="11" font-family="sans-serif">${esc(sub)}</text>
              </g>
            `;
          }).join("")}

          ${lines.map(l => `
            <line x1="${Number(l.x1)}" y1="${Number(l.y1)}" x2="${Number(l.x2)}" y2="${Number(l.y2)}" stroke="${esc(l.color || "#38bdf8")}" stroke-width="${Number(l.width || 2.5)}" ${l.dashed ? `stroke-dasharray="6 4"` : ""} />
          `).join("")}

          ${labels.map(lb => `
            <text x="${Number(lb.x)}" y="${Number(lb.y)}" text-anchor="${esc(lb.anchor || "middle")}" fill="#94a3b8" font-size="11" font-family="sans-serif">${esc(lb.text || "")}</text>
          `).join("")}
        </svg>
      </div>
    </div>
  `;
}

function getSmartBomRows() {
  return (STATE.data && Array.isArray(STATE.data.smartBom)) ? STATE.data.smartBom : [];
}

function normElecCat(raw) {
  const s = String(raw || "").trim();
  if (/switch/i.test(s)) return "Switches";
  if (/light|led|cove/i.test(s)) return "Lighting";
  if (/lan|cat6|network|data/i.test(s)) return "LAN / Network";
  if (/20a|32a|15a|heavy|contactor|aircon|heater/i.test(s)) return "Heavy 20A / Aircon";
  return "Power 13A";
}

function newReuseBadge(val) {
  const s = String(val || "").trim();
  if (!s) return "";
  if (/reuse/i.test(s) && !/check/i.test(s)) {
    return `<span class="px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-semibold">${esc(s)}</span>`;
  }
  if (/check/i.test(s)) {
    return `<span class="px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[10px] font-semibold">${esc(s)}</span>`;
  }
  if (/deciding/i.test(s)) {
    return `<span class="px-1.5 py-0.5 rounded bg-purple-500/15 border border-purple-500/30 text-purple-300 text-[10px] font-semibold">${esc(s)}</span>`;
  }
  if (/owner/i.test(s)) {
    return `<span class="px-1.5 py-0.5 rounded bg-sky-500/15 border border-sky-500/30 text-sky-300 text-[10px] font-semibold">${esc(s)}</span>`;
  }
  return `<span class="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300 text-[10px] font-semibold">${esc(s)}</span>`;
}

function renderElecSwitchView(rows) {
  const switches = rows.filter(r => normElecCat(r.Category) === "Switches");
  const tally = { g1: 0, g2: 0, g3: 0, heater: 0, totalGangs: 0 };
  switches.forEach(s => {
    const label = `${s["Point / Item"] || ""} ${s["Smart / Fixture Type"] || ""}`;
    if (/heater|20a|contactor/i.test(label)) {
      tally.heater += 1;
      return;
    }
    const q = Number(s.Qty || 1) || 1;
    tally.totalGangs += q;
    if (q === 1) tally.g1 += 1;
    else if (q === 2) tally.g2 += 1;
    else tally.g3 += 1;
  });

  if (!switches.length) {
    return `<div class="p-6 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-400 text-center">No switch plates match this room filter.</div>`;
  }

  return `
    <div class="space-y-3">
      <!-- Auto-Tallied Switch Shopping Summary -->
      <div class="p-3.5 rounded-xl bg-sky-950/35 border border-sky-500/30 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="space-y-0.5">
          <div class="font-bold text-sky-200">Switch Plate Tally (Neutral + Deep &ge;35mm 86mm Boxes)</div>
          <div class="text-[11px] text-slate-300">Auto-counted from your Electrical Plan — update gang counts in Master Trix and this order list updates live.</div>
        </div>
        <div class="flex flex-wrap gap-1.5 tabular-nums">
          <span class="px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-100 font-semibold">${tally.g1}&times; 1-Gang</span>
          <span class="px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-100 font-semibold">${tally.g2}&times; 2-Gang</span>
          <span class="px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-100 font-semibold">${tally.g3}&times; 3-Gang</span>
          ${tally.heater ? `<span class="px-2 py-1 rounded-lg bg-purple-950/60 border border-purple-500/40 text-purple-200 font-semibold">${tally.heater}&times; Heater</span>` : ""}
        </div>
      </div>

      <!-- Switch Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${switches.map(s => {
          const gangs = Number(s.Qty || 1) || 1;
          const isHeater = /heater|20a|contactor/i.test(`${s["Point / Item"] || ""} ${s["Smart / Fixture Type"] || ""}`);
          const gangBadge = isHeater ? "Heater / 20A" : `${gangs}-Gang`;
          const specStr = String(s["Control / Spec"] || "");
          const buttons = specStr.split(/\s*[|·]\s*/).filter(Boolean);
          const placement = s["Placement / Route"] || s["Placement / Height"] || "";
          const modeStr = String(s["Smart / Fixture Type"] || "");
          const isDecoupled = /decoupled/i.test(modeStr);
          const isScene = /scene|wireless/i.test(modeStr);
          const modeCls = isDecoupled
            ? "bg-amber-500/15 border-amber-500/35 text-amber-300"
            : isScene
              ? "bg-purple-500/15 border-purple-500/35 text-purple-300"
              : "bg-slate-800 border-slate-700 text-slate-300";
          return `
            <div class="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs">
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                  <div class="text-[10px] font-semibold uppercase tracking-wider text-sky-400">${esc(s["Room / Zone"] || "")}</div>
                  <div class="font-bold text-slate-100">${esc(s["Point / Item"] || "")}</div>
                </div>
                <span class="shrink-0 px-2 py-0.5 rounded-md bg-sky-500/15 border border-sky-500/35 text-sky-200 font-bold text-[11px] tabular-nums">${esc(gangBadge)}</span>
              </div>
              ${placement ? `<div class="text-[11px] text-slate-300"><span class="text-slate-500">Wall:</span> ${esc(placement)}</div>` : ""}
              ${buttons.length ? `
                <div class="flex flex-wrap gap-1.5 pt-0.5">
                  ${buttons.map(b => `<span class="px-2 py-0.5 rounded bg-slate-900 border border-slate-700/80 text-[11px] text-slate-200">${esc(b)}</span>`).join("")}
                </div>
              ` : ""}
              <div class="flex flex-wrap items-center justify-between gap-1.5 pt-1 border-t border-slate-800/80">
                <div class="flex flex-wrap items-center gap-1.5">
                  ${modeStr ? `<span class="px-1.5 py-0.5 rounded border text-[10px] font-semibold ${modeCls}">${esc(modeStr)}</span>` : ""}
                  ${newReuseBadge(s["New vs Reuse"])}
                </div>
                ${statusPill(s.Status || "Starter Draft")}
              </div>
              ${s.Notes ? `<div class="text-[11px] text-slate-500">${esc(s.Notes)}</div>` : ""}
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function renderElecLightingView(rows) {
  const lights = rows.filter(r => normElecCat(r.Category) === "Lighting");
  const smartLights = lights.filter(r => /smart|zigbee|cct|dimmable/i.test(`${r["Smart / Fixture Type"] || ""} ${r["Control / Spec"] || ""}`));
  const dumbLights = lights.filter(r => !smartLights.includes(r));

  const renderGroup = (title, subtitle, accentCls, list) => `
    <div class="rounded-xl border border-slate-800 bg-slate-950/75 overflow-hidden">
      <div class="px-3.5 py-2.5 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div class="text-xs font-bold ${accentCls}">${title} (${list.length})</div>
          <div class="text-[11px] text-slate-400">${subtitle}</div>
        </div>
      </div>
      <div class="divide-y divide-slate-800/80">
        ${list.length ? list.map(r => {
          const placement = r["Placement / Route"] || r["Placement / Height"] || "";
          const fType = String(r["Smart / Fixture Type"] || "");
          const isVoucher = /voucher|gc/i.test(`${fType} ${r.Notes || ""}`);
          const cost = Number(r["Est. Total (S$)"] || 0);
          return `
            <div class="p-3 flex items-start justify-between gap-3 text-xs">
              <div class="min-w-0 flex-1 space-y-1">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="text-[10px] font-semibold uppercase tracking-wider text-sky-400">${esc(r["Room / Zone"] || "")}</span>
                  ${isVoucher ? `<span class="px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[10px] font-semibold">GC Voucher</span>` : ""}
                  ${newReuseBadge(r["New vs Reuse"])}
                </div>
                <div class="font-semibold text-slate-100">${Number(r.Qty || 1) > 1 ? `${Number(r.Qty)}&times; ` : ""}${esc(r["Point / Item"] || "")}</div>
                <div class="text-[11px] text-slate-300">${placement ? esc(placement) : ""}${r["Control / Spec"] ? ` • ${esc(r["Control / Spec"])}` : ""}</div>
                ${r.Notes ? `<div class="text-[11px] text-slate-500">${esc(r.Notes)}</div>` : ""}
              </div>
              <div class="flex flex-col items-end gap-1 shrink-0">
                ${statusPill(r.Status || "Starter Draft")}
                ${cost > 0 ? `<span class="text-[11px] text-slate-400 tabular-nums">${fmtSGD(cost)}</span>` : ""}
              </div>
            </div>
          `;
        }).join("") : `<div class="p-4 text-xs text-slate-500 text-center">No lights in this group for the selected room.</div>`}
      </div>
    </div>
  `;

  return `
    <div class="space-y-3">
      <!-- 2 Hard Lighting Rules -->
      <div class="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-100 space-y-1">
        <div class="font-bold text-amber-200">2 Hard Lighting Rules (Smart Home Safe)</div>
        <div class="text-[11px] text-amber-100/90 leading-relaxed">
          1. <strong>Zero 3-tone switch-cycling dumb LEDs</strong> — buy fixed single-colour <code>4000K</code> / <code>3000K</code> so lights never desync.<br/>
          2. <strong>Power Loss Recovery (ON) + Offline Relay-Fallback</strong> — required on all smart Zigbee bulbs/strips and decoupled switches.
        </div>
      </div>

      ${renderGroup("Smart Mood Zones (Zigbee CCT · Decoupled)", "Smooth dimming & warm-to-cool shifting — use lighting voucher on casings/fixtures", "text-amber-300", smartLights)}
      ${renderGroup("Utility Fixed Zones (Dumb 4000K / IP44 · ON/OFF)", "Spend your complimentary lighting voucher here first", "text-emerald-300", dumbLights)}
    </div>
  `;
}

function renderElecLanView(rows) {
  const lanRows = rows.filter(r => normElecCat(r.Category) === "LAN / Network");
  const tvPower = rows.filter(r => /tv console|modem|mesh|router/i.test(`${r["Point / Item"] || ""} ${r["Placement / Route"] || ""} ${r["Placement / Height"] || ""}`) && normElecCat(r.Category) !== "LAN / Network");

  return `
    <div class="space-y-3">
      <!-- Resale Flat Cat6 Check Banner -->
      <div class="p-3.5 rounded-xl bg-sky-950/40 border border-sky-500/30 text-xs text-sky-100 space-y-1">
        <div class="font-bold text-sky-200">Resale Flat Check: Inspect DB Box Patch Panel Before Paying S$210/Run</div>
        <div class="text-[11px] text-slate-300 leading-relaxed">
          Post-2013 HDB flats often have pre-wired Cat6/Cat5e conduits from the DB box to Living &amp; Bedrooms. Verify existing ports first to save S$210–S$420, and watch the electrician continuity-test every Cat6 cable before ceilings close.
        </div>
      </div>

      <!-- From -> To Cable Runs -->
      <div class="space-y-2.5">
        ${lanRows.length ? lanRows.map(r => {
          const routeRaw = String(r["Placement / Route"] || r["Placement / Height"] || "");
          const parts = routeRaw.split(/\s*(?:->|→)\s*/).filter(Boolean);
          const cost = Number(r["Est. Total (S$)"] || 0);
          return `
            <div class="p-3.5 rounded-xl bg-slate-950/85 border border-slate-800 space-y-2 text-xs">
              <div class="flex flex-wrap items-start justify-between gap-2">
                <div class="min-w-0">
                  <div class="font-bold text-slate-100">${esc(r["Point / Item"] || "")}</div>
                  <div class="text-[11px] text-slate-400">${esc(r["Control / Spec"] || "")}</div>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  ${newReuseBadge(r["New vs Reuse"])}
                  ${statusPill(r.Status || "To Confirm on Site")}
                </div>
              </div>
              ${parts.length >= 2 ? `
                <div class="flex flex-wrap items-center gap-2 p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs">
                  <span class="px-2 py-1 rounded bg-slate-800 text-slate-100 font-semibold">${esc(parts[0])}</span>
                  <span class="text-sky-400 font-bold">━━▶</span>
                  <span class="px-2 py-1 rounded bg-sky-900/60 border border-sky-500/40 text-sky-100 font-semibold">${esc(parts.slice(1).join(" → "))}</span>
                  ${cost > 0 ? `<span class="ml-auto text-[11px] text-slate-400 tabular-nums">Est. ${fmtSGD(cost)}</span>` : ""}
                </div>
              ` : `<div class="text-[11px] text-slate-300">${esc(routeRaw)}</div>`}
              ${r.Notes ? `<div class="text-[11px] text-slate-500">${esc(r.Notes)}</div>` : ""}
            </div>
          `;
        }).join("") : `<div class="p-6 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-400 text-center">No LAN runs match this room filter.</div>`}
      </div>

      <!-- Network Hub & Power Support -->
      ${tvPower.length ? `
        <div class="rounded-xl border border-slate-800 bg-slate-950/75 overflow-hidden">
          <div class="px-3.5 py-2 bg-slate-900/90 border-b border-slate-800 text-xs font-bold text-slate-200">Supporting Network &amp; Hub Power Points</div>
          <div class="divide-y divide-slate-800/80">
            ${tvPower.map(p => `
              <div class="p-3 flex items-start justify-between gap-2 text-xs">
                <div class="min-w-0">
                  <div class="font-semibold text-slate-100">${esc(p["Point / Item"] || "")}</div>
                  <div class="text-[11px] text-slate-400">${esc(p["Room / Zone"] || "")} • ${esc(p["Placement / Route"] || p["Placement / Height"] || "")}</div>
                </div>
                ${statusPill(p.Status || "Starter Draft")}
              </div>
            `).join("")}
          </div>
        </div>
      ` : ""}
    </div>
  `;
}

function renderElecSmartBomView() {
  const bom = getSmartBomRows();
  if (!bom.length) {
    return `
      <div class="p-5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 space-y-1.5">
        <div class="font-bold">Smart Home BOM tab not connected yet</div>
        <p class="text-[11px] leading-relaxed">Add a <code>Smart Home BOM</code> tab to Master Trix and deploy <code>apps_script/Code.gs</code> (v5) to display your 6-Pillar Smart Home Blueprint and phased Stage A / Stage B hardware list.</p>
      </div>
    `;
  }

  const pillarDefs = [
    { key: "hub", icon: "🧠", title: "1. Brain / Hub", match: /hub|controller|bridge/i },
    { key: "switches", icon: "🎛️", title: "2. Wall Switches", match: /switch/i },
    { key: "lighting", icon: "💡", title: "3. Lighting", match: /light/i },
    { key: "curtains", icon: "🪟", title: "4. Motorised Curtains", match: /curtain|blind/i },
    { key: "network", icon: "🌐", title: "5. Wi-Fi & Network", match: /network|wifi|mesh|router/i },
    { key: "aircon_access", icon: "❄️", title: "6. Aircon & Access", match: /aircon|access|lock|door/i }
  ];

  const pillars = pillarDefs.map(p => {
    const items = bom.filter(i => p.match.test(String(i.System || "")));
    const cost = items.reduce((s, i) => s + Number(i["Est. Cost (S$)"] || 0), 0);
    const hasStageA = items.some(i => /stage a|fit-out/i.test(String(i.Stage || "")));
    const hasStageB = items.some(i => /stage b|move-in/i.test(String(i.Stage || "")));
    const stageLabel = hasStageA && hasStageB ? "Fit-Out + Move-In" : hasStageA ? "Stage A: Fit-Out" : hasStageB ? "Stage B: Move-In" : "Optional";
    return { ...p, items, cost, stageLabel };
  }).filter(p => p.items.length > 0);

  const stages = [];
  const byStage = {};
  bom.forEach(item => {
    const st = String(item.Stage || "General").trim();
    if (!byStage[st]) {
      byStage[st] = [];
      stages.push(st);
    }
    byStage[st].push(item);
  });

  const coreTotal = bom.filter(i => !/optional/i.test(`${i.Stage || ""} ${i.Status || ""}`)).reduce((s, i) => s + Number(i["Est. Cost (S$)"] || 0), 0);

  return `
    <div class="space-y-4">
      <!-- Overall Smart Home Blueprint Header -->
      <div class="p-3.5 rounded-xl bg-sky-950/35 border border-sky-500/30 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="space-y-0.5">
          <div class="font-bold text-sky-200">Overall Smart Home Blueprint (Hardware &amp; Ecosystem)</div>
          <div class="text-[11px] text-slate-300">Start here to lock in what system &amp; hardware you're buying — then use <strong>By Room</strong>, <strong>Switches</strong>, <strong>Lighting</strong>, and <strong>LAN</strong> for physical placement.</div>
        </div>
        <div class="text-right tabular-nums shrink-0">
          <div class="text-[10px] uppercase tracking-wider text-slate-400">Est. Core Hardware</div>
          <div class="text-base font-bold text-sky-300">${fmtSGD(coreTotal)}</div>
        </div>
      </div>

      <!-- 6-Pillar Architecture Cards (Auto-derived from Smart Home BOM) -->
      ${pillars.length ? `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
          ${pillars.map(p => `
            <div class="p-3 rounded-xl bg-slate-950/85 border border-slate-800 flex flex-col justify-between gap-2 text-xs">
              <div class="space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-bold text-slate-100">${p.icon} ${esc(p.title)}</span>
                  <span class="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-[10px] text-slate-300 shrink-0">${esc(p.stageLabel)}</span>
                </div>
                <div class="space-y-1">
                  ${p.items.map(it => `
                    <div class="text-[11px] text-slate-200 leading-snug">
                      <span class="font-medium">${esc(it["Item / Model"] || "")}</span>${it.Qty ? ` <span class="text-slate-400">(${esc(it.Qty)})</span>` : ""}
                    </div>
                  `).join("")}
                </div>
              </div>
              <div class="flex items-center justify-between gap-2 pt-1.5 border-t border-slate-800/80 text-[11px]">
                <span class="text-sky-300 truncate">${esc(p.items.map(i => i.Protocol).filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).join(" · "))}</span>
                ${p.cost > 0 ? `<span class="text-slate-300 font-semibold tabular-nums shrink-0">~${fmtSGD(p.cost)}</span>` : ""}
              </div>
            </div>
          `).join("")}
        </div>
      ` : ""}

      <!-- Phased Stage A / Stage B Shopping List -->
      <div class="space-y-3 pt-1">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="font-bold text-slate-200">Phased Shopping List (When to Buy)</div>
          <span class="text-[11px] text-slate-400">Tap any status pill to cycle Planned → Shortlisted → Ordered → Installed</span>
        </div>

        ${stages.map(st => {
          const list = byStage[st];
          const sub = list.reduce((s, i) => s + Number(i["Est. Cost (S$)"] || 0), 0);
          return `
            <div class="rounded-xl border border-slate-800 bg-slate-950/75 overflow-hidden">
              <div class="px-3.5 py-2.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between gap-2 text-xs font-bold text-slate-100">
                <span>${esc(st)}</span>
                <span class="text-slate-300 tabular-nums">${fmtSGD(sub)}</span>
              </div>
              <div class="divide-y divide-slate-800/80">
                ${list.map(item => {
                  const cost = Number(item["Est. Cost (S$)"] || 0);
                  const voucher = String(item["GC Voucher?"] || "");
                  const showVoucher = voucher && !/^no$/i.test(voucher);
                  return `
                    <div class="p-3 flex items-start justify-between gap-3 text-xs">
                      <div class="min-w-0 flex-1 space-y-1">
                        <div class="flex flex-wrap items-center gap-1.5">
                          <span class="px-1.5 py-0.5 rounded bg-slate-800 text-sky-300 text-[10px] font-semibold">${esc(item.System || "Smart")}</span>
                          ${item.Protocol ? `<span class="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300 text-[10px]">${esc(item.Protocol)}</span>` : ""}
                          ${showVoucher ? `<span class="px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[10px] font-semibold">GC: ${esc(voucher)}</span>` : ""}
                        </div>
                        <div class="font-semibold text-slate-100">${esc(item["Item / Model"] || "")}${item.Qty ? ` <span class="text-slate-400 font-normal">(${esc(item.Qty)})</span>` : ""}</div>
                        ${item["Where to Buy / Notes"] ? `<div class="text-[11px] text-slate-400">${esc(item["Where to Buy / Notes"])}</div>` : ""}
                      </div>
                      <div class="flex flex-col items-end gap-1.5 shrink-0">
                        <button type="button" onclick="cycleSmartBomStatus(${item._row})" title="Tap to cycle status" class="hover:opacity-85 transition">${statusPill(item.Status || "Planned")}</button>
                        ${cost > 0 ? `<span class="text-[11px] text-slate-300 font-semibold tabular-nums">~${fmtSGD(cost)}</span>` : ""}
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function renderElectricalWalkthrough(zoneMap) {
  const { rows, derived } = getElectricalRows();
  const bom = getSmartBomRows();
  const allowance = Number(getConfig("Electrical Allowance (S$)", 4500)) || 4500;
  const estTotal = rows.reduce((s, r) => s + Number(r["Est. Total (S$)"] || 0), 0);
  const switchRows = rows.filter(r => normElecCat(r.Category) === "Switches");
  const totalGangs = switchRows.reduce((s, r) => s + (Number(r.Qty || 1) || 1), 0);
  const lanCount = rows.filter(r => normElecCat(r.Category) === "LAN / Network").length;
  const bomTotal = bom.filter(i => !/optional/i.test(`${i.Stage || ""} ${i.Status || ""}`)).reduce((s, i) => s + Number(i["Est. Cost (S$)"] || 0), 0);
  const toConfirm = rows.filter(r => /to confirm|deciding/i.test(String(r.Status || ""))).length;
  const verified = rows.filter(r => /verified/i.test(String(r.Status || ""))).length;
  const ppDone = PRE_PLASTER_GATES.filter(g => STATE.prePlasterChecks[g.id]).length;

  const roomFiltered = rows.filter(r => {
    if (STATE.roomFilter === "ALL") return true;
    return resolveRoomZones(r["Room / Zone"]).includes(STATE.roomFilter);
  });

  const subViews = [
    { id: "bom", label: `🏡 Smart Plan (${bom.length})` },
    { id: "rooms", label: "📍 By Room" },
    { id: "switches", label: `🎛️ Switches (${switchRows.length})` },
    { id: "lighting", label: "💡 Lighting" },
    { id: "lan", label: `🌐 LAN (${lanCount})` }
  ];

  let mainContent = "";
  if (STATE.elecSubView === "switches") {
    mainContent = renderElecSwitchView(roomFiltered);
  } else if (STATE.elecSubView === "lighting") {
    mainContent = renderElecLightingView(roomFiltered);
  } else if (STATE.elecSubView === "lan") {
    mainContent = renderElecLanView(roomFiltered);
  } else if (STATE.elecSubView === "bom") {
    mainContent = renderElecSmartBomView();
  } else {
    // Default: By Room (Site-Walk Mode)
    const cats = ["ALL", "To Confirm", "Switches", "Lighting", "LAN / Network", "Power 13A", "Heavy 20A / Aircon"];
    const filtered = roomFiltered.filter(r => {
      if (STATE.elecCatFilter === "To Confirm") return /to confirm|deciding/i.test(String(r.Status || ""));
      if (STATE.elecCatFilter !== "ALL" && normElecCat(r.Category) !== STATE.elecCatFilter) return false;
      return true;
    });

    const grouped = {};
    filtered.forEach(r => {
      const z = resolveRoomZones(r["Room / Zone"])[0];
      if (!grouped[z]) grouped[z] = [];
      grouped[z].push(r);
    });

    mainContent = `
      <div class="space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-1.5">
            ${cats.map(c => `
              <button type="button" onclick="STATE.elecCatFilter='${esc(c)}';render()" class="min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${STATE.elecCatFilter === c ? "bg-sky-700 text-white" : "bg-slate-950 border border-slate-800 text-slate-300 hover:text-white"}">${c === "ALL" ? "All Types" : esc(c)}</button>
            `).join("")}
          </div>
          ${!derived ? `<span class="text-[11px] text-slate-400">Tap checkbox to sync Verified to Trix</span>` : ""}
        </div>

        <div class="space-y-3">
          ${Object.keys(grouped).length ? Object.entries(grouped).map(([zone, items]) => {
            const zoneCost = items.reduce((s, r) => s + Number(r["Est. Total (S$)"] || 0), 0);
            return `
              <div class="rounded-xl border border-slate-800 bg-slate-950/75 overflow-hidden">
                <div class="px-3.5 py-2 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between text-xs font-bold text-slate-100">
                  <span>${esc(zone)}</span>
                  <span class="text-slate-400 tabular-nums">${items.length} items${zoneCost > 0 ? ` • ${fmtSGD(zoneCost)}` : ""}</span>
                </div>
                <div class="divide-y divide-slate-800/80">
                  ${items.map(r => {
                    const isVer = /verified/i.test(String(r.Status || ""));
                    const canToggle = !derived && r._row > 0;
                    const qty = Number(r.Qty || 1) || 1;
                    const cost = Number(r["Est. Total (S$)"] || 0);
                    const placement = r["Placement / Route"] || r["Placement / Height"] || "";
                    const cat = normElecCat(r.Category);
                    const isSwitch = cat === "Switches";
                    return `
                      <div class="p-3 flex items-start justify-between gap-3 text-xs">
                        <div class="flex items-start gap-2.5 min-w-0 flex-1">
                          ${canToggle ? `
                            <button type="button" onclick="toggleElectricalStatus(${r._row})" aria-label="Toggle verified on site" class="w-7 h-7 -ml-1 -mt-0.5 rounded-lg flex items-center justify-center shrink-0 hover:bg-slate-800 transition">
                              <span class="w-5 h-5 rounded-md border flex items-center justify-center text-xs ${isVer ? "bg-emerald-600 border-emerald-500 text-white" : "border-slate-500"}">${isVer ? "✓" : ""}</span>
                            </button>
                          ` : `<span class="mt-1.5 w-2 h-2 rounded-full shrink-0 ${isVer ? "bg-emerald-400" : "bg-sky-400"}"></span>`}
                          <div class="min-w-0 space-y-1">
                            <div class="flex flex-wrap items-center gap-1.5">
                              <span class="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-sky-300 text-[10px] font-semibold">${esc(cat)}</span>
                              ${newReuseBadge(r["New vs Reuse"])}
                            </div>
                            <div class="font-semibold ${isVer ? "line-through text-slate-500" : "text-slate-100"}">${!isSwitch && qty > 1 ? `${qty}&times; ` : ""}${esc(r["Point / Item"])}</div>
                            <div class="text-[11px] text-slate-300">${placement ? esc(placement) : ""}${r["Control / Spec"] ? ` • ${esc(r["Control / Spec"])}` : ""}</div>
                            ${r.Notes ? `<div class="text-[11px] text-slate-500">${esc(r.Notes)}</div>` : ""}
                          </div>
                        </div>
                        <div class="flex flex-col items-end gap-1 shrink-0">
                          ${statusPill(r.Status || "Starter Draft")}
                          ${cost > 0 ? `<span class="text-[11px] text-slate-400 tabular-nums">${fmtSGD(cost)}</span>` : ""}
                        </div>
                      </div>
                    `;
                  }).join("")}
                </div>
              </div>
            `;
          }).join("") : `<div class="p-6 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-400 text-center">No electrical points match this filter.</div>`}
        </div>
      </div>
    `;
  }

  return `
    <!-- Electrical KPI Bar -->
    <section class="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-3.5 space-y-1">
        <div class="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Wiring vs Allowance</div>
        <div class="text-xl font-bold tabular-nums ${estTotal > allowance ? "text-amber-300" : "text-emerald-400"}">${estTotal > 0 ? fmtSGD(estTotal) : "—"}</div>
        <div class="text-[11px] text-slate-400">vs ${fmtSGD(allowance)} ID allowance</div>
      </div>
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-3.5 space-y-1">
        <div class="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Switch Plates</div>
        <div class="text-xl font-bold text-slate-100 tabular-nums">${switchRows.length} plates</div>
        <div class="text-[11px] text-slate-400">${totalGangs} gangs • Neutral + &ge;35mm</div>
      </div>
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-3.5 space-y-1">
        <div class="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Site Check Progress</div>
        <div class="text-xl font-bold text-amber-300 tabular-nums">${toConfirm} to check</div>
        <div class="text-[11px] text-slate-400">${verified} verified • ${lanCount} LAN runs</div>
      </div>
      <div class="bg-slate-900 border border-slate-800 rounded-xl p-3.5 space-y-1">
        <div class="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Smart Hardware BOM</div>
        <div class="text-xl font-bold text-sky-300 tabular-nums">${bomTotal > 0 ? fmtSGD(bomTotal) : "—"}</div>
        <div class="text-[11px] text-slate-400">Owner-bought (excl. wiring)</div>
      </div>
    </section>

    <!-- Collapsible 6-Point Pre-Plastering Checklist -->
    <section class="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-100">
          <span>Pre-Plastering On-Site Checklist</span>
          <span class="px-2 py-0.5 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-300 text-[11px] tabular-nums">${ppDone} / ${PRE_PLASTER_GATES.length}</span>
        </div>
        <button type="button" onclick="STATE.showPrePlasterChecklist=!STATE.showPrePlasterChecklist;render()" class="min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-semibold text-sky-300 hover:bg-slate-800 transition">${STATE.showPrePlasterChecklist ? "Hide" : "Show 6 Gates"}</button>
      </div>
      ${STATE.showPrePlasterChecklist ? `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
          ${PRE_PLASTER_GATES.map(g => {
            const done = Boolean(STATE.prePlasterChecks[g.id]);
            return `
              <label class="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 text-xs cursor-pointer hover:border-slate-700 transition">
                <input type="checkbox" ${done ? "checked" : ""} onchange="togglePrePlasterGate('${g.id}')" class="mt-0.5 accent-sky-500 shrink-0" />
                <span class="${done ? "line-through text-slate-500" : "text-slate-200"}">${esc(g.text)}</span>
              </label>
            `;
          }).join("")}
        </div>
      ` : ""}
    </section>

    ${derived ? `
      <div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 leading-relaxed">
        Showing power &amp; smart-home requirements auto-derived from <strong>Decisions &amp; Specs</strong>. Redeploy <code>apps_script/Code.gs</code> (v5) to load your live <code>Electrical Plan</code> &amp; <code>Smart Home BOM</code> tabs from Master Trix.
      </div>
    ` : ""}

    <!-- 5-View Electrical Sub-Navigation + Active View -->
    <section class="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3.5">
      <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800">
        <div class="flex flex-wrap gap-1.5 max-w-full min-w-0">
          ${subViews.map(v => `
            <button type="button" onclick="STATE.elecSubView='${v.id}';render()" class="min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold transition ${STATE.elecSubView === v.id ? "bg-sky-700 text-white" : "bg-slate-950 border border-slate-800 text-slate-300 hover:text-white"}">${v.label}</button>
          `).join("")}
        </div>
        <button type="button" onclick="openElecModal()" class="min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-700 hover:bg-emerald-600 text-white transition">+ Add Point</button>
      </div>

      ${mainContent}
    </section>
  `;
}

function renderDesign() {
  const zoneMap = buildWholeHouseMap();
  const files = STATE.data.designFiles || [];
  const groups = ["ALL", "Floor Plan & Drawings", "3D Renders", "Electrical & Briefs", "Site Photos", "Brief & General"];
  const filteredFiles = STATE.designGroup === "ALL" ? files : files.filter(f => f.group === STATE.designGroup);
  const showingInteractiveMap = STATE.selectedDesignId === "__interactive_map__" && (STATE.designGroup === "ALL" || STATE.designGroup === "Floor Plan & Drawings");
  const currentFile = showingInteractiveMap
    ? null
    : (filteredFiles.find(f => f.id === STATE.selectedDesignId) || filteredFiles[0] || null);

  const visibleZoneList = STATE.roomFilter === "ALL"
    ? CANONICAL_ZONES.filter(z => {
        const d = zoneMap[z.id];
        return d && (d.elec.length || d.specs.length || d.open.length);
      })
    : CANONICAL_ZONES.filter(z => z.id === STATE.roomFilter);

  const headerAndStrip = `
    <section class="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="min-w-0">
          <h2 class="text-sm sm:text-base font-bold text-slate-100">Whole-House Plan &amp; 3D Studio</h2>
          <p class="text-[11px] text-slate-400">One stop for floor plan, 3D renders, electrical points, specs &amp; room decisions.</p>
        </div>
        <div class="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-950 border border-slate-800 max-w-full min-w-0">
          <button type="button" onclick="STATE.designMode='room';render()" class="min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold transition ${STATE.designMode === "room" ? "bg-sky-700 text-white" : "text-slate-300 hover:text-white"}">🏠 Whole-House &amp; 3D</button>
          <button type="button" onclick="STATE.designMode='electrical';render()" class="min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold transition ${STATE.designMode === "electrical" ? "bg-sky-700 text-white" : "text-slate-300 hover:text-white"}">⚡ Electrical Walkthrough</button>
        </div>
      </div>

      <!-- Whole-House Readiness Strip -->
      <div class="space-y-2 pt-2.5 border-t border-slate-800">
        <div class="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span class="font-semibold uppercase tracking-wider text-slate-400">Whole-House Readiness (Tap a Zone)</span>
          <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-400">
            <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-emerald-400"></span>Ready</span>
            <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-amber-400"></span>Review / Confirm</span>
            <span class="inline-flex items-center gap-1"><span class="w-2 h-2 rounded-full bg-rose-400"></span>High Blocker</span>
          </div>
        </div>
        <div class="flex flex-wrap gap-1.5">
          <button type="button" onclick="STATE.roomFilter='ALL';render()" class="min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${STATE.roomFilter === "ALL" ? "bg-sky-700 border-sky-500 text-white" : "bg-slate-950 border-slate-800 text-slate-300 hover:text-white"}">All Zones</button>
          ${CANONICAL_ZONES.map(z => {
            const zData = zoneMap[z.id];
            const st = computeZoneStatus(zData);
            const active = STATE.roomFilter === z.id;
            const eCount = zData.elec.length;
            const oCount = zData.open.length;
            return `
              <button type="button" onclick="selectDesignZone('${esc(z.id)}')" class="min-h-[34px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border transition ${active ? "bg-sky-700 border-sky-500 text-white" : "bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-700"}">
                <span class="w-2 h-2 rounded-full shrink-0 ${active ? "bg-white" : st.dotCls}"></span>
                <span>${esc(z.short)}</span>
                ${(eCount || oCount) ? `<span class="text-[10px] opacity-80">${eCount ? `⚡${eCount}` : ""}${eCount && oCount ? "·" : ""}${oCount ? `💬${oCount}` : ""}</span>` : ""}
              </button>
            `;
          }).join("")}
        </div>
      </div>
    </section>
  `;

  if (STATE.designMode === "electrical") {
    return `${headerAndStrip}${renderElectricalWalkthrough(zoneMap)}`;
  }

  return `
    ${headerAndStrip}
    <section class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      <!-- Left: Interactive Floor Plan + Drive-Synced Visuals & Electrical Docs -->
      <div class="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3 min-w-0">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm font-bold text-slate-100">Floor Plan, 3D &amp; Electrical Docs</h3>
          ${currentFile ? `<a href="${esc(currentFile.viewUrl)}" target="_blank" rel="noopener" class="min-h-[34px] inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sky-300">Open Fullscreen ↗</a>` : ""}
        </div>

        <div class="flex flex-wrap gap-1.5">
          ${groups.map(g => {
            const count = g === "ALL" ? files.length + 1 : files.filter(f => f.group === g).length + (g === "Floor Plan & Drawings" ? 1 : 0);
            if (g !== "ALL" && count === 0) return "";
            return `<button type="button" onclick="STATE.designGroup='${esc(g)}';STATE.selectedDesignId='${g === "ALL" || g === "Floor Plan & Drawings" ? "__interactive_map__" : ""}';render()" class="min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${STATE.designGroup === g ? "bg-sky-700 text-white" : "bg-slate-950 border border-slate-800 text-slate-300 hover:text-white"}">${g === "ALL" ? `All (${count})` : `${esc(g)} (${count})`}</button>`;
          }).join("")}
        </div>

        <div id="designViewerSlot" class="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
          ${showingInteractiveMap
            ? renderInteractiveFloorPlan(zoneMap)
            : currentFile
              ? renderDesignViewerInner(currentFile)
              : `<div class="p-8 text-center space-y-2"><div class="text-2xl">📐</div><div class="text-sm font-semibold text-slate-200">No files in this group yet</div><p class="text-xs text-slate-400">Drop drawings, 3D renders, or pin Workstream docs in Config &amp; Links.</p></div>`
          }
        </div>

        <div class="flex flex-wrap gap-2 pt-1">
          ${(STATE.designGroup === "ALL" || STATE.designGroup === "Floor Plan & Drawings") ? `
            <button type="button" onclick="STATE.selectedDesignId='__interactive_map__';render()" class="px-3 py-2 rounded-lg text-left text-xs border transition max-w-full ${showingInteractiveMap ? "bg-sky-500/15 border-sky-500 text-white" : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700"}">
              <div class="font-semibold">🗺️ Interactive Floor Plan</div>
              <div class="text-[10px] text-slate-400">Click rooms to filter</div>
            </button>
          ` : ""}
          ${filteredFiles.map(f => {
            const sel = currentFile && f.id === currentFile.id;
            return `<button type="button" onclick="STATE.selectedDesignId='${esc(f.id)}';render()" class="px-3 py-2 rounded-lg text-left text-xs border transition max-w-full ${sel ? "bg-sky-500/15 border-sky-500 text-white" : "bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700"}">
              <div class="font-semibold truncate max-w-[200px]">${esc(f.name)}</div>
              <div class="text-[10px] text-slate-400">${esc(f.group)} • ${esc(f.modified)}</div>
            </button>`;
          }).join("")}
        </div>
      </div>

      <!-- Right: Unified Canonical Room Cards (Electrical + Specs + Open Items) -->
      <div class="lg:col-span-5 space-y-3 min-w-0">
        ${visibleZoneList.length ? visibleZoneList.map(z => {
          const zData = zoneMap[z.id];
          const st = computeZoneStatus(zData);
          const hasHigh = st.level === "action";
          return `
            <article class="bg-slate-900 border ${hasHigh ? "border-rose-500/40" : "border-slate-800"} rounded-xl p-4 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="w-2.5 h-2.5 rounded-full shrink-0 ${st.dotCls}"></span>
                  <h3 class="text-sm font-bold text-slate-100 truncate">${esc(z.id)}</h3>
                </div>
                <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border whitespace-nowrap ${st.badgeCls}">${esc(st.label)}</span>
              </div>

              ${zData.elec.length ? `
                <div class="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800 space-y-1.5">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-[11px] font-bold text-sky-300">⚡ Electrical &amp; Smart (${zData.elec.reduce((s, e) => s + (Number(e.Qty || 1) || 1), 0)} pts)</span>
                    <button type="button" onclick="STATE.roomFilter='${esc(z.id)}';STATE.designMode='electrical';render()" class="text-[11px] font-semibold text-sky-400 hover:underline">Walkthrough →</button>
                  </div>
                  ${zData.elec.map(e => {
                    const qty = Number(e.Qty || 1) || 1;
                    return `
                      <div class="text-xs flex items-start justify-between gap-2 py-1 border-t border-slate-800/70 first:border-0">
                        <div class="min-w-0">
                          <div class="font-medium text-slate-200">${qty > 1 ? `${qty}× ` : ""}${esc(e["Point / Item"])}</div>
                          <div class="text-[11px] text-slate-400">${esc(e["Control / Spec"] || e["Placement / Height"] || "")}</div>
                        </div>
                        ${statusPill(e.Status || "Planned")}
                      </div>
                    `;
                  }).join("")}
                </div>
              ` : ""}

              ${zData.specs.length ? `
                <div class="space-y-1.5">
                  <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">🧩 Specs &amp; Appliances</div>
                  ${zData.specs.map(s => `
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

              ${zData.open.length ? `
                <div class="p-2.5 rounded-lg border space-y-2 ${hasHigh ? "bg-rose-500/10 border-rose-500/35" : "bg-amber-500/10 border-amber-500/25"}">
                  <div class="text-[10px] font-bold uppercase tracking-wider ${hasHigh ? "text-rose-300" : "text-amber-300"}">💬 Open Items (${zData.open.length})</div>
                  ${zData.open.map(o => `
                    <div class="text-xs text-slate-200 space-y-1">
                      <div class="flex items-start justify-between gap-2">
                        <span class="min-w-0 flex-1">• ${esc(o["Item / Question"])}</span>
                        <div class="flex items-center gap-1 shrink-0">
                          ${priorityPill(o.Priority)}
                          ${ownerBadge(o.Owner)}
                        </div>
                      </div>
                    </div>
                  `).join("")}
                </div>
              ` : ""}

              <button type="button" onclick="openAddModal('Us', '${esc(z.id === "Whole House / DB" ? "" : z.id)}')" class="w-full min-h-[38px] py-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-sky-300 transition">+ Add Discussion Note for ${esc(z.short)}</button>
            </article>
          `;
        }).join("") : `
          <div class="bg-slate-900 border border-slate-800 rounded-xl p-6 text-center space-y-2">
            <div class="text-xs text-slate-400">No specs, electrical points, or open items logged for <strong>${esc(STATE.roomFilter)}</strong> yet.</div>
            <button type="button" onclick="openAddModal('Us', '${esc(STATE.roomFilter === "ALL" || STATE.roomFilter === "Whole House / DB" ? "" : STATE.roomFilter)}')" class="min-h-[36px] px-3 py-1.5 rounded-lg bg-sky-700 hover:bg-sky-600 text-xs font-semibold text-white transition">+ Add Note for ${esc(STATE.roomFilter)}</button>
          </div>
        `}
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
    if (q && !`${r.Item} ${r.Vendor} ${r.Category} ${r["Payment Method"]}`.toLowerCase().includes(q)) return false;
    return true;
  });

  if (!filtered.length) {
    return `<div class="p-6 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-slate-400 text-center">No budget items match your filter.</div>`;
  }

  return filtered.map(r => {
    const due = Math.max(0, Number(r["Committed (S$)"] || 0) - Number(r["Paid (S$)"] || 0));
    const method = String(r["Payment Method"] || "").trim();
    return `<div class="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
      <div class="space-y-1 min-w-0">
        <div class="flex items-center gap-1.5 flex-wrap">
          <span class="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">${esc(r.Category)}</span>
          ${statusPill(r.Status)}
          <span class="text-[11px] text-slate-400">${esc(r.Date)}${method && method !== "TBD" ? ` • ${esc(method)}` : ""}</span>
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

async function toggleElectricalStatus(rowNum) {
  const row = (STATE.data && STATE.data.electrical || []).find(x => x._row === rowNum);
  if (!row) return;
  const nextStatus = /verified/i.test(String(row.Status || "")) ? "To Confirm on Site" : "Verified on Site";
  row.Status = nextStatus;
  render();
  try {
    const res = await postBridge({ action: "toggle_electrical_status", row: rowNum, status: nextStatus });
    showToast(res.demo ? `${nextStatus} (Demo Mode)` : `Marked ${nextStatus} in Trix`);
  } catch (err) {
    showToast(`Sync failed: ${err.message}`, "err");
  }
}

function openElecModal() {
  const form = document.getElementById("elecForm");
  if (!form) return;
  form.reset();
  if (STATE.roomFilter && STATE.roomFilter !== "ALL") {
    const sel = document.getElementById("eRoom");
    if (sel && Array.from(sel.options).some(o => o.value === STATE.roomFilter)) sel.value = STATE.roomFilter;
  }
  const subCatMap = { switches: "Switches", lighting: "Lighting", lan: "LAN / Network" };
  if (subCatMap[STATE.elecSubView]) {
    document.getElementById("eCategory").value = subCatMap[STATE.elecSubView];
  }
  document.getElementById("btnElecSubmit").textContent = STATE.mode === "live" ? "Save to Trix" : "Save (Demo)";
  document.getElementById("elecModal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
  document.getElementById("eItem").focus();
}

function closeElecModal() {
  const m = document.getElementById("elecModal");
  if (m) m.classList.add("hidden");
  document.body.style.overflow = "";
}

async function submitElecPoint(ev) {
  ev.preventDefault();
  const room = document.getElementById("eRoom").value;
  const category = document.getElementById("eCategory").value;
  const item = document.getElementById("eItem").value.trim();
  const qty = Number(document.getElementById("eQty").value || 1) || 1;
  const newOrReuse = document.getElementById("eNewReuse").value;
  const unitRate = Number(document.getElementById("eRate").value || 0) || 0;
  const placement = document.getElementById("ePlacement").value.trim();
  const spec = document.getElementById("eSpec").value.trim();
  const fixtureType = document.getElementById("eFixture").value.trim();
  const notes = document.getElementById("eNotes").value.trim();

  if (!Array.isArray(STATE.data.electrical)) STATE.data.electrical = [];
  const newRow = {
    _row: (STATE.data.electrical.reduce((m, r) => Math.max(m, r._row || 1), 1)) + 1,
    "Room / Zone": room,
    Category: category,
    "Point / Item": item,
    Qty: qty,
    "New vs Reuse": newOrReuse,
    "Control / Spec": spec,
    "Placement / Route": placement,
    "Smart / Fixture Type": fixtureType,
    "Unit Rate (S$)": unitRate,
    "Est. Total (S$)": qty * unitRate,
    Status: "To Confirm on Site",
    Notes: notes
  };
  STATE.data.electrical.push(newRow);
  closeElecModal();
  render();

  try {
    const res = await postBridge({
      action: "add_electrical_point",
      room, category, item, qty, newOrReuse, spec, placement, fixtureType, unitRate, status: "To Confirm on Site", notes
    });
    if (res && res.row) newRow._row = res.row;
    showToast(res.demo ? "Added point in Demo Mode" : "Saved electrical point to Trix!");
  } catch (err) {
    showToast(`Save failed: ${err.message}`, "err");
  }
}

async function cycleSmartBomStatus(rowNum) {
  const row = (STATE.data && STATE.data.smartBom || []).find(x => x._row === rowNum);
  if (!row) return;
  const order = ["Planned", "Shortlisted", "Ordered", "Delivered", "Installed"];
  const cur = String(row.Status || "Planned").trim();
  const idx = order.findIndex(s => s.toLowerCase() === cur.toLowerCase());
  const nextStatus = order[(idx + 1) % order.length];
  row.Status = nextStatus;
  render();
  try {
    const res = await postBridge({ action: "update_smart_bom_status", row: rowNum, status: nextStatus });
    showToast(res.demo ? `Smart BOM: ${nextStatus} (Demo Mode)` : `Smart BOM updated to ${nextStatus}`);
  } catch (err) {
    showToast(`Sync failed: ${err.message}`, "err");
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
