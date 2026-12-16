from docgen import *
T = "/tmp/claude-0/s/591030749730/scratchpad/build/tmp/"
d = new("AI Supply-Chain Intelligence: Technology Architecture", "What to build, what to buy, what it costs, and where AI actually earns its place")

callout(d, "The honest headline", "About 80% of the value in the first year comes from ordinary software (order desk, ledger, payments) and well-known maths (harvest curves, an assignment optimiser). Machine learning needs data we do not have yet. Generative AI is useful from day one for one job: turning Telugu and English WhatsApp messages and voice notes into structured records, with a person approving. Prices below are from vendor price lists as remembered on 16 Dec 2026 and must be checked at signup [Likely].")

h(d, "1. Which method for which job")
table(d, [["Job", "Category", "Method", "Why this and not AI", "Start"],
          ["Order desk, ledger, invoices, UPI payout file", "Conventional software", "Postgres + FastAPI + simple web UI", "Must be exact and auditable; no learning needed", "Week 1"],
          ["Harvest forecast per greenhouse", "Statistics → ML", "Crop-stage curves from planting date, corrected by last 2 weeks' picks; gradient boosting after ~5,000 records", "Few data points per plot; agronomy curves are known", "Week 2"],
          ["Which farm fills which order", "Operations research", "Min-cost assignment / MILP in OR-Tools (CBC/SCIP)", "Exact optimum, explainable to farmers", "Week 3"],
          ["Routes and loads", "Operations research", "OR-Tools VRP with time windows; OSRM on OpenStreetMap", "Free, proven; only matters once we run own trucks (>3 t/day)", "Month 4+"],
          ["Mandi price baseline", "Statistics", "Seasonal decomposition of Agmarknet modal prices", "Goal is a fair weekly rate, not price prediction", "Week 1"],
          ["Telugu/English chat and voice capture", "Generative AI", "Speech-to-text (Bhashini or Sarvam) + LLM to extract {farm, crop, kg, time}; human approves", "Messy language input is exactly what LLMs do well", "Week 2"],
          ["Weekly buyer report and summaries", "Generative AI", "LLM drafts from SQL results; founder edits", "Saves time; low risk", "Month 2"],
          ["Grade from photos", "ML (computer vision)", "Fine-tuned image classifier", "Needs ~10,000 labelled photos first", "Month 9+"],
          ["Crop-area mapping", "ML on satellite", "Sentinel-2 indices for FPO fields", "Greenhouses are too small for 10 m pixels; only useful for open fields", "Year 2"]],
      [1.4, 0.9, 1.7, 1.6, 0.6], fs=8)

h(d, "2. Architecture")
image(d, T + "architecture.png", 6.5, "Figure 1. System architecture. One database, three engines, one human approval step.")
image(d, T + "dataflow.png", 6.5, "Figure 2. Weekly data flow. Each step writes rows that later train the forecast.")

h(d, "3. Data sources and licensing")
table(d, [["Source", "What", "Access", "Licence / terms", "Tag"],
          ["Agmarknet via data.gov.in", "Daily mandi arrivals and min/max/modal prices", "Open API with free key; CSV downloads", "Government Open Data Licence – India (attribution)", "[Likely]"],
          ["eNAM", "Traded quantities and prices in eNAM mandis", "Public dashboard; no stable public API", "Check terms before scraping", "[Guessing]"],
          ["IMD / Open-Meteo", "Forecast and history: rain, temperature", "IMD district forecasts; Open-Meteo free API", "Open-Meteo CC-BY 4.0; IMD terms vary", "[Likely]"],
          ["Sentinel-2 (Copernicus)", "10 m multispectral imagery every ~5 days", "Free via Copernicus Data Space", "Free and open, attribution", "[Certain]"],
          ["OpenStreetMap + OSRM", "Roads, routing", "Self-host OSRM", "ODbL (share-alike for derived DBs)", "[Certain]"],
          ["BiGeo village graph", "6,49,529 villages, POs, pincodes (original deck)", "Own", "Check the licence of each original source (LGD, India Post)", "[Likely]"],
          ["Kheyti farm and planting data", "Greenhouse location, crop, planting date, agronomy", "Data-sharing agreement needed", "Farmer consent; Kheyti owns", "[Certain] need"],
          ["Our own transactions", "Orders, harvest logs, crates, rejections, prices paid", "Own", "Ours; the long-term moat", "[Certain]"]],
      [1.3, 1.6, 1.4, 1.5, 0.6], fs=8)

