import json
from docgen import *
import data
T = "/tmp/claude-0/s/591030749730/scratchpad/build/tmp/"
M = json.load(open("/tmp/claude-0/s/591030749730/scratchpad/build/model_values.json"))

d = new("Detailed Market Research", "Hyderabad B2B vegetables, Kheyti greenhouse supply, and where the real money and pain sit")

callout(d, "Read this first", data.ACCESS_NOTE + " Tags: [Certain] = a cited figure from a named source; [Likely] = strong inference; [Guessing] = an estimate to test. About half of this report is [Likely] or [Guessing]; the market-size numbers in particular are calculated, not measured.")

h(d, "1. Summary of findings")
bullets(d, [
    ("[Certain]", "Telangana is a vegetable-deficit state. It imported about 6 lakh tonnes of vegetables in 2025-26 (state Agriculture Minister, Deccan Chronicle). Vegetable area fell from ~5.45 lakh acres (2013-14) to ~1.13 lakh acres (2024-25) by one expert's count (Telangana Today); official figures show a smaller fall."),
    ("[Certain]", "Farmers get about 33% of the consumer's rupee for tomato, 36% for onion and 37% for potato (RBI Working Paper 08/2024). Tomato post-harvest loss is 11.6%, of which 8.4 points happen at the farm stage (NABCONS 2022 via PIB)."),
    ("[Certain]", "Every scaled Indian fresh-produce supply chain we found loses money: Ninjacart (₹1,634 Cr revenue, ₹256 Cr loss, FY25), WayCool (₹686 Cr loss on ₹1,251 Cr, FY23), Vegrow, KisanKonnect, Bijak. Otipy shut in 2025. Agritech funding fell from $1.17B (2021) to ~$182M (2025)."),
    ("[Likely]", "The unserved gap is not 'freshness' or 'fewer middlemen'. It is reliability for buyers who plan demand a week ahead: contract caterers, hostels, hospital canteens, chain central kitchens."),
    ("[Guessing]", "Hyderabad food service buys ₹700-900 Cr of vegetables a year. The planned-menu, greenhouse-suited slice is ~₹80-120 Cr. A realistic three-year share is ~₹9 Cr (10 t/day)."),
    ("[Likely]", "One Kheyti cluster of ~25 greenhouses gives ~300 kg/day on average, below the ~900 kg/day a lean route needs to break even. FPO open-field top-up is required."),
])

h(d, "2. How the value chain works today")
image(d, T + "value_chain.png", 6.3, "Figure 1. The typical chain from a Telangana farm to a Hyderabad kitchen. Hand-off counts are typical, not measured.")
table(d, [["Stage", "Who", "What they do", "What they earn or lose", "Tag"],
          ["Farm", "Smallholder / Kheyti greenhouse farmer", "Grows, harvests when ripe, carries to a trader or mandi", "~33-37% of consumer price; bears crop and price risk", "[Certain] share"],
          ["Aggregation", "Village trader, FPO", "Collects small lots, advances cash", "A few ₹/kg; credit risk", "[Likely]"],
          ["Wholesale", "Commission agents at Bowenpally, Gudimalkapur, Monda", "Auction or negotiated sale", "Commission (Telangana law caps it; practice varies)", "[Likely]"],
          ["Distribution", "Vendors, Hyperpure, Ninjacart", "Sort, grade, deliver on credit", "10-25% gross margin; carry spoilage", "[Guessing]"],
          ["Buyer", "Kitchens, restaurants, retailers", "Buy daily; absorb price swings", "Food cost 30-35% of revenue", "[Likely]"]], [0.9, 1.4, 1.6, 1.6, 0.8])
para(d, "Where value is lost: (1) at the farm, produce is harvested before anyone has ordered it, so some is sold below cost or left unsold; (2) in handling, through repeated loading and poor grading; (3) in information, because price is discovered each morning, so neither side can plan. Order-first planning attacks the first and third. It does little for the second unless we also grade and crate properly. [Likely]")

