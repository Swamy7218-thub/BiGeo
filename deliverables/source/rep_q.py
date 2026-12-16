from docgen import *
d = new("Customer Discovery Questionnaires", "Six interview guides: kitchens, farmers, vendors, retailers and quick-commerce sellers, Kheyti and partners, transporters")

callout(d, "How to use these", "Ask about the past, not the future. 'When did this last happen? What did you do? What did it cost?' beats 'Would you buy…?'. Do not pitch until the last five minutes. Write down exact words and numbers. Record (with consent) or take notes the same hour. Target: 15 kitchens, 15 farmers, 5 vendors, 3 retailers/QC sellers, 2 Kheyti staff, 5 transporters in the first 21 days. Log each interview in 14_Assumptions_and_Validation_Tracker.xlsx against the assumption it tests.")

def guide(title, who, goal, tests, qs, close):
    h(d, title)
    para(d, who, bold_lead="Who:"); para(d, goal, bold_lead="Goal:"); para(d, tests, bold_lead="Tests assumptions:")
    for sec, items in qs:
        h(d, sec, 3)
        for q in items: d.add_paragraph(q, style="List Bullet")
    para(d, close, bold_lead="Close (last 5 minutes):")
    d.add_paragraph("Notes: ______________________________________________________________________________")
    d.add_paragraph("Exact quotes: ________________________________________________________________________")
    d.add_paragraph("Numbers heard (kg/day, ₹/kg, days to pay, vendors, shortfalls/month): ___________________________")

guide("1. Kitchen buyers (caterers, central kitchens, hostels, canteens)", "Purchase manager; then owner or operations head.",
      "Find out whether demand is planned a week ahead, how often supply fails, and whether a fixed rate and fill guarantee are worth paying for.",
      "T1, T2, A02 (sell price), A05 (buyer days), A10 (buyer volume)",
      [("Their operation", ["How many meals do you serve a day, and at how many sites?", "Who decides the menu, and how far ahead is it fixed?", "How much of each vegetable did you buy last week? Can you show me the purchase register?"]),
       ("How they buy today", ["Walk me through yesterday's vegetable purchase, from order to delivery.", "How many vendors do you use? Why that many?", "How do you agree the price, and how often does it change?", "When do you pay vendors? How many days after delivery?"]),
       ("Failures", ["When did a vendor last short-ship or deliver late? What did you do that morning?", "What did that cost you, in money or in trouble with your client?", "How often does this happen in a month?", "How much do your staff re-sort or reject on arrival?"]),
       ("Price and budget", ["What happened to your food cost when tomato prices jumped last time?", "Is your contract with the client a fixed price per meal? Who absorbs vegetable price spikes?", "Have you ever had a vendor give a fixed weekly rate? What happened?"]),
       ("Switching", ["What would make you drop a current vendor?", "What would a new supplier have to prove in the first month?"])],
      "Describe the 4-week trial (fixed weekly rate, 95% fill, shortfall credit, 7-day payment). Ask: 'Would you start on two items next week? Which two? Who signs?' A yes with a date and quantity is the only real yes.")

guide("2. Farmers (Kheyti greenhouse and FPO open-field)", "The farmer and, if present, the family member who sells. Telugu; with Kheyti or FPO staff.",
      "Understand harvest timing, current selling, price and payment experience, and willingness to harvest to a plan.",
      "A01 (farm price), A13-A15 (yields), T4, T6",
      [("Farm", ["What did you plant in the last two crops, and when did you plant them?", "How many kilos did you pick in your best week and your worst week last season? Do you write it down?", "How many days a week do you pick?"]),
       ("Selling today", ["Who did you sell your last harvest to? Where? How did you get it there?", "What price did you get, and how did you know it was fair?", "Did you ever leave produce unsold or sell below cost? When? Why?", "How long did you wait to be paid? Cash or UPI?"]),
       ("Planning", ["If someone told you a week ahead how many kilos they want, could you pick to that number? What would get in the way?", "Who advises you on what to plant? Would you change the crop if a buyer asked?"]),
       ("Trust", ["Have you sold to a company or startup before? What happened?", "What would make you trust a new buyer?"])],
      "Describe the offer (buyer and rate before harvest, Friday UPI, paid for every collected crate). Ask: 'Would you try it for four weeks starting [date]?' Note the UPI ID only after consent.")

