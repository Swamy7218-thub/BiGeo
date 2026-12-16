"""Build 06_Financial_Model.xlsx with live formulas. Every input is blue; every calc is black."""
import sys
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.workbook.defined_name import DefinedName
from openpyxl.utils import get_column_letter as L

OUT = sys.argv[1]
wb = Workbook()
BLUE = Font(color="1F4FD1", bold=False)
BOLD = Font(bold=True)
H1 = Font(bold=True, size=14, color="FFFFFF")
HFILL = PatternFill("solid", fgColor="14342B")
SUB = PatternFill("solid", fgColor="E6EEE8")
INFILL = PatternFill("solid", fgColor="EEF3FF")
thin = Side(style="thin", color="C9D3CC")
BOX = Border(top=thin, bottom=thin, left=thin, right=thin)
INR = '"₹"#,##0;[Red]-"₹"#,##0'
INR2 = '"₹"#,##0.00;[Red]-"₹"#,##0.00'
PCT = '0.0%;[Red]-0.0%'
NUM = '#,##0;[Red]-#,##0'


def title(ws, text, width=8):
    ws["A1"] = text
    ws["A1"].font = H1
    for c in range(1, width + 1):
        ws.cell(row=1, column=c).fill = HFILL
    ws.row_dimensions[1].height = 26


def name(n, ref):
    wb.defined_names[n] = DefinedName(n, attr_text=ref)


# ---------------- README ----------------
ws = wb.active
ws.title = "README"
title(ws, "BiGeo order-first produce model: how to read this file", 6)
lines = [
    "What this is: a per-day and per-year model of an order-first produce business that buys from greenhouse/FPO farmers near Hyderabad and sells to B2B kitchens.",
    "Status: every number is an ASSUMPTION until real collection runs produce real data. No runs have been done (Dec 2026).",
    "Blue cells are inputs. Black cells are formulas. Change the scenario in Assumptions!C3 (1 = Conservative, 2 = Base, 3 = Aggressive).",
    "GMV vs revenue: in the merchant model we buy and resell, so revenue = GMV. In the brokered model (Capital sheet, ₹50k tier) revenue = commission only.",
    "Gross profit = revenue − farmer procurement cost. Contribution = gross profit − crates, grading, transport. EBITDA = contribution − fixed overhead.",
    "Sheets: Assumptions → Operations (100 kg to 100 t/day) → UnitEconomics → Sensitivity → Capital → FiveYear → Milestones.",
    "Biggest unknowns (validate first): sell price buyers accept, kg per greenhouse per day, wastage at grading, buyer payment days.",
    "Sources for benchmark inputs: see 12_Research_Sources.xlsx. Assumption IDs are tracked in 14_Assumptions_and_Validation_Tracker.xlsx.",
]
for i, t in enumerate(lines, start=3):
    ws.cell(row=i, column=1, value=t)
ws.column_dimensions["A"].width = 150

# ---------------- Assumptions ----------------
A = wb.create_sheet("Assumptions")
title(A, "Assumptions (₹, per kg unless stated). Blue = input.", 7)
A["A3"] = "Scenario selector (1 Conservative, 2 Base, 3 Aggressive)"
A["A3"].font = BOLD
A["C3"] = 2
A["C3"].font = BLUE
A["C3"].fill = INFILL
A["D3"] = '=CHOOSE($C$3,"Conservative","Base","Aggressive")'
name("Scen", "Assumptions!$C$3")
A["A4"] = "Operating design (1 = original deck: own truck per cluster, normal overhead; 2 = redesigned: shared freight under 3 t/day, lean overhead)"
A["A4"].font = BOLD
A["C4"] = 2
A["C4"].font = BLUE
A["C4"].fill = INFILL
A["D4"] = '=CHOOSE($C$4,"Original design","Redesigned")'
name("Design", "Assumptions!$C$4")
hdr = ["Input", "Unit", "Conservative", "Base", "Aggressive", "ACTIVE", "Basis / where it comes from"]
for i, h in enumerate(hdr, 1):
    c = A.cell(row=6, column=i, value=h)
    c.font = BOLD
    c.fill = SUB