h(d, "3. Market size (bottom-up)")
para(d, "We size the market three ways and keep only what two methods agree on. All three are calculations from cited inputs, not measured market data.")
table(d, [["Layer", "Method", "Inputs (source)", "Result", "Tag"],
          ["City consumption", "Population × per-capita intake", "~1.1 Cr people × ~250 g/day (NSSO-type intake; assumption)", "~2,750 t/day ≈ 1.0 MMT/yr; matches ~7.8 lakh t mandi arrivals (S21)", "[Likely]"],
          ["TAM: food-service vegetable spend", "Food-service revenue × food cost × veg share", "₹10,161 Cr (NRAI 2024, S20) × ~33% × 20-25%", "₹700-900 Cr / yr", "[Guessing]"],
          ["SAM: planned-menu kitchens × greenhouse crops", "TAM × planned share × crop share", "× ~30% planned × ~40% suited crops", "₹80-120 Cr / yr", "[Guessing]"],
          ["SOM: three-year reach", "Model volume path", "10 t/day by Y3 (06 model)", "~₹8.8 Cr / yr (<10% of SAM)", "[Guessing]"],
          ["Supply side: Kheyti", "Greenhouses × yield", "~8,000 farmers (S27) × ~4.5 t/yr (S25, calc.)", "~36,000 t/yr across 8 states; only a fraction near Hyderabad", "[Guessing]"]], [1.2, 1.3, 1.9, 1.5, 0.6])
callout(d, "The weakest number", "The 30% planned-menu share is a guess. If it is 10%, SAM falls to ~₹30-40 Cr and BiGeo is a lifestyle business in Hyderabad. Counting IT-campus caterers, hostels and hospital canteens in week one (a list of 50 names with meals per day) is the cheapest way to fix it.")

h(d, "4. Why Telangana and Hyderabad first")
table(d, [["Market", "Demand pull", "Protected cultivation", "Competition", "Our edge", "Verdict"],
          ["Hyderabad / Telangana", "Deficit state; ~6 lakh t imports; large IT-campus catering", "Growing; state MIDH support (S19, S35)", "Hyperpure, local vendors; Ninjacart present", "Kheyti HQ, founder's TSIC network, Telugu", "Start here [Likely]"],
          ["Pune / Nashik (MH)", "Large; mature HoReCa", "India's densest polyhouse belt", "High (Ninjacart, Vegrow, many FPOs)", "None", "Later or never [Likely]"],
          ["Bengaluru / Kolar (KA)", "Very large; many caterers", "Strong", "High (Ninjacart HQ, WayCool, Hyperpure)", "Weak", "Second city only via a partner [Guessing]"],
          ["Andhra Pradesh", "Smaller metros", "Moderate", "Low", "Telugu, Kheyti presence", "Possible second state [Guessing]"],
          ["Tamil Nadu (Chennai)", "Large", "Moderate (Hosur, Krishnagiri)", "Medium (WayCool HQ, KisanKonnect absent)", "Weak", "Later [Guessing]"]], [1.1, 1.3, 1.1, 1.3, 1.1, 0.9])
para(d, "International pattern [Likely]: in mature markets, foodservice distributors such as Sysco buy produce on forward contracts and fixed-price programmes, and greenhouse cooperatives (for example in the Netherlands) sell on seasonal volume contracts. In emerging markets, asset-heavy B2B produce platforms have struggled: Twiga Foods in Kenya shrank sharply after 2023, and China's Meicai needed years of large losses before reaching scale. The lesson: contracts and planning work; buying inventory ahead of demand with venture money mostly does not.")

h(d, "5. Customer segments and pain")
table(d, [["Segment", "Plans ahead?", "Main pain", "Pays for", "Fit"],
          ["IT-campus contract caterers", "1-2 weeks", "Short-shipments, price spikes in tomato/onion, many invoices", "Reliability, fixed rate", "Strong [Likely]"],
          ["Hostels, hospital and factory canteens", "Weekly menu", "Budget control, tenders, quality", "Fixed rate, paperwork", "Strong [Likely]"],
          ["Chain central kitchens / cloud kitchens", "Weekly + daily changes", "Consistency across outlets", "Grade spec, traceability", "Medium [Guessing]"],
          ["Single restaurants", "Day to day", "Credit, convenience", "Credit, 1-hour delivery", "Weak (Hyperpure wins) [Likely]"],
          ["Quick-commerce dark stores", "Day to day, algorithmic", "Fill-rate, waste", "Low price at scale", "Weak (own sourcing) [Likely]"],
          ["Kheyti / donors / CSR", "Yearly budgets", "Proof of farmer income gains", "Measured outcomes, data", "Medium-strong as secondary payer [Guessing]"]], [1.6, 0.9, 1.9, 1.2, 1.0])

