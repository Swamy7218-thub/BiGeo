import sys
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.table import Table, TableStyleInfo
from openpyxl.formatting.rule import ColorScaleRule
from data import *
OUT=sys.argv[1]
H1=Font(bold=True,size=14,color="FFFFFF"); HF=PatternFill("solid",fgColor="14342B")
BOLD=Font(bold=True); SUB=PatternFill("solid",fgColor="E6EEE8"); BLUE=Font(color="1F4FD1"); INF=PatternFill("solid",fgColor="EEF3FF")
WR=Alignment(wrap_text=True,vertical="top")
def sheet(wb,title,head,rows,widths,first=False,note=None,tname=None):
    ws=wb.active if first else wb.create_sheet()
    ws.title=title[:31]
    ws["A1"]=title; ws["A1"].font=H1
    for c in range(1,len(head)+1): ws.cell(row=1,column=c).fill=HF
    r0=3
    if note: ws["A2"]=note; ws["A2"].alignment=Alignment(wrap_text=False)
    for j,h in enumerate(head,1):
        c=ws.cell(row=r0,column=j,value=h); c.font=BOLD; c.fill=SUB; c.alignment=WR
    for i,row in enumerate(rows):
        for j,v in enumerate(row,1):
            c=ws.cell(row=r0+1+i,column=j,value=v); c.alignment=WR
    for j,w in enumerate(widths): ws.column_dimensions[chr(65+j)].width=w
    ws.freeze_panes=ws.cell(row=r0+1,column=2)
    if tname and rows:
        from openpyxl.utils import get_column_letter as L
        t=Table(displayName=tname,ref=f"A{r0}:{L(len(head))}{r0+len(rows)}")
        t.tableStyleInfo=TableStyleInfo(name="TableStyleLight9",showRowStripes=True); ws.add_table(t)
    return ws