rows = [
    ("BuyPrice", "Farmer price paid (mandi modal + grade premium)", "₹/kg", 23, 22, 21, "Assumption A01. Blended cucumber/capsicum/tomato. Check daily vs Agmarknet Bowenpally/Gudimalkapur modal."),
    ("SellPrice", "Delivered sell price to B2B kitchen", "₹/kg", 28, 30, 32, "Assumption A02. Must be tested in buyer interviews; kitchens today buy from local vendors."),
    ("Waste", "Wastage + rejection (share of kg bought)", "%", 0.08, 0.06, 0.04, "Benchmark: NABCONS 2022 tomato loss 11.6% across whole chain; order-first should cut this. A03."),
    ("Pack", "Crates, liners, labels", "₹/kg", 1.0, 0.8, 0.6, "Assumption A04."),
    ("Grade", "Grading, weighing, loading labour", "₹/kg", 1.2, 0.9, 0.7, "Assumption A05. ₹600-700/day labour at 600-800 kg/day."),
    ("BuyerDays", "Buyer payment days", "days", 30, 15, 7, "Assumption A06. Quick-commerce sellers and chains often pay 15-45 days; small kitchens 0-7."),
    ("FarmerDays", "Farmer payment days (weekly UPI)", "days", 7, 7, 7, "Design choice from original deck."),
    ("OpDays", "Operating days per month", "days", 26, 26, 26, "Six days a week."),
    ("SmallCap", "1 t pickup capacity", "kg", 1000, 1000, 1000, "Tata Ace / Bolero class."),
    ("SmallCost", "1 t pickup, cost per round trip (~150 km, driver, diesel)", "₹/trip", 3000, 2800, 2600, "Assumption A07. Hired vehicle, Gajwel/Siddipet belt ↔ Hyderabad."),
    ("MedCap", "4 t truck capacity", "kg", 4000, 4000, 4000, "14-ft truck class."),
    ("MedCost", "4 t truck, cost per round trip", "₹/trip", 7000, 6500, 6000, "Assumption A08."),
    ("LargeCap", "9 t truck capacity", "kg", 9000, 9000, 9000, "19-ft truck class."),
    ("LargeCost", "9 t truck, cost per round trip", "₹/trip", 12000, 11000, 10000, "Assumption A09."),
    ("FuelShare", "Diesel share of trip cost", "%", 0.40, 0.40, 0.40, "Assumption A10."),
    ("CoC", "Cost of working capital (annual)", "%", 0.18, 0.18, 0.18, "Assumption: NBFC/working-capital loan rate."),
    ("CrateCost", "Plastic crate cost", "₹/crate", 250, 250, 250, "Market price, verify with supplier."),
    ("KgPerCrate", "Kg per crate", "kg", 18, 18, 18, ""),
    ("CrateFloat", "Crate float (days of volume in circulation)", "days", 3, 3, 3, ""),
    ("BuyerKg", "Average buyer volume", "kg/day", 120, 150, 200, "Assumption A11. Central kitchen / caterer / restaurant group."),
    ("BuyerLife", "Buyer lifetime", "months", 8, 14, 24, "Assumption A12."),
    ("CAC", "Cost to win one buyer (samples, visits, trial loss)", "₹", 8000, 5000, 3000, "Assumption A13. Founder-led sales."),
    ("KgGH", "Kg per Kheyti greenhouse per calendar day", "kg/day", 10, 12, 15, "Derived: ~200 m² unit; ~1.7 t per 3-month cucumber crop reported (The World, 2023) → ~4-5 t/yr. A14."),
    ("KgFPO", "Kg per open-field FPO farmer per day (supplied to us)", "kg/day", 30, 40, 50, "Assumption A15."),
    ("SvcFee", "Market-linkage service fee per farmer per season", "₹", 0, 300, 600, "Assumption A16. Paid by Kheyti / sponsor, not the farmer. Unvalidated."),
    ("Seasons", "Seasons per year", "count", 2, 2, 2, ""),
    ("CommRate", "Commission rate in brokered model", "%", 0.05, 0.06, 0.08, "Assumption A17."),
    ("SharedRate", "Shared freight, all-in farm-to-Hyderabad (pay per crate on an existing truck)", "₹/kg", 2.2, 1.8, 1.5, "Assumption A18. Redesign lever: ride on vendor/mandi trucks already making the trip. Unvalidated."),
    ("SharedMax", "Max volume that shared freight can absorb", "kg/day", 2000, 3000, 4000, "Assumption A19. Above this, run own hired trucks."),
]
r = 7
for key, label, unit, c, b, a, src in rows:
    A.cell(row=r, column=1, value=label)
    A.cell(row=r, column=2, value=unit)
    for col, v in zip((3, 4, 5), (c, b, a)):
        cell = A.cell(row=r, column=col, value=v)
        cell.font = BLUE
        cell.fill = INFILL
        if unit == "%":
            cell.number_format = PCT
    f = A.cell(row=r, column=6, value=f"=CHOOSE(Scen,C{r},D{r},E{r})")
    f.font = BOLD
    if unit == "%":
        f.number_format = PCT
    A.cell(row=r, column=7, value=src)
    name(key, f"Assumptions!$F${r}")
    r += 1