guide("3. Vendors and distributors (people who supply kitchens today)", "Vegetable vendors supplying caterers or restaurants; commission agents at Bowenpally or Gudimalkapur.",
      "Learn real margins, credit terms, and why short-shipments happen. Some may become partners.",
      "A02, A05, freight assumptions A07/A18",
      [("Business", ["How many kitchens do you supply? How many kilos a day?", "Where do you buy, at what time, and how do you transport?"]),
       ("Money", ["Roughly what margin per kilo do you keep after transport and loss?", "How many days do your buyers take to pay? How do you fund that?"]),
       ("Failures", ["When did you last short-ship a customer? Why?", "Which crops are hardest to supply steadily?"]),
       ("Partnership", ["Would you take a fixed weekly volume from a nearby greenhouse cluster at a fixed rate?"])],
      "Ask whether they would carry our crates on their existing trip, and at what per-crate rate.")

guide("4. Retailers and quick-commerce sellers", "Store managers, category managers, or sellers who supply dark stores.",
      "Check (and likely confirm) that daily algorithmic buying does not suit order-first supply; look for exceptions.",
      "T2",
      [("Buying", ["How do you decide tomorrow's order? How far ahead do you know?", "What fill rate do you require from suppliers? What happens if it is missed?"]),
       ("Price", ["How are supplier prices set: daily, weekly, by auction?", "What rejection rate do you see on greenhouse vs open-field produce?"]),
       ("Fit", ["Is there any item you would buy on a weekly contract?"])],
      "Only offer a trial if they name a weekly item and volume.")

guide("5. Kheyti and partner organisations", "Market-linkage or programme lead; a cluster field officer; FPO CEO.",
      "Learn where the Telangana clusters are, what data exists, what Kheyti pays for, and what would make the pilot a success for them.",
      "T4, T6, A13-A15, Kheyti facts",
      [("Supply", ["Where are your Telangana greenhouses, and how many within 80 km of Hyderabad?", "Do you keep harvest logs per greenhouse? Can we see one cluster's last season?", "What are the planting calendars by crop?"]),
       ("Market linkage today", ["How do your farmers sell today? What has worked and what failed?", "What does Flashpoint want startups to prove by the end of the cohort?"]),
       ("Money and outcomes", ["How do you measure farmer income? What do donors ask for?", "Have you ever paid a partner per farmer for market linkage? How much, from which budget?"]),
       ("Data", ["What data can you share, under what agreement, with what consent?"])],
      "Ask for one cluster, the planting data, one contact, and a date to start.")

guide("6. Transporters", "Pickup and truck owners on the Gajwel/Siddipet/Chevella–Hyderabad corridors; mandi transport agents.",
      "Get real per-trip and per-crate prices for shared and dedicated freight.",
      "A07, A08, A18 (shared freight ₹1.8/kg)",
      [("Trips", ["Which routes do you run daily, at what time, and how full is the truck coming in?", "What do you charge for a full 1 t pickup trip? For a 4 t or 9 t truck?"]),
       ("Shared loads", ["Would you carry 10-40 crates on your existing trip? At what rate per crate?", "Who handles loading and any damage?"]),
       ("Reliability", ["How often do you cancel or arrive late? Why?"])],
      "Ask for a written per-crate quote and a trial date.")

h(d, "Synthesis template (after each batch of five)")
table(d, [["Question", "Answer", "Evidence count"],
          ["Do planned kitchens fix menus ≥ 1 week ahead?", "", "__ of __"],
          ["How often do they suffer a short-shipment a month?", "", "__ of __"],
          ["Would they sign a 4-week fixed-rate trial at the price we need?", "", "__ of __"],
          ["Typical payment days?", "", "__ of __"],
          ["Farm price and premium farmers expect?", "", "__ of __"],
          ["Per-crate shared freight rate?", "", "__ of __"],
          ["Decision: continue / change segment / stop", "", ""]], [3.3, 2.2, 1.0], fs=9)

print(save(d, "/tmp/claude-0/s/591030749730/scratchpad/build/out/11_Customer_Discovery_Questionnaire.docx", pdf=False))