which=sys.argv[2]
wb=Workbook()
if which=="07":
    sheet(wb,"Competitors",["Company","Type","Business model","Latest scale / financials","Procurement","Working-capital exposure","What happened","Lesson for us","Threat to us","Source IDs","Confidence"],
          COMPETITORS,[22,20,36,34,24,16,30,40,18,10,11],first=True,note=ACCESS_NOTE,tname="Competitors")
    # opportunity scoring with formulas
    ws=wb.create_sheet("Opportunity_Scoring")
    ws["A1"]="Top 20 opportunities, weighted score (edit blue weights/scores; score and rank update)"; ws["A1"].font=H1
    for c in range(1,13): ws.cell(row=1,column=c).fill=HF
    ws["A3"]="Weights"; ws["A3"].font=BOLD
    for j,(n,w) in enumerate(WEIGHTS):
        ws.cell(row=2,column=4+j,value=n).font=BOLD
        c=ws.cell(row=3,column=4+j,value=w); c.font=BLUE; c.fill=INF; c.number_format="0%"
    ws.cell(row=3,column=10,value="=SUM(D3:I3)").number_format="0%"
    head=["Opportunity","Who pays","Evidence status"]+[n for n,_ in WEIGHTS]+["Weighted score (1-5)","Rank"]
    for j,h in enumerate(head,1):
        c=ws.cell(row=5,column=j,value=h); c.font=BOLD; c.fill=SUB; c.alignment=WR
    n=len(OPPORTUNITIES)
    for i,(o,who,ev,sc) in enumerate(OPPORTUNITIES):
        r=6+i
        ws.cell(row=r,column=1,value=o).alignment=WR; ws.cell(row=r,column=2,value=who).alignment=WR; ws.cell(row=r,column=3,value=ev).alignment=WR
        for j,s in enumerate(sc):
            c=ws.cell(row=r,column=4+j,value=s); c.font=BLUE; c.fill=INF
        ws.cell(row=r,column=10,value=f"=SUMPRODUCT(D{r}:I{r},$D$3:$I$3)").number_format="0.00"
        ws.cell(row=r,column=11,value=f"=RANK(J{r},$J$6:$J${5+n})")
    ws.conditional_formatting.add(f"J6:J{5+n}",ColorScaleRule(start_type="min",start_color="F8E6D8",end_type="max",end_color="9CCB9F"))
    ws.cell(row=7+n,column=1,value="Scores are the analyst's judgement (1 = weak, 5 = strong) from desk research. Pain and willingness to pay are NOT field-validated. Re-score after 15 buyer and 15 farmer interviews.")
    for col,w in zip("ABCDEFGHIJK",[70,22,26,11,11,11,11,11,11,13,7]): ws.column_dimensions[col].width=w
    ws.freeze_panes="B6"
    wsp=[("Model to AVOID","Why","Evidence"),
         ("Buy-first inventory trading","You carry unsold stock; wastage hits you","Ninjacart, WayCool losses (S01,S05)"),
         ("Owning warehouses, cold rooms and fleets early","Fixed cost before density","WayCool ₹686 Cr loss FY23 (S05)"),
         ("Consumer delivery / subscription","Quick commerce out-executes; high delivery cost","Otipy shut 2025 (S04); KisanKonnect loss ~30% of revenue (S09)"),
         ("Selling to small restaurants","Hyperpure and local vendors already serve them with credit","Hyperpure 44,000+ restaurants (S10)"),
         ("Pure data / forecasting SaaS to farmers or FPOs","Low willingness to pay","Gro Intelligence shut (S36)"),
         ("","",""),
         ("Mechanism to LEARN FROM","Who does it","How we use it"),
         ("Collection centres with grading at source","Zepto (S30)","One pack point per cluster, grade before the truck"),
         ("Buying through FPOs","Swiggy Instamart sellers (S31)","FPO top-up to fill trucks"),
         ("Profit from finance on non-perishables","Arya.ag (S08)","Later: partner NBFC for buyer invoice finance, not our balance sheet"),
         ("Dropping low-margin segments fast","Ninjacart FY25 (S01)","Drop any crop that loses money after 4 weeks"),
         ("","",""),
         ("WHITESPACE (where we can win)","Why it is open","Test"),
         ("Planned-menu kitchens (IT-campus caterers, hostels, central kitchens) wanting weekly fixed rates","Too small for Ninjacart's focus, too planned for mandi vendors' day-to-day model","10 pitches, 3 trials (H01)"),
         ("Market linkage for protected-cultivation smallholders","Kheyti asked the market for it via Flashpoint","90-day pilot"),
         ("Local substitution of long-haul greenhouse crops in Telangana","State imports ~6 lakh MT/yr (S17)","Bowenpally origin survey (H05)")]
    ws=sheet(wb,"Whitespace_and_Lessons",list(wsp[0]),wsp[1:],[60,55,55])
    for r in (3,10,16):
        for c in range(1,4): ws.cell(row=r,column=c).font=BOLD
    pos=[("Company","Asset intensity (1 light - 5 heavy)","Buyer focus (1 consumer - 5 planned B2B)","Note")]+[
        ("Ninjacart",4,4,"Retail + HoReCa"),("WayCool",5,3,"Full stack"),("DeHaat",3,2,"Farmer-side inputs"),("Hyperpure",4,3,"Restaurants"),
        ("Zepto",5,1,"Consumer QC"),("Blinkit",5,1,"Consumer QC"),("KisanKonnect",4,1,"Consumer"),("Otipy (closed)",3,1,"Subscription"),
        ("Arya.ag",4,3,"Grain storage/finance"),("Mandi vendors",2,3,"Day-to-day, credit"),("BiGeo (proposed)",1,5,"Order-first, planned kitchens")]
    sheet(wb,"Positioning_Matrix",list(pos[0]),pos[1:],[22,30,34,30],note="Positions are analyst judgement for the competitive matrix slide.")
elif which=="12":
    sheet(wb,"Sources",["ID","Claim","Source","URL","Publication date","Relevant data","Label","Confidence"],SOURCES,[6,32,30,60,12,70,20,12],first=True,note=ACCESS_NOTE,tname="Sources")
    ws=wb.create_sheet("Labels"); 
    for i,(a,b) in enumerate([("Label","Meaning"),("Verified fact","Reported by a named source; number seen in search summary"),("Industry benchmark","Database or secondary estimate; directionally useful"),("Calculated estimate","Our arithmetic on cited inputs"),("Business assumption","Our planning input; to be replaced by field data"),("Unvalidated hypothesis","Belief that needs an interview or experiment"),("Future projection","Model output; depends on assumptions")],1):
        ws.cell(row=i,column=1,value=a).font=BOLD if i==1 else Font(); ws.cell(row=i,column=2,value=b)
    ws.column_dimensions["A"].width=24; ws.column_dimensions["B"].width=80