h(d, "4. Database schema (MVP)")
table(d, [["Table", "Key columns", "Notes"],
          ["farmers", "id, name, phone_hash, village_id, fpo_id, kheyti_id, consent_at, upi_vpa_enc", "PII encrypted; phone hashed for joins"],
          ["farms", "id, farmer_id, type (greenhouse/open), area_m2, geom (PostGIS point), cluster_id", ""],
          ["plantings", "id, farm_id, crop, variety, planted_on, expected_first_pick, source (kheyti/self)", "Drives the harvest curve"],
          ["harvest_forecasts", "planting_id, date, kg_p10, kg_p50, kg_p90, model_version", "Keep every version for evaluation"],
          ["buyers", "id, name, type, gstin, payment_terms_days, credit_limit", ""],
          ["orders / order_lines", "order_id, buyer_id, week; line: crop, grade, kg_per_day, rate, delivery_window", "Weekly contracts"],
          ["allocations", "order_line_id, planting_id, date, kg_planned, solver_run_id", "Output of the planner"],
          ["harvest_confirmations", "allocation_id, kg_confirmed, msg_id, parsed_by (llm/human), approved_by", "Audit trail for LLM parsing"],
          ["crates / crate_events", "crate_id, event (filled, loaded, delivered, returned), farm_id, kg, grade, ts", "Traceability"],
          ["trips", "id, vehicle_type, shared (bool), cost, km, kg", "Transport cost per kg"],
          ["deliveries / rejections", "order_line_id, kg_delivered, kg_rejected, reason, photo_uri", "Fill rate"],
          ["payments", "party, amount, direction, due_on, paid_on, utr", "Cash cycle"],
          ["mandi_prices / weather", "market, crop, date, modal, min, max; district, date, rain_mm, tmax", "Nightly ETL"]],
      [1.4, 3.6, 1.5], fs=8)

h(d, "5. Build vs buy")
table(d, [["Component", "Decision", "Option", "Why"],
          ["WhatsApp messaging", "Buy", "Meta WhatsApp Cloud API direct, or a BSP (Gupshup, Interakt, AiSensy)", "Template approval and numbers are a commodity"],
          ["Speech-to-text (Telugu)", "Buy / free", "Bhashini (government, free) first; Sarvam AI or Google STT as fallback", "Test accuracy on 50 real farmer voice notes before choosing"],
          ["LLM parsing", "Buy (API)", "Claude or similar via API; small prompts; JSON output", "Cheap at our volume; no training needed"],
          ["Optimiser", "Free library", "Google OR-Tools", "Industry standard; Apache 2.0"],
          ["Routing engine", "Free, self-host", "OSRM on OpenStreetMap", "Only needed after 3 t/day"],
          ["Database and app", "Build on managed", "Supabase or Neon Postgres + PostGIS; FastAPI on a small VM", "Simple, cheap, portable"],
          ["Dashboard", "Build light", "Retool / Appsmith free tier, or a simple React page", "Founder-operated first"],
          ["Payments", "Buy", "UPI bulk payout via a bank or Razorpay/Cashfree payouts", "Regulated; never build"],
          ["Accounting", "Buy", "Zoho Books / Tally", "GST compliance"]],
      [1.4, 0.8, 2.3, 2.0], fs=8)