h(d, "6. Ranked problems (top 20, weighted)")
para(d, "Weights: " + ", ".join(f"{a} {int(b*100)}%" for a, b in data.WEIGHTS) + ". Scores 1-5. Full scoring with formulas is in 07_Competitor_Intelligence.xlsx, sheet Opportunity_Scoring.")
rows = [["#", "Opportunity", "Who pays", "Evidence", "Score"]]
sc = []
for o in data.OPPORTUNITIES:
    s = sum(w * v for (_, w), v in zip(data.WEIGHTS, o[3])); sc.append((s, o))
for i, (s, o) in enumerate(sorted(sc, key=lambda x: -x[0]), 1):
    rows.append([i, o[0], o[1], o[2], f"{s:.2f}"])
table(d, rows, [0.3, 3.3, 1.3, 0.9, 0.5], fs=8)
para(d, "For each top problem we asked ten questions: who has it, how often, what it costs them, what they do today, why the current fix fails, who pays, how much, how fast we can test, what would stop a rival copying, and what kills it. The answers for the top three are in the contrarian theses below and in 14_Assumptions_and_Validation_Tracker.xlsx. None is verified with customers yet.")

h(d, "7. Contrarian theses")
for t in data.THESES:
    h(d, f"{t[0]}. {t[1]}", 3)
    bullets(d, [("Claim:", t[2]), ("Evidence:", t[3]), ("Counter-argument:", t[4]), ("Fails if:", t[5]), ("Cheapest test:", t[6])])
callout(d, "Selected thesis", data.SELECTED_THESIS)

h(d, "8. Competitors and failures")
image(d, T + "losses.png", 5.8, "Figure 2. Profit or loss of Indian produce and agri supply companies (₹ crore). Sources: see 12_Research_Sources.xlsx.")
image(d, T + "funding.png", 5.8, "Figure 3. Indian agritech venture funding by year, Tracxn via Entrackr. Inc42 counts $202M for 2025.")
rows = [["Company", "Model", "Scale / financials", "Lesson for BiGeo", "Threat"]]
for c in data.COMPETITORS: rows.append([c[0], c[2][:70], c[3][:60], c[7][:80], c[8][:30]])
table(d, rows, [1.0, 1.7, 1.4, 1.9, 0.8], fs=7.5)

h(d, "9. Whitespace")
bullets(d, [("Open [Likely]:", "weekly fixed-rate contracts with fill guarantees for planned kitchens, supplied grow-to-order from protected cultivation. Nobody we found sells this in Hyderabad."),
            ("Open but small [Guessing]:", "farmer-income measurement and reporting sold to NGOs and CSR funders, bundled with market linkage."),
            ("Crowded [Certain]:", "quick-commerce sourcing, single-restaurant supply (Hyperpure), consumer subscription boxes (Otipy failed)."),
            ("Hard and capital-heavy [Certain]:", "cold chains, warehouses and buy-first distribution; the funded players lose money here.")])

h(d, "10. What we still do not know")
bullets(d, ["How many planned-menu kitchens Hyderabad has, and their weekly vegetable volume.",
            "Whether they will pay a premium (we model ₹30/kg blended vs ~₹22 farm price) for a fill guarantee.",
            "Where Kheyti's Telangana greenhouses are, their actual harvest logs, and crop calendars.",
            "Shared-freight per-crate rates on the Gajwel/Siddipet–Hyderabad corridor (model assumes ₹1.8/kg).",
            "Buyer payment days in practice (model assumes 15).",
            "Whether Kheyti or donors will pay a per-farmer fee for verified income gains."])
para(d, "Each unknown has an owner, a test and a date in 14_Assumptions_and_Validation_Tracker.xlsx.", italic=True)

h(d, "Sources")
for s in data.SOURCES:
    p = d.add_paragraph(style="List Bullet"); r = p.add_run(f"{s[0]} {s[1]} — {s[2]}, {s[4]}. {s[3]}  [{s[6]}, {s[7]} confidence]"); r.font.size = Pt(8)

print(save(d, "/tmp/claude-0/s/591030749730/scratchpad/build/out/05_Detailed_Market_Research.docx"))