r += 1
A.cell(row=r, column=1, value="Derived").font = BOLD
r += 1
A.cell(row=r, column=1, value="Contribution per kg BOUGHT before transport")
A.cell(row=r, column=2, value="₹/kg")
A.cell(row=r, column=6, value="=(1-Waste)*SellPrice-BuyPrice-Pack-Grade").number_format = INR2
name("CPKB", f"Assumptions!$F${r}")
r += 1
A.cell(row=r, column=1, value="Gross margin % (revenue − farmer cost) / revenue")
A.cell(row=r, column=6, value="=((1-Waste)*SellPrice-BuyPrice)/((1-Waste)*SellPrice)").number_format = PCT
r += 1
A.cell(row=r, column=1, value="Working capital per 1 kg/day bought")
A.cell(row=r, column=2, value="₹")
A.cell(row=r, column=6, value="=MAX(0,(1-Waste)*SellPrice*BuyerDays-BuyPrice*(FarmerDays-1))").number_format = INR
name("WCperKg", f"Assumptions!$F${r}")
for col, w in zip("ABCDEFG", (58, 10, 13, 11, 12, 12, 95)):
    A.column_dimensions[col].width = w

# ---------------- Operations ----------------
O = wb.create_sheet("Operations")
title(O, "Operations at 100 kg to 100 t per day (active scenario)", 9)
tiers = [100, 500, 1000, 5000, 10000, 50000, 100000]
overhead = [15000, 45000, 120000, 500000, 900000, 3500000, 6500000]
lean = [10000, 30000, 60000, 250000, 450000, 1800000, 3200000]
O["A3"] = "Columns = daily kg bought from farmers. Overhead row is an input per tier (team, pack point, software)."
O.cell(row=4, column=1, value="Line").font = BOLD
for j, t in enumerate(tiers):
    c = O.cell(row=4, column=3 + j, value=f"{t/1000:g} t/day" if t >= 1000 else f"{t} kg/day")
    c.font = BOLD
    c.fill = SUB