h(d, "6. Monthly infrastructure cost (MVP, ~300 farmers, ~10 buyers)")
table(d, [["Item", "Basis", "₹ / month", "Tag"],
          ["Postgres (managed, small)", "Free tier, then ~$25", "0-2,100", "[Likely]"],
          ["App server", "1 small cloud VM", "500-1,500", "[Likely]"],
          ["WhatsApp conversations", "~300 farmers × ~25 utility messages/month × ~₹0.12-0.15 (Meta India rate; verify) + BSP fee", "1,000-4,000", "[Guessing]"],
          ["LLM API", "~10,000 short parses/month", "500-2,000", "[Guessing]"],
          ["Speech-to-text", "Bhashini free; paid fallback ~2,000 minutes", "0-2,500", "[Guessing]"],
          ["Object storage", "Photos and voice notes", "100-300", "[Likely]"],
          ["Dashboard tool", "Free tier", "0", "[Likely]"],
          ["Total", "", "~₹2,000-12,500", "[Guessing]"]], [1.6, 3.0, 1.1, 0.7], fs=8.5)
para(d, "Cost is not the constraint. The founder's time is. Stay under ₹15,000 a month until revenue passes ₹10 lakh a month.")

h(d, "7. MVP timeline and team")
table(d, [["Weeks", "Deliverable", "Who"],
          ["1", "Google Sheets order desk + Agmarknet price pull + crop calendar sheet", "Founder"],
          ["2-3", "WhatsApp number + template messages; voice note → text → draft confirmation; human approve", "Founder + 1 contract developer"],
          ["3-4", "Postgres schema, crate labels (QR), pack-point log on phone", "Developer"],
          ["4-6", "Harvest curves per crop; order-to-farm allocation solver; trip sheet PDF", "Founder + developer"],
          ["6-8", "Buyer weekly report; farmer UPI payout file; fill-rate dashboard", "Developer"],
          ["8-10", "Evaluate: forecast error, parse accuracy, time saved; decide what to automate next", "Founder"]],
      [0.7, 4.3, 1.5], fs=8.5)
para(d, "Team: founder (product, operations, buyer sales) + one contract full-stack developer for ~10 weeks (₹60,000-1,20,000 in Hyderabad, [Guessing]) + an agronomy contact at Kheyti. No ML hire until there are 5,000+ harvest records.")

h(d, "8. Evaluation metrics")
table(d, [["What", "Metric", "Target in pilot"],
          ["Harvest forecast", "WAPE of next-week kg per greenhouse vs simple 'last week' baseline", "Beat baseline by 20%+"],
          ["Order fill", "kg delivered ÷ kg ordered (by buyer, crop, week)", "≥ 95%"],
          ["Message parsing", "% of LLM-parsed confirmations approved without edit", "≥ 90%; zero unapproved payments"],
          ["Price baseline", "Direction of next-week modal price correct", "≥ 60% (better than coin flip); used only for quoting"],
          ["Freight", "₹ per kg sold", "≤ ₹2.0 on shared freight"],
          ["Grading (later)", "Cohen's kappa between model and human grader", "≥ 0.7"],
          ["Ops time", "Founder hours per tonne", "Falling every month"]], [1.4, 3.2, 1.9], fs=8.5)

h(d, "9. Privacy, security and consent")
bullets(d, ["Follow the Digital Personal Data Protection Act 2023 and its 2025 Rules: plain-language consent in Telugu at onboarding, purpose limits, easy withdrawal, breach notification. [Likely: confirm current obligations with a lawyer]",
            "Collect the minimum: name, phone, village, farm location, crops, UPI ID. No Aadhaar storage.",
            "Encrypt UPI IDs and phone numbers at rest; hash phones for joins; role-based access; audit log on every payment.",
            "Data-sharing agreement with Kheyti: who owns what, what we may use, deletion on exit.",
            "LLM use: send only the message text needed for parsing; no names or phone numbers in prompts; use a provider that does not train on API data.",
            "A human approves every plan and every payment file. The model never moves money."])

h(d, "10. Proprietary data strategy")
para(d, "What becomes ours and hard to copy: plot-level harvest records tied to planting dates, fill history by crop and farm, rejection reasons with photos, real freight costs per crate, and prices paid by planned buyers. None of these exists in public data. The value appears only after a few thousand records, so we design every workflow to log them from the first run. We do not claim a data moat in fundraising until the forecast beats a simple baseline on our own data. [Likely]")

print(save(d, "/tmp/claude-0/s/591030749730/scratchpad/build/out/08_AI_Technology_Architecture.docx"))
