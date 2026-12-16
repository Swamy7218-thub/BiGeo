from docgen import *
d = new("Go-To-Market Playbook", "First 10, 100 and 1,000 buyers; first 100, 1,000 and 10,000 farmers; scripts, offers and onboarding")

callout(d, "Rule one", "Demand before supply. No farmer is booked for a run until a buyer has signed a trial. Every script below is a draft: test it, change it, and record what people actually say. None of it has been used yet.")

h(d, "1. Ideal first customer")
table(d, [["Attribute", "Ideal first buyer"],
          ["Type", "Contract caterer running 1-3 IT-campus or corporate cafeterias in west Hyderabad (Gachibowli, HITEC City, Financial District, Nanakramguda)"],
          ["Size", "1,500-5,000 meals a day → roughly 150-500 kg of vegetables a day [Guessing: ~100 g veg per meal]"],
          ["Buying behaviour", "Weekly menu cycle; 3-6 vendors; purchase manager with a food-cost target"],
          ["Pain signal", "Complains about tomato/onion spikes, short-shipments, or re-sorting on arrival"],
          ["Payment", "Pays vendors in 7-30 days; will accept 7-15 day terms for a fixed rate"],
          ["Decision maker", "Purchase manager (daily) + owner/ops head (signs)"],
          ["Avoid first", "Single restaurants, quick-commerce sellers, anyone who wants 60-day credit"]], [1.4, 5.1], fs=9)
para(d, "Back-ups if caterers say no: hostels and PG chains (weekly menus, owner decides fast), hospital canteens, and the central kitchen of a 10-30 outlet restaurant chain.")

h(d, "2. First 10 buyers (months 0-6)")
bullets(d, [("Build the list (week 1):", "50 names from LinkedIn ('cafeteria manager', 'catering' + Hyderabad), facility-management firms on IT parks, T-Hub and TSIC contacts, hostel associations. Free."),
            ("Price survey first:", "visit Bowenpally and Gudimalkapur at 5-7 am two days; note modal prices and where the caterers' vendors buy. You need this to quote."),
            ("Walk in:", "visit kitchens between 2 and 4 pm when lunch service is over. Ask for the purchase manager. Bring a one-page offer and a sample crate of cucumbers and capsicum."),
            ("Offer:", "a 4-week trial on 2-3 crops, fixed weekly rate, written 95% fill guarantee, shortfall credited at the retail price they had to pay. Pay 7 days after each week."),
            ("Conversion target:", "10 conversations → 3 trials → 2 paying after 4 weeks. If fewer than 3 of 10 agree to a trial, stop and re-think (thesis T1 fails).")])

h(d, "3. First 100 buyers (months 6-24)")
bullets(d, [("Same-owner expansion:", "a caterer running one site often runs five. Ask for the next site after week 4."),
            ("Facility managers:", "IT parks' facility teams choose and audit caterers; a fill-rate report is something they can ask caterers to require."),
            ("Referral credit:", "₹2,000 of produce credit for each referred kitchen that completes 4 paid weeks."),
            ("Proof pack:", "one-page weekly report (kg ordered, delivered, rejected, price vs mandi) becomes the sales tool."),
            ("Hire:", "first sales/account person when founder has >15 active buyers.")])

h(d, "4. First 1,000 buyers (year 3+)")
bullets(d, ["Zone-based account managers (one per ~60-80 buyers) [Guessing].",
            "Chain central kitchens and institutional tenders (state hostels, hospital groups) with 3-month contracts.",
            "Second city only through Kheyti's next state and a local operating partner, never by copying the Hyderabad team first."])

h(d, "5. Farmers: first 100, 1,000, 10,000")
table(d, [["Stage", "Source", "Offer to farmer", "Onboarding", "Retention"],
          ["First 100", "One Kheyti cluster (~25 greenhouses) + one FPO (~75 open-field farmers)", "Buyer known before harvest; grade-A premium ₹1-2/kg; UPI every Friday", "Kheyti field staff intro; 20-minute visit; consent form in Telugu; first WhatsApp test message", "Pay on time, every time; weekly kg + ₹ summary"],
          ["First 1,000", "3-4 Kheyti clusters + 3-4 FPOs within 80 km", "Same + planting plan linked to contracts", "Cluster coordinator (local hire) onboards 20/week", "Planting advice tied to demand; bonus after 8 weeks"],
          ["First 10,000", "Only via Kheyti and FPO federations in more states", "Planning layer + local trading partners", "Partner staff, our app", "Share of contracts, data back to farmers"]],
      [0.8, 1.6, 1.6, 1.6, 1.1], fs=8)