lab = {}
spec = [
    ("kg", "Kg bought per day", None, NUM),
    ("sold", "Kg sold per day", "={kg}*(1-Waste)", NUM),
    ("rev", "Revenue per day (= GMV, merchant model)", "={sold}*SellPrice", INR),
    ("cogs", "Farmer procurement cost per day", "={kg}*BuyPrice", INR),
    ("gp", "Gross profit per day", "={rev}-{cogs}", INR),
    ("gm", "Gross margin %", "=IF({rev}=0,0,{gp}/{rev})", PCT),
    ("wv", "  memo: value of produce wasted", "={kg}*Waste*BuyPrice", INR),
    ("pack", "Crates & packaging", "={kg}*Pack", INR),
    ("grade", "Grading & loading labour", "={kg}*Grade", INR),
    ("veh", "Vehicle used", '=IF(AND(Design=2,{kg}<=SharedMax),"shared freight",IF({kg}<=1500,"1 t pickup","4 t / 9 t mix"))', None),
    ("trips", "Own truck trips per day (0 = shared freight)", "=IF(AND(Design=2,{kg}<=SharedMax),0,IF({kg}<=1500,ROUNDUP({kg}/SmallCap,0),MIN(ROUNDUP({kg}/LargeCap,0),INT({kg}/LargeCap)+ROUNDUP(MOD({kg},LargeCap)/MedCap,0))))", NUM),
    ("trans", "Transport cost per day", "=IF(AND(Design=2,{kg}<=SharedMax),{kg}*SharedRate,IF({kg}<=1500,ROUNDUP({kg}/SmallCap,0)*SmallCost,MIN(ROUNDUP({kg}/MedCap,0)*MedCost,ROUNDUP({kg}/LargeCap,0)*LargeCost,INT({kg}/LargeCap)*LargeCost+ROUNDUP(MOD({kg},LargeCap)/MedCap,0)*MedCost)))", INR),
    ("tpk", "Transport ₹ per kg sold", "=IF({sold}=0,0,{trans}/{sold})", INR2),
    ("contrib", "Contribution per day", "={gp}-{pack}-{grade}-{trans}", INR),
    ("cpk", "Contribution per kg sold", "=IF({sold}=0,0,{contrib}/{sold})", INR2),
    ("cm", "Contribution margin %", "=IF({rev}=0,0,{contrib}/{rev})", PCT),
    ("ovo", "Fixed overhead per month, original design (input)", None, INR),
    ("ovl", "Fixed overhead per month, lean redesign (input)", None, INR),
    ("ovm", "Fixed overhead per month (active design)", "=CHOOSE(Design,{ovo},{ovl})", INR),
    ("ovd", "Fixed overhead per day", "={ovm}/OpDays", INR),
    ("ebd", "EBITDA per day", "={contrib}-{ovd}", INR),
    ("revm", "Revenue per month", "={rev}*OpDays", INR),
    ("ebm", "EBITDA per month", "={ebd}*OpDays", INR),
    ("wc", "Working capital tied up", "=MAX(0,{rev}*BuyerDays-{cogs}*(FarmerDays-1))", INR),
    ("crates", "Crates capex", "=ROUNDUP({kg}/KgPerCrate,0)*CrateFloat*CrateCost", INR),
    ("ic", "Invested capital (WC + crates)", "={wc}+{crates}", INR),
    ("fin", "Finance cost per month", "={wc}*CoC/12", INR),
    ("net", "Net cash profit per month (EBITDA − finance)", "={ebm}-{fin}", INR),
    ("burn", "Monthly cash burn (if negative)", "=MIN(0,{net})", INR),
    ("roic", "Return on invested capital (annual)", "=IF({ic}=0,0,{net}*12/{ic})", PCT),
    ("be", "Break-even kg/day with this vehicle & overhead", "=IF(CPKB<=0,\"never\",({trans}+{ovd})/CPKB)", NUM),
]
row = 5
for key, label, _, _ in spec:
    lab[key] = row
    row += 1
for key, label, f, fmt in spec:
    rr = lab[key]
    O.cell(row=rr, column=1, value=label)
    for j in range(len(tiers)):
        col = L(3 + j)
        refs = {k: f"{col}{v}" for k, v in lab.items()}
        if key == "kg":
            cell = O.cell(row=rr, column=3 + j, value=tiers[j])
            cell.font = BLUE
            cell.fill = INFILL
        elif key in ("ovo", "ovl"):
            cell = O.cell(row=rr, column=3 + j, value=(overhead if key == "ovo" else lean)[j])
            cell.font = BLUE
            cell.fill = INFILL
        else:
            cell = O.cell(row=rr, column=3 + j, value=f.format(**refs))
        if fmt:
            cell.number_format = fmt
    if key in ("contrib", "ebd", "net", "roic"):
        O.cell(row=rr, column=1).font = BOLD
O.column_dimensions["A"].width = 50
O.column_dimensions["B"].width = 2
for j in range(len(tiers)):
    O.column_dimensions[L(3 + j)].width = 15
OPS = lab  # row index map