elif which=="14":
    rows=[a+("Not started","","","") for a in ASSUMPTIONS]
    sheet(wb,"Tracker",["ID","Assumption / hypothesis","Value used in model","Type","How to validate","Owner","By when","Kill or pivot criterion","Status","Evidence collected","Result value","Date checked"],rows,[6,48,22,20,50,16,11,46,12,40,14,12],first=True,note="Update weekly. Change model inputs in 06_Financial_Model.xlsx when a result comes in.",tname="Tracker")
    ws=wb["Tracker"]
    from openpyxl.worksheet.datavalidation import DataValidation
    dv=DataValidation(type="list",formula1='"Not started,In progress,Validated,Invalidated,Pivot"',allow_blank=True); ws.add_data_validation(dv); dv.add(f"I4:I{3+len(rows)}")
    ws.cell(row=5+len(rows),column=1,value="Validated count"); ws.cell(row=5+len(rows),column=2,value=f'=COUNTIF(I4:I{3+len(rows)},"Validated")')
    ws.cell(row=6+len(rows),column=1,value="Invalidated count"); ws.cell(row=6+len(rows),column=2,value=f'=COUNTIF(I4:I{3+len(rows)},"Invalidated")')
elif which=="10":
    P=[ # phase, days, activity, owner, budget, tech, target, kpi, risk, go/no-go
    ("Days 1-7","1","Decide and write down founder time split between BiGeo and AcquaHT","Founder",0,"—","Written decision","Decision made","Split focus kills both","Do not pitch Kheyti until decided"),
    ("Days 1-7","1-2","Download 90 days of mandi prices (data.gov.in / Agmarknet) for cucumber, capsicum, tomato, beans, gourds at Bowenpally, Gudimalkapur, Gajwel, Siddipet","Founder",0,"Google Sheets","Price baseline","Modal price table ready","Data gaps","—"),
    ("Days 1-7","2-3","Two early mornings at Bowenpally: record origin, grade, price of 6 greenhouse crops","Founder",2000,"Phone, sheet","30 price/origin records","H05 answered","Traders won't talk","—"),
    ("Days 1-7","3-4","List 40 planned-menu kitchens: IT-campus caterers (Gachibowli, HITEC City), hostels, central kitchens, hospital canteens","Founder",0,"LinkedIn, Google Maps","40 named leads","List complete","—","—"),
    ("Days 1-7","4-7","Visit/call 10 kitchens with the buyer script; ask current price, volume, pain, payment terms","Founder",3000,"WhatsApp","10 conversations","≥ 3 say they would trial","No interest","If 0 of 10 interested → test restaurant chains next week"),
    ("Days 1-7","5-6","Get 3 pickup quotes and 10 shared-freight per-crate quotes on Gajwel/Siddipet–Hyderabad corridor","Founder",1000,"Phone","13 quotes","A07, A18 answered","Rates above ₹2.5/kg","—"),
    ("Days 1-7","7","Send Kheyti/Flashpoint the 90-day pilot proposal (04 deck) and ask for one cluster","Founder",0,"Email","Meeting booked","Meeting date","No reply","Follow up through T-Hub"),
    ("Days 8-30","8-14","Interview 15 Kheyti farmers in one cluster (questionnaire 11); map greenhouses, planting dates, crops","Founder + Kheyti field staff",8000,"Google Form, maps","15 interviews, 25 greenhouses mapped","Supply forecast by week","Kheyti access delayed","If no access by day 21 → use non-Kheyti polyhouse farmers + FPO"),
    ("Days 8-30","10-20","Sign 3 buyers to a 4-week trial: weekly rate, 95% fill promise, 7-15 day payment","Founder",10000,"Written 1-page agreement","3 signed trials","Signed trials","Buyers want credit 30+ days","< 2 signed by day 25 → stop and re-target"),
    ("Days 8-30","15-20","Set up order desk: WhatsApp order form → Google Sheet → harvest list → trip sheet","Founder",0,"WhatsApp Business, Sheets, existing planner","Order flow works end-to-end","Dry run done","—","—"),
    ("Days 8-30","20-30","First 6 paid runs (2/week); log kg, km, crates, rejections, handover time, rupees","Founder + 1 helper",60000,"Sheets, scale, crates","6 runs; first ₹1 lakh revenue","Contribution per kg; fill rate","Rejections > 10%","If contribution/kg < 0 on all crops → stop"),
    ("Days 31-60","31-60","Run 3×/week; add FPO top-up for open-field crops; aim 300-500 kg/run","Founder + field coordinator",90000,"Same","3-5 buyers; 300-500 kg/run","Fill rate ≥ 95%; on-time handover ≥ 80%","Supply short","Fill rate < 90% for 2 weeks → fix supply before adding buyers"),
    ("Days 31-60","40-50","Weekly farmer payment by UPI every Friday; farmer statement on WhatsApp","Founder",0,"UPI","100% paid on time","Paid on time %","Cash gap","Never miss a farmer payment"),
    ("Days 31-60","45-60","Simple harvest forecast: planting date + crop curve; compare with actual kg weekly","Founder",0,"Python / Sheets","Forecast vs actual table","Forecast error %","Not enough data","—"),
    ("Days 61-90","61-80","Daily runs where volume allows; 5-8 buyers; 800 kg-1 t/day target","Founder + 2 staff",150000,"Same + light app","5-8 buyers; ₹4-7 lakh revenue/month","Contribution margin ≥ 5%","Price pressure","—"),
    ("Days 61-90","80-85","Ask Kheyti for paid commitment (service fee or co-funded pilot extension)","Founder",0,"—","Signed term sheet","Kheyti budget committed","Kheyti says free only","No paid commitment → keep trading margin only"),
    ("Days 61-90","85-90","Go/no-go review with numbers: per-kg P&L by crop, fill rate, payment days, farmer retention","Founder + mentors",0,"06 model updated with real inputs","Decision memo","Decision","Bias to continue","GO only if contribution/kg > ₹2, fill ≥ 95%, 3+ buyers re-ordering, buyer pays ≤ 15 days"),
    ]
    ws=sheet(wb,"90_Day_Plan",["Phase","Days","Activity","Owner","Budget ₹","Technology","Target","KPI","Risk","Go / no-go rule"],P,[11,7,60,22,11,22,26,26,24,46],first=True,note="Budget excludes working capital (~₹1-3 lakh at 300 kg-1 t/day). Founder pay assumed covered by Flashpoint stipend if selected.",tname="Plan")
    n=len(P); ws.cell(row=5+n,column=4,value="Total budget").font=BOLD; ws.cell(row=5+n,column=5,value=f"=SUM(E4:E{3+n})").number_format='"₹"#,##0'
    for r in range(4,4+n): ws.cell(row=r,column=5).number_format='"₹"#,##0'
    R=[("First 7 days","Decide focus; price & origin survey; 10 buyer talks; Kheyti proposal sent","Founder","₹6,000","Sheets, WhatsApp","0","₹0","10 buyer conversations","3 kitchens interested","No interest at all"),
       ("First 30 days","15 farmer interviews; 3 trial buyers; 6 paid runs","Founder + helper","₹80,000 + WC ₹50k","WhatsApp order desk, planner","3","₹1 lakh","6 runs logged","Contribution/kg ≥ 0","All crops negative"),
       ("First 60 days","3 runs/week; FPO top-up; weekly UPI","+ field coordinator","₹1.7 lakh + WC ₹1 lakh","Same","3-5","₹3-4 lakh cumulative","Fill ≥ 95%","On-time ≥ 80%","Fill < 90%"),
       ("First 90 days","5-8 buyers; ~1 t/day; Kheyti paid ask; go/no-go","+ 1 staff","₹3.2 lakh + WC ₹2-3 lakh","Light app","5-8","₹10-15 lakh cumulative","Contribution margin ≥ 5%","Re-orders","See go/no-go rule"),
       ("First 6 months","Second cluster; 2-3 t/day; first caterer with 3-month contract","4 people","₹12-15 lakh","Order desk app, forecast v1","12-20","₹15-25 lakh/month","EBITDA ≥ 0 on cluster 1","Second cluster cheaper","Cluster 2 costs more than cluster 1"),
       ("First 12 months","3-4 clusters; 3-5 t/day; seed round or grant on real numbers","6-8 people","₹30-50 lakh (seed/grant)","Forecast v2, buyer portal","25-40","₹50-80 lakh/month run-rate","Contribution margin ≥ 7%","Buyer retention ≥ 80%","Margin < 3%"),
       ("First 24 months","Hyderabad + one more city via Kheyti states; 10 t/day","15-25 people","₹1.5-3 Cr","Full platform","60-100","₹2-3 Cr/month run-rate","EBITDA positive","Data improves fill cost","Not profitable at 10 t/day")]
    sheet(wb,"Roadmap_to_24_months",["Phase","Exact activities","Team","Budget","Technology","Buyers","Revenue target","Operational milestone","KPI","No-go signal"],R,[16,50,18,22,24,9,24,22,22,24])
wb.save(OUT); print("saved",OUT)