h(d, "6. Scripts")
h(d, "6.1 Kitchen purchase manager (walk-in, 3 minutes)", 3)
para(d, "\"Namaste sir/madam. I'm Swamy from BiGeo. We supply cucumbers, capsicum and tomatoes from greenhouse farms near Gajwel. I'm not here to sell today. Can I ask two questions? When did a vendor last short-ship you, and what did you do that morning?\" [listen, write it down] \"What did that cost you?\" [listen] \"We're testing something: you tell us your next week's quantity by Thursday, we fix the rate for the whole week and promise at least 95% delivery. If we miss, we pay the difference you paid at the market. Would you try it for four weeks on two items?\"")
h(d, "6.2 Owner / ops head (follow-up call)", 3)
para(d, "\"Your purchase manager tried our weekly rate for [crop]. Last week we delivered [x]% and the rate was [₹] against a mandi average of [₹]. Can we add [crop] and your [second site] for the next four weeks on the same terms?\"")
h(d, "6.3 Farmer (with Kheyti staff present; translate to Telugu with a native speaker)", 3)
para(d, "\"We have kitchens in Hyderabad who order a week ahead. If you have cucumbers ready next week, we will tell you how many kilos and the rate before you pick. We collect from the drop point at 6:30 am and pay every Friday by UPI for every crate we collect, even if the kitchen cancels. Would you try it for four weeks?\"")
h(d, "6.4 WhatsApp outreach (buyer)", 3)
para(d, "\"Hello [name], Swamy from BiGeo. We supply greenhouse cucumber, capsicum and tomato to kitchens in Gachibowli on a fixed weekly rate with a 95% delivery promise. Could I visit for 10 minutes this week to understand how you buy? No sales pitch.\"")
h(d, "6.5 Email to Kheyti (programme lead)", 3)
para(d, "\"Subject: 90-day pilot to sell one cluster's produce to Hyderabad kitchens on weekly contracts. We would like to test whether planned kitchens will pay a fixed weekly rate for greenhouse crops, and whether that lifts your farmers' income. We ask for an introduction to one cluster of ~25 greenhouses, planting dates, and one contact. We share all data weekly and pay farmers every Friday. Could we have 45 minutes to choose the cluster? Proposal attached.\"")

h(d, "7. Pilot offers")
table(d, [["Party", "Pilot offer", "What we ask back"],
          ["Kitchen", "4 weeks, 2-3 crops, fixed weekly rate, 95% fill guarantee with credit, 7-day payment", "Thursday order; feedback call each Friday; reference if satisfied"],
          ["Farmer", "Buyer and rate known before harvest; ₹1-2/kg grade premium; Friday UPI; pay for collected crates even if buyer cancels", "Harvest to plan; WhatsApp confirmation each evening"],
          ["Kheyti", "Model A: free pilot, all data shared, written income result at day 90", "Intro, planting data, one contact"]], [1.0, 3.3, 2.2], fs=8.5)

h(d, "8. Onboarding workflows")
bullets(d, [("Buyer:", "visit → trial terms on one page (signed) → GST/PAN and payment details → first Thursday order on WhatsApp → first delivery → Friday report and invoice → week-4 review."),
            ("Farmer:", "Kheyti intro → consent form (Telugu) → farm location pin + crops + planting dates → UPI ID test of ₹1 → test message → first harvest plan → first Friday payment."),
            ("Transporter:", "3 quotes per corridor → per-crate rate in writing → trial run → monthly settlement.")], style="List Number")

h(d, "9. Pricing")
bullets(d, ["Quote weekly: last 4 weeks' Bowenpally modal + grade premium + ₹4-8/kg service margin (base model ₹30/kg blended sell vs ₹22 farm price). [Guessing until tested]",
            "Never quote below contribution of ₹2/kg after wastage. Walk away instead.",
            "Price-spike clause: if mandi modal moves more than 40% within a week, either side may re-open the next week's rate (not the current week)."])

h(d, "10. Retention and growth loops")
bullets(d, ["Weekly fill-rate report to every buyer (it is the product, not a by-product).",
            "Buyer → buyer referral credit; caterer → its other sites; facility manager → its other caterers.",
            "Farmer → neighbour referral bonus of ₹200 after the neighbour's 4th paid week [Guessing amount].",
            "Corridor density: only add a buyer if it fits an existing corridor's truck in the first year."])

h(d, "11. Weekly sales metrics")
table(d, [["Metric", "Week 4 target", "Week 12 target"],
          ["Buyer conversations", "15", "40"], ["Trials started", "3", "8"], ["Paying buyers re-ordering", "2", "5-8"],
          ["Fill rate", "≥ 90%", "≥ 95%"], ["Contribution per kg", "≥ ₹0", "≥ ₹2"], ["Buyer payment days", "≤ 15", "≤ 15"]], [2.6, 1.9, 2.0], fs=9)

print(save(d, "/tmp/claude-0/s/591030749730/scratchpad/build/out/09_Go_To_Market_Playbook.docx"))