# ---------------- UnitEconomics ----------------
U = wb.create_sheet("UnitEconomics")
title(U, "Unit economics: one kg, one buyer (active scenario, 1 t/day column)", 4)
ue = [
    ("Sell price per kg sold", "=SellPrice"),
    ("Revenue per kg BOUGHT (after wastage)", "=(1-Waste)*SellPrice"),
    ("Less: farmer price", "=-BuyPrice"),
    ("Less: crates & packaging", "=-Pack"),
    ("Less: grading & loading", "=-Grade"),
    ("Less: transport per kg bought (1 t/day, active design)", f"=-Operations!E{OPS['trans']}/Operations!E{OPS['kg']}"),
    ("Contribution per kg bought (1 t/day)", "=SUM(C5:C9)"),
    ("Contribution per kg bought (10 t/day)", f"=Operations!G{OPS['contrib']}/Operations!G{OPS['kg']}"),
]
U["A3"] = "Per-kg waterfall"
U["A3"].font = BOLD
for i, (l, f) in enumerate(ue):
    U.cell(row=4 + i, column=1, value=l)
    U.cell(row=4 + i, column=3, value=f).number_format = INR2
U.cell(row=10, column=1).font = BOLD
U["A14"] = "Buyer economics"
U["A14"].font = BOLD
be = [
    ("Average buyer volume (kg/day)", "=BuyerKg", NUM),
    ("Monthly contribution per buyer at 5 t/day scale", f"=BuyerKg*OpDays*Operations!F{OPS['cpk']}", INR),
    ("Buyer lifetime (months)", "=BuyerLife", NUM),
    ("Lifetime value (contribution)", "=C16*C17", INR),
    ("Cost to acquire one buyer (CAC)", "=CAC", INR),
    ("LTV / CAC", "=IF(C19=0,0,C18/C19)", "0.0x"),
    ("CAC payback (months)", "=IF(C16<=0,\"never\",C19/C16)", "0.0"),
    ("Payment collection period (days)", "=BuyerDays", NUM),
    ("Cash cycle (buyer days − farmer days)", "=BuyerDays-FarmerDays", NUM),
]
for i, (l, f, fmt) in enumerate(be):
    U.cell(row=15 + i, column=1, value=l)
    c = U.cell(row=15 + i, column=3, value=f)
    c.number_format = fmt
U.column_dimensions["A"].width = 55
U.column_dimensions["C"].width = 16

# ---------------- Sensitivity ----------------
S = wb.create_sheet("Sensitivity")
title(S, "Sensitivity: monthly net cash profit at 1 t/day and 10 t/day", 6)
S["A3"] = "Each row changes ONE input from the active scenario and design. 1 t/day: shared freight (redesign) or one 1 t pickup (original). 10 t/day: one 9 t + one 4 t truck."
hd = ["Shock", "Sell price ×", "Buy price ×", "Wastage +pp", "Fuel +%", "Buyer days +", "Volume ×", "1 t/day: net ₹/month", "10 t/day: net ₹/month"]
for i, h in enumerate(hd, 1):
    c = S.cell(row=5, column=i, value=h)
    c.font = BOLD
    c.fill = SUB
shocks = [
    ("Base (active scenario)", 1, 1, 0, 0, 0, 1),
    ("Sell price −10%", 0.9, 1, 0, 0, 0, 1),
    ("Sell price +10%", 1.1, 1, 0, 0, 0, 1),
    ("Procurement cost +10%", 1, 1.1, 0, 0, 0, 1),
    ("Spoilage +5 points", 1, 1, 0.05, 0, 0, 1),
    ("Fuel +20%", 1, 1, 0, 0.2, 0, 1),
    ("Buyer pays 15 days later", 1, 1, 0, 0, 15, 1),
    ("Demand −30% (same trucks)", 1, 1, 0, 0, 0, 0.7),
    ("Bad week: price −10%, spoilage +5pp", 0.9, 1, 0.05, 0, 0, 1),
]


def net_formula(r, kg, trips, tripcost, ovcell):
    kgx = f"({kg}*G{r})"
    w = f"(Waste+D{r})"
    rev = f"{kgx}*(1-{w})*SellPrice*B{r}"
    cogs = f"{kgx}*BuyPrice*C{r}"
    var = f"{kgx}*(Pack+Grade)"
    tr = f"{trips}*{tripcost}*(1+FuelShare*E{r})"
    ebd = f"({rev}-{cogs}-{var}-{tr}-{ovcell}/OpDays)"
    wc = f"MAX(0,{rev}*(BuyerDays+F{r})-{cogs}*(FarmerDays-1))"
    return f"={ebd}*OpDays-{wc}*CoC/12"


for i, s in enumerate(shocks):
    r = 6 + i
    S.cell(row=r, column=1, value=s[0])
    for j, v in enumerate(s[1:]):
        c = S.cell(row=r, column=2 + j, value=v)
        c.font = BLUE
        c.fill = INFILL
    S.cell(row=r, column=8, value=net_formula(r, 1000, "1", "IF(Design=2,1000*G%d*SharedRate,SmallCost)" % r, f"Operations!E{OPS['ovm']}")).number_format = INR
    S.cell(row=r, column=9, value=net_formula(r, 10000, "1", "(LargeCost+MedCost)", f"Operations!G{OPS['ovm']}")).number_format = INR
S.column_dimensions["A"].width = 38
for c in "BCDEFG":
    S.column_dimensions[c].width = 12
S.column_dimensions["H"].width = 22
S.column_dimensions["I"].width = 22

# ---------------- Capital ----------------
C = wb.create_sheet("Capital")
title(C, "What each amount of starting capital can realistically buy", 9)
hd = ["Starting capital", "Operating model", "Setup cost (scales, crates seed, pack point)", "Planned overhead / month", "Months of overhead held back", "Cash left for working capital", "Max kg/day the cash supports", "Realistic kg/day target", "What you can prove"]
for i, h in enumerate(hd, 1):
    c = C.cell(row=4, column=i, value=h)
    c.font = BOLD
    c.fill = SUB
    c.alignment = Alignment(wrap_text=True, vertical="top")
cap = [
    (50000, "Brokered only: buyer pays farmer directly; we take commission. No inventory.", 10000, 10000, 2, 300, "One buyer, 10 paid deliveries, real wastage and handover-time data."),
    (100000, "Brokered + a few merchant runs with prepaid or 7-day buyers.", 20000, 15000, 3, 300, "Two buyers paying; first ₹1 lakh revenue; per-kg cost sheet."),
    (500000, "Merchant model, one cluster, hired 1 t pickup, 7-15 day buyer terms.", 60000, 45000, 3, 800, "Break-even on one truck route; fill rate ≥ 95%."),
    (1000000, "Merchant model, one cluster + FPO top-up, 2 staff.", 100000, 120000, 3, 1200, "Positive contribution at ~1 t/day with 5-8 buyers."),
    (2500000, "Two clusters, 4 t truck, field coordinator, simple software.", 250000, 250000, 4, 3000, "Repeatable cluster playbook; second cluster cheaper than first."),
    (10000000, "Four clusters, 10 t/day, ops team, forecasting MVP, WC line.", 800000, 900000, 6, 10000, "Regional supplier with 40-70 buyers; data moat starts."),
]
for i, (amt, model, setup, ovh, months, target, proof) in enumerate(cap):
    r = 5 + i
    vals = [amt, model, setup, ovh, months]
    for j, v in enumerate(vals):
        c = C.cell(row=r, column=1 + j, value=v)
        if j != 1:
            c.font = BLUE
            c.fill = INFILL
            c.number_format = INR if j in (0, 2, 3) else NUM
        c.alignment = Alignment(wrap_text=True, vertical="top")
    C.cell(row=r, column=6, value=f"=A{r}-C{r}-D{r}*E{r}").number_format = INR
    if i == 0:
        C.cell(row=r, column=7, value="=\"no WC needed\"")
    else:
        C.cell(row=r, column=7, value=f"=IF(F{r}<=0,0,F{r}/(WCperKg+CrateFloat*CrateCost/KgPerCrate))").number_format = NUM
    t = C.cell(row=r, column=8, value=target)
    t.font = BLUE
    t.fill = INFILL
    t.number_format = NUM
    C.cell(row=r, column=9, value=proof).alignment = Alignment(wrap_text=True, vertical="top")
C["A12"] = "Commission revenue at ₹50k tier (brokered, 300 kg/day, per month):"
C["F12"] = "=300*SellPrice*CommRate*OpDays"
C["F12"].number_format = INR
for col, w in zip("ABCDEFGHI", (16, 48, 18, 16, 14, 18, 18, 16, 50)):
    C.column_dimensions[col].width = w

# ---------------- FiveYear ----------------
F = wb.create_sheet("FiveYear")
title(F, "Five-year projection (active scenario). Volume is the main assumption.", 8)
F["A3"] = "Scenario volume multiplier"
F["C3"] = "=CHOOSE(Scen,0.5,1,1.6)"
F["D3"] = "Conservative = half of base volume; Aggressive = 1.6× base."
yrs = ["Year 1 (2027)", "Year 2", "Year 3", "Year 4", "Year 5"]
for j, y in enumerate(yrs):
    c = F.cell(row=5, column=3 + j, value=y)
    c.font = BOLD
    c.fill = SUB
base_kg = [600, 3000, 10000, 25000, 50000]
tpk_ref = ["E", "F", "G", "H", "H"]  # Operations tier column used for transport ₹/kg
ovh = [1800000, 6000000, 16000000, 32000000, 55000000]
ovh_lean = [1000000, 3500000, 7500000, 16000000, 28000000]
heads = [3, 10, 35, 80, 150]
frows = {}
spec5 = [
    ("kgb", "Base-case kg bought per day (avg over year, input)"),
    ("kg", "Kg bought per day (scenario)"),
    ("kgy", "Kg sold per year"),
    ("gmv", "GMV = merchant revenue"),
    ("farm", "Farmers supplying (35% greenhouse, 65% FPO by kg)"),
    ("svc", "Service-fee revenue (Kheyti/sponsor-funded)"),
    ("rev", "Total revenue"),
    ("cogs", "Farmer procurement cost"),
    ("gp", "Gross profit"),
    ("gm", "Gross margin %"),
    ("tpk", "Transport ₹/kg sold (from Operations tier)"),
    ("var", "Packaging + grading + transport"),
    ("contrib", "Contribution"),
    ("cm", "Contribution margin %"),
    ("ovo", "Fixed overhead, original design (input)"),
    ("ovl", "Fixed overhead, lean redesign (input)"),
    ("ovh", "Fixed overhead incl. team, tech, rent (active design)"),
    ("ebitda", "EBITDA (≈ net profit before tax & interest)"),
    ("wc", "Working capital at year end"),
    ("fin", "Finance cost on WC"),
    ("np", "Net profit before tax"),
    ("cum", "Cumulative cash need (losses + WC)"),
    ("hc", "Team size (input)"),
]
for i, (k, l) in enumerate(spec5):
    frows[k] = 6 + i
    F.cell(row=6 + i, column=1, value=l)
for j in range(5):
    col = L(3 + j)
    R = {k: f"{col}{v}" for k, v in frows.items()}
    prev = L(2 + j)
    f = {
        "kgb": base_kg[j],
        "kg": f"={R['kgb']}*$C$3",
        "kgy": f"={R['kg']}*(1-Waste)*OpDays*12",
        "gmv": f"={R['kgy']}*SellPrice",
        "farm": f"=ROUND({R['kg']}*0.35/KgGH+{R['kg']}*0.65/KgFPO,0)",
        "svc": f"={R['kg']}*0.35/KgGH*SvcFee*Seasons",
        "rev": f"={R['gmv']}+{R['svc']}",
        "cogs": f"={R['kg']}*OpDays*12*BuyPrice",
        "gp": f"={R['rev']}-{R['cogs']}",
        "gm": f"=IF({R['rev']}=0,0,{R['gp']}/{R['rev']})",
        "tpk": f"=Operations!{tpk_ref[j]}{OPS['tpk']}",
        "var": f"={R['kg']}*OpDays*12*(Pack+Grade)+{R['kgy']}*{R['tpk']}",
        "contrib": f"={R['gp']}-{R['var']}",
        "cm": f"=IF({R['rev']}=0,0,{R['contrib']}/{R['rev']})",
        "ovo": ovh[j],
        "ovl": ovh_lean[j],
        "ovh": f"=CHOOSE(Design,{R['ovo']},{R['ovl']})",
        "ebitda": f"={R['contrib']}-{R['ovh']}",
        "wc": f"={R['kg']}*WCperKg",
        "fin": f"={R['wc']}*CoC",
        "np": f"={R['ebitda']}-{R['fin']}",
        "cum": (f"=MAX(0,-{R['np']})+{R['wc']}" if j == 0 else f"={prev}{frows['cum']}+MAX(0,-{R['np']})+({R['wc']}-{prev}{frows['wc']})"),
        "hc": heads[j],
    }
    for k, v in f.items():
        c = F.cell(row=frows[k], column=3 + j, value=v)
        if k in ("kgb", "ovo", "ovl", "hc"):
            c.font = BLUE
            c.fill = INFILL
        c.number_format = PCT if k in ("gm", "cm") else (INR2 if k == "tpk" else (NUM if k in ("kgb", "kg", "kgy", "farm", "hc") else INR))
for k in ("rev", "gp", "contrib", "ebitda", "np"):
    F.cell(row=frows[k], column=1).font = BOLD
F.column_dimensions["A"].width = 52
F.column_dimensions["B"].width = 2
for j in range(5):
    F.column_dimensions[L(3 + j)].width = 17

# ---------------- Milestones ----------------
M = wb.create_sheet("Milestones")
title(M, "What ₹1 Cr, ₹10 Cr, ₹100 Cr and ₹1,000 Cr of annual revenue require", 6)
targets = [1e7, 1e8, 1e9, 1e10]
labels = ["₹1 crore", "₹10 crore", "₹100 crore", "₹1,000 crore"]
for j, t in enumerate(labels):
    c = M.cell(row=4, column=3 + j, value=t)
    c.font = BOLD
    c.fill = SUB
mrows = [
    ("tgt", "Annual revenue target", INR),
    ("kgs", "Kg SOLD per day needed", NUM),
    ("kgb", "Kg BOUGHT per day", NUM),
    ("buy", "B2B buyers needed (at average volume)", NUM),
    ("gh", "Greenhouses needed if 100% greenhouse supply", NUM),
    ("mix", "Farmers needed at 35% greenhouse / 65% FPO mix", NUM),
    ("clus", "Clusters (≈300 farmers each)", NUM),
    ("truck", "9 t truck-trips per day", NUM),
    ("gp", "Gross profit per year (active scenario)", INR),
    ("wc", "Working capital required", INR),
    ("team", "Team size (estimate, input)", NUM),
    ("geo", "Geography (estimate)", None),
]
teams = [4, 15, 90, 600]
geos = ["1-2 clusters near Hyderabad", "Hyderabad metro, 4-6 clusters", "Telangana + 2 more metros", "6-10 states; comparable to Ninjacart today"]
for i, (k, l, fmt) in enumerate(mrows):
    M.cell(row=5 + i, column=1, value=l)
mr = {k: 5 + i for i, (k, _, _) in enumerate(mrows)}
for j in range(4):
    col = L(3 + j)
    R = {k: f"{col}{v}" for k, v in mr.items()}
    vals = {
        "tgt": targets[j],
        "kgs": f"={R['tgt']}/(SellPrice*OpDays*12)",
        "kgb": f"={R['kgs']}/(1-Waste)",
        "buy": f"=ROUNDUP({R['kgs']}/BuyerKg,0)",
        "gh": f"=ROUNDUP({R['kgb']}/KgGH,0)",
        "mix": f"=ROUNDUP({R['kgb']}*0.35/KgGH+{R['kgb']}*0.65/KgFPO,0)",
        "clus": f"=ROUNDUP({R['mix']}/300,0)",
        "truck": f"=ROUNDUP({R['kgb']}/LargeCap,0)",
        "gp": f"={R['tgt']}-{R['kgb']}*OpDays*12*BuyPrice",
        "wc": f"={R['kgb']}*WCperKg",
        "team": teams[j],
        "geo": geos[j],
    }
    for k, v in vals.items():
        c = M.cell(row=mr[k], column=3 + j, value=v)
        fmt = dict((a, b) for a, _, b in mrows)[k]
        if fmt:
            c.number_format = fmt
        if k in ("tgt", "team", "geo"):
            c.font = BLUE
            c.fill = INFILL
        c.alignment = Alignment(wrap_text=True)
M["A19"] = "Reality check: Ninjacart reported ₹1,634 Cr operating revenue and a ₹256 Cr loss in FY25 (PTI, 26 Dec 2025). Scale alone does not make this profitable."
M.column_dimensions["A"].width = 50
M.column_dimensions["B"].width = 2
for j in range(4):
    M.column_dimensions[L(3 + j)].width = 22

for s in wb.worksheets:
    s.freeze_panes = "A2" if s.title == "README" else "B6" if s.title in ("Operations",) else None
wb.save(OUT)
print("saved", OUT)
