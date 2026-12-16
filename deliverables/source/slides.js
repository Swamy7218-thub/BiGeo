// Slide builders shared by the three decks. Each takes (pres, kicker) and returns the slide.
const L = require("./lib");
const { K, tx, card, node, arrow, stat, bullets, tag, table, chart, content, dark } = L;
const M = require("./model_values.json");
const R = M.d2s2, O = M.d1s2;
const op = (m, label) => m.Operations[label].slice(1, 8);
const fy = (m, label) => m.FiveYear[label].slice(1, 6);
const cr = (v) => (v / 1e7).toFixed(v >= 1e8 ? 0 : 1);
const lakh = (v) => Math.round(v / 1e5);
const inr = (v) => "₹" + Math.round(v).toLocaleString("en-IN");

const S = {};

S.cover = (p, o = {}) => dark(p, {
  kicker: o.kicker || "BIGEO · STRATEGY REVIEW · DECEMBER 2026",
  title: o.title || "Hyderabad's big kitchens plan their menus a week ahead. Their vegetable supply still runs day to day.",
  body: o.body || "A rebuilt thesis for BiGeo: weekly supply contracts for planned kitchens, grown to order on Kheyti greenhouses and nearby farms.",
  foot: o.foot || "Swamy, founder · bigeo.in   |   All numbers are desk research or model assumptions until field-tested",
  notes: o.notes || "This deck rebuilds the BiGeo thesis from first principles. It keeps what was right in the Flashpoint deck (order first, harvest second) and fixes what the numbers do not support. Every figure is tagged with a source or marked as an assumption.",
});

S.hardTruth = (p, k = "THE SHORT VERSION") => {
  const s = content(p, { kicker: k, title: "Three findings change the plan, and one idea survives",
    source: "Sources: 06_Financial_Model.xlsx (base case); The World 2023 (greenhouse size and yield); Telangana Today 2026; Deccan Chronicle 2026.",
    notes: "Lead with the hard truths. One: the original design, with our own truck for each cluster, loses money until somewhere between 10 and 50 tonnes a day. Two: a Kheyti greenhouse grows about 10 to 15 kilos a day on average, so 25 greenhouses give about 300 kilos, a third of what a truck needs. Three: the price buyers pay matters about 15 times more than fuel. What survives is the core idea: order first, harvest second. But it only works with buyers who plan ahead." });
  const items = [
    ["1", "The original design loses money", "With our own truck per cluster, the base case is still loss-making at 10 t/day. Break-even sits between 10 and 50 t/day.", K.brick],
    ["2", "Greenhouses alone can't fill a truck", "~200 m² greenhouse ≈ 10-15 kg/day on average. 25 greenhouses ≈ 300 kg/day vs ~900 kg/day break-even.", K.brick],
    ["3", "Price matters more than routes", "At 1 t/day: −10% sell price costs ₹73k/month; +20% fuel costs ₹4k/month. Optimise the buyer, not the road.", K.brick],
  ];
  items.forEach((it, i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 2.0, 3.85, 2.9, K.pale);
    node(s, x + 0.25, 2.25, 0.5, it[0], it[3]);
    tx(s, it[1], { x: x + 0.25, y: 2.9, w: 3.4, h: 0.7, fontSize: 17, bold: true, color: K.forest });
    tx(s, it[2], { x: x + 0.25, y: 3.6, w: 3.4, h: 1.25, fontSize: 13, color: K.ink });
  });
  card(s, 0.6, 5.15, 12.1, 1.55, K.forest);
  tx(s, "WHAT SURVIVES", { x: 0.9, y: 5.32, w: 3, h: 0.3, fontSize: 11, bold: true, color: "E9A15A", charSpacing: 2 });
  tx(s, "Order first, harvest second, but only for kitchens that plan their menus a week ahead. Sell them a weekly rate and a guaranteed fill rate. Use trucks already on the road until we pass 3 t/day. Ask Kheyti to pay for the farmer-income gain.",
    { x: 0.9, y: 5.65, w: 11.5, h: 0.95, fontSize: 15, color: K.white });
  return s;
};

S.vision = (p, k = "OUR VISION") => dark(p, { kicker: k,
  title: "Every planned kitchen in India buys vegetables the way factories buy parts: on a schedule, at a known price, delivered in full.",
  body: "We start with one crop list, one cluster and a handful of Hyderabad kitchens. We only grow the scope when the per-kilo numbers prove it works.",
  notes: "The vision is boring on purpose. Factories stopped buying parts at the gate decades ago; they use schedules and contracts. Kitchens that cook 2,000 meals a day still buy vegetables like a household. Our job is to bring scheduled buying to fresh produce, starting very small." });

S.reality = (p, k = "THE MARKET REALITY") => {
  const s = content(p, { kicker: k, title: "Telangana grows far fewer vegetables than it eats, and farmers keep about a third of the price",
    source: "Telangana Today, Sep 2026 (area 5.45 → 1.13 lakh acres, 2013-14 to 2024-25); Deccan Chronicle 2026 (6 lakh MT imported 2025-26); RBI WP 08/2024 (tomato 33%); PIB/NABCONS (tomato loss 11.6%).",
    notes: "Four facts. Telangana's vegetable area fell by about 80 percent in eleven years, according to a policy expert quoted by Telangana Today; the minister's own figures show a smaller but still steep fall. The state imported about six lakh tonnes of vegetables in 2025-26. Tomato farmers get about 33 percent of what consumers pay, per RBI. And 11.6 percent of tomatoes are lost after harvest, per the NABCONS study. The shortage is a local opportunity: produce grown near Hyderabad does not have to travel 500 kilometres." });
  const st = [["−80%", "fall in Telangana's vegetable area in 11 years (5.45 → 1.13 lakh acres)"], ["6 lakh t", "vegetables Telangana imported from other states in 2025-26"],
    ["33%", "of the consumer's tomato rupee that reaches the farmer"], ["11.6%", "of tomatoes lost between farm and market"]];
  st.forEach((x, i) => { const xx = 0.6 + i * 3.08; card(s, xx, 2.1, 2.85, 3.0, K.pale); stat(s, xx + 0.25, 2.35, 2.45, x[0], x[1], i < 2 ? K.forest : K.saffron, 40); });
  tx(s, "Reading: the gap is not only price. Hyderabad depends on trucks from other states, so produce grown within 80 km has a freight and freshness edge, if someone can make local supply reliable.",
    { x: 0.6, y: 5.45, w: 12.1, h: 0.9, fontSize: 15, color: K.ink, italic: true });
  tag(s, 0.6, 6.45, "Verified facts · medium confidence on area figures (sources differ)", K.mist, K.forest, 5.2);
  return s;
};

S.chainToday = (p, k = "HOW THE CHAIN WORKS TODAY") => {
  const s = content(p, { kicker: k, title: "A kitchen's vegetables pass through three or four hands, and nobody plans the harvest",
    source: "Chain structure: Krishikosh study of Hyderabad markets (Bowenpally, Gudimalkapur); RBI WP 08/2024 farmer share. Hand-off counts are typical, not measured.",
    notes: "Here is the chain for a kitchen today. The farmer harvests when the crop is ready, not when anyone has ordered. A local trader or the farmer takes it to a mandi. A commission agent sells it at that morning's price. A vendor buys, sorts and delivers to the kitchen, usually on credit. Each hand adds cost and takes risk. The most important point: there is no planning link between the kitchen's menu and the farmer's harvest." });
  const steps = [["Farmer", "Harvests when ready, sells at that day's price"], ["Local trader", "Collects small lots, takes a cut"], ["Mandi agent", "Bowenpally / Gudimalkapur auction, commission"],
    ["Vendor", "Sorts, delivers, gives kitchens credit"], ["Kitchen", "Buys daily, absorbs price swings and short-shipments"]];
  steps.forEach((st, i) => {
    const x = 0.6 + i * 2.5;
    card(s, x, 2.3, 2.15, 1.9, i === 4 ? K.forest : K.pale);
    tx(s, st[0], { x: x + 0.15, y: 2.45, w: 1.9, h: 0.45, fontSize: 17, bold: true, color: i === 4 ? K.white : K.forest });
    tx(s, st[1], { x: x + 0.15, y: 2.95, w: 1.9, h: 1.15, fontSize: 12.5, color: i === 4 ? "D6E2DA" : K.ink });
    if (i < 4) arrow(s, x + 2.17, 3.25, x + 2.48, 3.25, K.saffron, 2);
  });
  card(s, 0.6, 4.6, 5.9, 1.95, K.white);
  tx(s, "MONEY", { x: 0.85, y: 4.75, w: 3, h: 0.3, fontSize: 11, bold: true, color: K.saffron, charSpacing: 2 });
  tx(s, "Farmer gets ~33% of the consumer's tomato rupee. B2B kitchens pay less than consumers but still 30-50% above mandi modal (to verify in interviews).", { x: 0.85, y: 5.1, w: 5.4, h: 1.3, fontSize: 13.5 });
  card(s, 6.8, 4.6, 5.9, 1.95, K.white);
  tx(s, "INFORMATION", { x: 7.05, y: 4.75, w: 3, h: 0.3, fontSize: 11, bold: true, color: K.saffron, charSpacing: 2 });
  tx(s, "The kitchen knows next week's menu. The farmer knows next week's harvest. Neither knows the other's. That gap is what we sell into.", { x: 7.05, y: 5.1, w: 5.4, h: 1.3, fontSize: 13.5 });
  return s;
};

S.moneyLost = (p, k = "WHERE VALUE IS LOST") => {
  const s = content(p, { kicker: k, title: "Farmers keep about a third of the rupee, and up to an eighth of the crop never sells",
    source: "RBI Working Paper 08/2024 (farmer share, tomato/onion/potato); PIB / NABCONS 2022 study (post-harvest loss %); Lok Sabha answer 2 Dec 2024 (₹27,459 Cr vegetable loss).",
    notes: "Two charts. On the left, the farmer's share of what a consumer pays: 33 percent for tomato, 36 for onion, 37 for potato. On the right, how much is lost after harvest: 11.6 percent for tomato, about 8 for cabbage, 7 for onion, 6 for potato. Nationally that is about 27,000 crore rupees of vegetables a year. Order-first cuts loss at the farm stage, which is where most tomato loss happens: 8.4 of the 11.6 points." });
  chart(s, "bar", [{ name: "Farmer share of consumer price", labels: ["Tomato", "Onion", "Potato"], values: [33, 36, 37] }], {
    x: 0.6, y: 2.0, w: 5.9, h: 4.2, barDir: "col", chartColors: [K.green], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: '0"%"',
    showTitle: true, title: "Farmer share of consumer price (%)", valAxisMaxVal: 50, valAxisMinVal: 0, valAxisLabelFormatCode: '0"%"', showLegend: false });
  chart(s, "bar", [{ name: "Farm stage", labels: ["Tomato", "Cabbage", "Onion", "Potato"], values: [8.37, 0, 0, 5.1] }, { name: "Market stage", labels: ["Tomato", "Cabbage", "Onion", "Potato"], values: [3.25, 0, 0, 0.86] }, { name: "Total (split not shown)", labels: ["Tomato", "Cabbage", "Onion", "Potato"], values: [0, 8.15, 7.27, 0] }], {
    x: 6.8, y: 2.0, w: 5.9, h: 4.2, barDir: "col", barGrouping: "stacked", chartColors: [K.saffron, "E9B27A", K.sage], showValue: false,
    showTitle: true, title: "Post-harvest loss (% of output)", valAxisMaxVal: 14, valAxisMinVal: 0, showLegend: true, legendPos: "b" });
  tx(s, "Tomato 11.6% · cabbage 8.2% · onion 7.3% · potato 6.0%", { x: 6.9, y: 6.3, w: 5.8, h: 0.35, fontSize: 12, color: K.mute });
  return s;
};

S.hiddenPain = (p, k = "THE HIDDEN PAIN") => {
  const s = content(p, { kicker: k, title: "The pain nobody prices: a kitchen that is short of capsicum at 7 am still has to serve lunch",
    source: "All pains on this slide are HYPOTHESES from desk research and the founder's field experience. They must be confirmed in 15 buyer and 15 farmer interviews (questionnaire 11).",
    notes: "Most agritech decks talk about middlemen and wastage. Those are real, but buyers already accept them. The pain we think is under-served is reliability. When a vendor short-ships, a kitchen's purchase manager pays retail at the nearest market, changes the menu, or upsets a client. That cost never shows up in a per-kilo price comparison. On the farmer side, the pain is not knowing who will buy before harvest. Both are hypotheses until interviews confirm them." });
  const cols = [["KITCHEN PURCHASE MANAGER", ["Short-shipments force last-minute retail buying", "Tomato and onion price spikes break the food-cost budget", "Quality varies lot to lot; staff re-sort on arrival", "Many small vendors, many invoices, no single record"]],
    ["GREENHOUSE FARMER", ["No buyer known before harvest", "Grade-A produce sold at the mandi's average price", "Tiny lots: too small for a truck, so sold to a local trader", "Paid late or in cash, with no record"]]];
  cols.forEach((c, i) => {
    const x = 0.6 + i * 6.2;
    card(s, x, 2.05, 5.9, 3.2, K.pale);
    tx(s, c[0], { x: x + 0.3, y: 2.25, w: 5.3, h: 0.3, fontSize: 12, bold: true, color: K.saffron, charSpacing: 2 });
    bullets(s, c[1], { x: x + 0.3, y: 2.75, w: 5.3, h: 2.4, fontSize: 17, paraSpaceAfter: 10 });
  });
  card(s, 0.6, 5.9, 12.1, 0.85, K.forest);
  tx(s, "Our bet: buyers will pay a few rupees per kilo more for a fixed weekly rate and a written fill guarantee. That is the hypothesis the first 30 days must prove or kill.", { x: 0.85, y: 6.0, w: 11.6, h: 0.65, fontSize: 14, color: K.white, valign: "middle" });
  return s;
};

S.whyFail = (p, k = "WHY EXISTING SOLUTIONS FAIL") => {
  const s = content(p, { kicker: k, title: "India's produce supply chains lose money at every scale; the one profitable name stores grain",
    source: "FY25 unless noted. Ninjacart: PTI 26 Dec 2025. DeHaat operating loss: Entrackr 2025. Vegrow: Inc42 database. KisanKonnect: Inc42/IST (sources differ). Bijak: Entrackr. WayCool FY23: Entrackr Jul 2024. Arya.ag: Entrackr May 2025.",
    notes: "This is the most important competitive fact. Ninjacart did 1,634 crore of revenue in FY25 and still lost 256 crore. WayCool lost 686 crore on 1,251 crore in FY23. Vegrow, KisanKonnect and Bijak all lose money. The one profitable company here, Arya.ag, makes money on storage and finance for grains, not on moving fresh vegetables. Lesson: do not copy buy-first, asset-heavy fresh distribution. If we trade produce, we must do it order-first and asset-light, and earn something beyond the trading spread." });
  const names = ["Ninjacart", "DeHaat*", "WayCool (FY23)", "Vegrow", "KisanKonnect", "Bijak", "Arya.ag"];
  chart(s, "bar", [{ name: "Profit / loss (₹ Cr)", labels: names, values: [-256, -207, -686, -154, -66, -61, 32] }], {
    x: 0.6, y: 1.95, w: 7.6, h: 4.75, barDir: "bar", chartColors: [K.brick, K.brick, K.brick, K.brick, K.brick, K.brick, K.green],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "#,##0", showTitle: true, title: "Profit or loss, ₹ crore", showLegend: false, catAxisOrientation: "maxMin", valAxisMinVal: -800, valAxisMaxVal: 200 });
  table(s, [["Company", "Revenue ₹ Cr"], ["Ninjacart", "1,634"], ["DeHaat*", "~3,010"], ["WayCool (FY23)", "1,251"], ["Vegrow", "~550"], ["KisanKonnect", "212-232"], ["Bijak (GMV)", "551"], ["Arya.ag (net)", "447"]],
    { x: 8.5, y: 2.0, w: 4.2, colW: [2.4, 1.8], fs: 12, rowH: 0.38 });
  tx(s, "*DeHaat: operating loss; it reported a ₹369 Cr net profit from non-cash gains.", { x: 8.5, y: 5.2, w: 4.2, h: 0.6, fontSize: 11, color: K.mute });
  tx(s, "Otipy (Crofarm) shut in May 2025 after a failed Series B. BigBasket's FY25 loss passed ₹2,000 Cr.", { x: 8.5, y: 5.8, w: 4.2, h: 0.8, fontSize: 12, color: K.ink });
  return s;
};

S.funding = (p, k = "WHY THE OLD PLAYBOOK IS CLOSED") => {
  const s = content(p, { kicker: k, title: "Agritech funding fell 85% from its peak, so a cash-burning model cannot be funded now",
    source: "Tracxn data via Entrackr and Financial Express (2021 $1.17B; 2022 $851M; 2023 $498M; 2024 $391M; 2025 $182M). Inc42 counts $202M for 2025; totals differ by method.",
    notes: "Agritech venture funding went from 1.17 billion dollars in 2021 to about 182 million in 2025, per Tracxn. That is an 85 percent fall. Two implications. First, nobody will fund us to burn cash building trucks and warehouses, so the model must be capital-light by design. Second, the well-funded rivals are cutting back, which leaves room for a small, focused operator." });
  chart(s, "bar", [{ name: "Agritech funding ($M)", labels: ["2021", "2022", "2023", "2024", "2025"], values: [1170, 851, 498, 391, 182] }], {
    x: 0.6, y: 2.0, w: 7.8, h: 4.6, barDir: "col", chartColors: [K.sage, K.sage, K.sage, K.sage, K.saffron], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: '"$"#,##0"M"',
    showTitle: true, title: "Indian agritech venture funding ($ million)", showLegend: false, valAxisLabelFormatCode: '"$"#,##0' });
  card(s, 8.8, 2.0, 3.9, 4.6, K.pale);
  tx(s, "WHAT IT MEANS FOR US", { x: 9.05, y: 2.2, w: 3.5, h: 0.3, fontSize: 11, bold: true, color: K.saffron, charSpacing: 2 });
  bullets(s, ["No investor will pay for trucks and cold rooms before density", "Grants, stipends and customer cash must fund the first year", "Rivals are cutting costs, not entering a niche like ours", "Every rupee of revenue must come with its own working capital plan"], { x: 9.05, y: 2.6, w: 3.45, h: 3.8, fontSize: 14 });
  return s;
};

S.missing = (p, k = "WHAT EVERYONE ELSE IS MISSING") => {
  const s = content(p, { kicker: k, title: "Order-first only works for buyers who know next week's demand, and most buyers don't",
    source: "Segment behaviour is a HYPOTHESIS (thesis T2). Restaurant and cloud-kitchen counts: NRAI India Food Services Report 2024 via Deccan Chronicle.",
    notes: "This is the insight the original deck missed. Order first, harvest second sounds right, but it only works if the buyer can tell you a week ahead what they need. Restaurants and quick-commerce stores order day to day; their demand moves with footfall and weather. Contract caterers for IT campuses, hostels, hospitals and central kitchens of restaurant chains plan menus one to two weeks ahead. They are the natural buyers for a harvest-to-order model. Hyderabad has about 75,000 restaurants, but the planned-menu segment has not been counted. That is a week-one task." });
  const rows = [["Buyer type", "Plans demand", "Order-first fit", "Who already serves them"],
    ["IT-campus contract caterers", "1-2 weeks ahead", { text: "Strong", options: { bold: true, color: K.green } }, "Local vendors"],
    ["Hostels, hospitals, institutional canteens", "Weekly menu", { text: "Strong", options: { bold: true, color: K.green } }, "Local vendors, tenders"],
    ["Central kitchens of chains / cloud kitchens", "Weekly, with daily changes", { text: "Medium", options: { bold: true, color: K.saffron } }, "Hyperpure, vendors"],
    ["Quick-commerce sellers", "Day to day", { text: "Weak", options: { bold: true, color: K.brick } }, "Own collection centres"],
    ["Single restaurants", "Day to day", { text: "Weak", options: { bold: true, color: K.brick } }, "Hyperpure, mandi vendors"]];
  table(s, rows, { x: 0.6, y: 2.0, w: 12.1, colW: [4.0, 2.7, 2.1, 3.3], fs: 14, hfs: 13, rowH: 0.55 });
  card(s, 0.6, 5.6, 12.1, 1.1, K.mist);
  tx(s, "Hyderabad: 74,807 restaurants, 41,144 organised, 16,379 cloud kitchens (NRAI 2024). The number of planned-menu kitchens is unknown: counting them is a week-one task.", { x: 0.85, y: 5.75, w: 11.6, h: 0.85, fontSize: 14, color: K.forest, valign: "middle" });
  return s;
};

S.contrarian = (p, k = "OUR CONTRARIAN INSIGHT") => {
  const sens = R.Sensitivity;
  const base = sens["Base (active scenario)"][6];
  const rows = [["Sell price −10%", "Sell price −10%"], ["Procurement cost +10%", "Farmer price +10%"], ["Spoilage +5 points", "Spoilage +5 points"], ["Demand −30% (same trucks)", "Demand −30%"], ["Fuel +20%", "Fuel +20%"], ["Buyer pays 15 days later", "Buyer pays 15 days later"]];
  const vals = rows.map((r) => Math.round(sens[r[0]][6] - base));
  const ratio = Math.round(vals[0] / vals[4]);
  const s = content(p, { kicker: k, title: `Price beats routing: at 1 t/day a 10% price cut hurts ${ratio}× more than a 20% fuel rise`,
    source: "06_Financial_Model.xlsx, Sensitivity sheet, base scenario, redesigned operation at 1 t/day. Change in monthly net cash profit vs base (₹" + Math.round(base).toLocaleString("en-IN") + "/month).",
    notes: "The original deck said the one number is kilos per kilometre. The model disagrees. At one tonne a day, a ten percent lower sell price changes monthly profit by about 73 thousand rupees. A twenty percent fuel increase changes it by about 4 thousand. Even a fifteen-day delay in buyer payment costs only about six thousand a month in interest. So the scarce skill is not routing; it is winning buyers who pay a fair price and keep paying it. Routing still matters later, at many trucks a day, but it is not the first problem." });
  chart(s, "bar", [{ name: "Change in monthly profit (₹)", labels: rows.map((r) => r[1]), values: vals }], {
    x: 0.6, y: 1.95, w: 8.0, h: 4.8, barDir: "bar", chartColors: [K.brick], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: '"₹"#,##0;"−₹"#,##0',
    showTitle: true, title: "Change in monthly profit vs base, 1 t/day (₹)", showLegend: false, catAxisOrientation: "maxMin", valAxisLabelFormatCode: '#,##0', valAxisMinVal: -100000, valAxisMaxVal: 10000 });
  card(s, 8.9, 2.0, 3.8, 4.7, K.forest);
  tx(s, "THE ONE NUMBER", { x: 9.15, y: 2.2, w: 3.3, h: 0.3, fontSize: 11, bold: true, color: "E9A15A", charSpacing: 2 });
  tx(s, "Contribution per kg sold", { x: 9.15, y: 2.6, w: 3.3, h: 0.8, fontSize: 22, bold: true, color: K.white, fontFace: L.HF });
  tx(s, "= buyer price − farmer price − wastage − crates − grading − freight.\n\nNot kg per km. Kg per km is one input to freight, which is the smallest of the big costs.", { x: 9.15, y: 3.5, w: 3.3, h: 3.0, fontSize: 14, color: "D6E2DA" });
  return s;
};

S.originalVsRedesign = (p, k = "CHALLENGING OUR OWN PLAN") => {
  const lab = ["0.1 t", "0.5 t", "1 t", "5 t", "10 t"];
  const a = op(O, "EBITDA per month").slice(0, 5).map((v) => Math.round(v / 1000));
  const b = op(R, "EBITDA per month").slice(0, 5).map((v) => Math.round(v / 1000));
  const s = content(p, { kicker: k, title: "As first designed, BiGeo still loses money at 10 t/day; the lean redesign breaks even near 1 t/day",
    source: "06_Financial_Model.xlsx, Operations sheet, base scenario. Original: own hired truck per cluster, normal overhead. Redesign: shared freight under 3 t/day (₹1.8/kg assumed, unvalidated), lean overhead. EBITDA per month in ₹ thousand.",
    notes: "We modelled the plan as the original deck described it: our own truck on each cluster route and a normal team. In the base case it loses about 76 thousand a month at one tonne a day and is still negative at ten tonnes. It only turns positive somewhere between ten and fifty tonnes. The redesign makes two changes: ride on trucks already making the trip until we pass three tonnes a day, and keep the team lean. Then break-even is about 900 kilos a day. The shared-freight rate is an assumption we must test in week one." });
  chart(s, "bar", [{ name: "Original design", labels: lab, values: a }, { name: "Lean redesign", labels: lab, values: b }], {
    x: 0.6, y: 1.95, w: 8.3, h: 4.8, barDir: "col", barGrouping: "clustered", chartColors: [K.brick, K.green], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "#,##0",
    showTitle: true, title: "EBITDA per month (₹ thousand), 0.1 to 10 t/day", showLegend: true, legendPos: "b", valAxisLabelFormatCode: "#,##0" });
  card(s, 9.2, 2.0, 3.5, 2.2, K.pale);
  stat(s, 9.45, 2.15, 3.1, "~0.9 t/day", "break-even, redesigned (base case)", K.green, 30);
  card(s, 9.2, 4.45, 3.5, 2.25, K.pale);
  stat(s, 9.45, 4.6, 3.1, "10-50 t/day", "break-even, original design (base case)", K.brick, 30);
  return s;
};

S.supplyMath = (p, k = "THE SUPPLY MATHS") => {
  const s = content(p, { kicker: k, title: "One Kheyti cluster gives about 300 kg a day, a third of what a profitable route needs",
    source: "Greenhouse ~200 m², ~1.7 t per 3-month cucumber crop reported (The World, 2023) → ~4-5 t/yr ≈ 12 kg per calendar day (calculated estimate, A14). Break-even from 06_Financial_Model.xlsx. FPO yield per farmer is an assumption (A15).",
    notes: "This is simple arithmetic. A Kheyti greenhouse is about 200 square metres. Reported yields suggest four to five tonnes a year, so about 12 kilos a day on average, more on picking days, nothing between crops. Twenty-five greenhouses give about 300 kilos a day. The route needs about 900. So greenhouses can be the anchor, with steady grade-A produce, but each cluster needs top-up from open-field farmers through an FPO, or many more greenhouses within 25 kilometres. We must verify the yield figure with Kheyti's own harvest logs." });
  const bars = [["25 Kheyti greenhouses", 300, K.sage], ["+ 15 FPO open-field farmers", 600, "E9B27A"], ["Route break-even (redesign)", 913, K.forest]];
  bars.forEach((b, i) => {
    const y = 2.2 + i * 1.15;
    tx(s, b[0], { x: 0.6, y: y + 0.1, w: 3.3, h: 0.5, fontSize: 15, bold: true, color: K.forest });
    const w = (b[1] / 1000) * 7.4;
    s.addShape("rect", { x: 4.0, y, w, h: 0.7, fill: { color: b[2] }, line: { color: b[2] } });
    tx(s, b[1] + " kg/day", { x: 4.1 + w, y: y + 0.12, w: 1.6, h: 0.5, fontSize: 15, bold: true, color: K.ink });
  });
  tx(s, "Cluster total: 25 greenhouses + 15 FPO farmers ≈ 900 kg/day", { x: 4.0, y: 5.6, w: 8.6, h: 0.4, fontSize: 14, color: K.mute, italic: true });
  card(s, 0.6, 6.05, 12.1, 0.75, K.mist);
  tx(s, "Design rule: greenhouses anchor quality and steady crops; FPO farmers fill the truck. Never plan a route on greenhouses alone.", { x: 0.85, y: 6.12, w: 11.6, h: 0.6, fontSize: 14, bold: true, color: K.forest, valign: "middle" });
  return s;
};

S.whyNow = (p, k = "WHY NOW") => {
  const s = content(p, { kicker: k, title: "Four things changed in 2025-26 that make this possible with almost no capital",
    source: "Telangana Today 2026 (state vegetable plan); Flashpoint listings 2026 (₹1 lakh/month stipend, sponsored pilots, no equity); Tracxn via Entrackr (funding); WhatsApp and AI pricing per vendor sites (verify).",
    notes: "Why now. First, Telangana's government has said in public that it wants to grow its own vegetables again and stop importing; local supply has political support. Second, Kheyti and T-Hub launched Flashpoint, which pays a stipend and sponsors pilots for exactly this problem. Third, AI models and WhatsApp let a two-person team run order taking, farmer messages and planning in Telugu that used to need a call centre. Fourth, the well-funded rivals are retreating, which is unusual." });
  const it = [["1", "The state wants local vegetables", "Telangana plans to expand vegetable area after an ~80% fall; it imported ~6 lakh t in 2025-26."],
    ["2", "Kheyti is asking for this", "Flashpoint Cohort 1 targets market access for greenhouse farmers: stipend, sponsored pilots, no equity."],
    ["3", "AI made operations cheap", "WhatsApp + language models handle Telugu orders, harvest check-ins and trip sheets for a few thousand rupees a month."],
    ["4", "The big players pulled back", "Funding fell ~85% since 2021; incumbents are cutting segments, not entering niches."]];
  it.forEach((x, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const xx = 0.6 + col * 6.2, yy = 2.0 + row * 2.4;
    card(s, xx, yy, 5.9, 2.15, K.pale);
    node(s, xx + 0.3, yy + 0.3, 0.55, x[0], K.saffron, 16);
    tx(s, x[1], { x: xx + 1.1, y: yy + 0.3, w: 4.6, h: 0.5, fontSize: 17, bold: true, color: K.forest });
    tx(s, x[2], { x: xx + 1.1, y: yy + 0.85, w: 4.6, h: 1.2, fontSize: 14 });
  });
  return s;
};

S.market = (p, k = "MARKET OPPORTUNITY") => {
  const s = content(p, { kicker: k, title: "Hyderabad's kitchens buy ₹700-900 Cr of vegetables a year; our first slice is ~₹100 Cr",
    source: "Calculated estimates. TAM: NRAI 2024 Hyderabad food services ₹10,161 Cr × ~33% food cost × 20-25% vegetables; cross-checked against ~1 MMT/yr city consumption. SAM: planned-menu kitchens (~30%) × greenhouse-suited crops (~40%). SOM: 10 t/day by Year 3 (06 model). All need field validation.",
    notes: "Bottom-up sizing. Hyderabad's food service market is about 10,000 crore rupees a year per NRAI. Food cost is about a third of revenue, and vegetables are a fifth to a quarter of food cost. That gives 700 to 900 crore of vegetables bought by kitchens each year. Our serviceable slice is planned-menu kitchens, which we guess at 30 percent, buying the crops greenhouses and nearby farms grow well, about 40 percent. That is roughly 80 to 120 crore. Our three-year goal of 10 tonnes a day is about 9 crore, under ten percent of that slice. These are estimates. The planned-kitchen share is the weakest number." });
  const rings = [["TAM", "₹700-900 Cr / yr", "All vegetables bought by Hyderabad food service", 4.6, K.mist, K.forest],
    ["SAM", "₹80-120 Cr / yr", "Planned-menu kitchens × greenhouse-suited crops", 3.2, K.sage, K.white],
    ["SOM (Yr 3)", "~₹9 Cr / yr", "10 t/day; under 10% of SAM", 1.8, K.forest, K.white]];
  rings.forEach((r) => {
    const cx = 3.6, cy = 4.4;
    s.addShape("ellipse", { x: cx - r[3] / 2 * 1.25, y: cy - r[3] / 2, w: r[3] * 1.25, h: r[3], fill: { color: r[4] }, line: { color: K.white, width: 1.5 } });
  });
  tx(s, "TAM", { x: 3.0, y: 2.2, w: 1.2, h: 0.35, fontSize: 13, bold: true, color: K.forest, align: "center" });
  tx(s, "SAM", { x: 3.1, y: 2.95, w: 1.0, h: 0.35, fontSize: 13, bold: true, color: K.forest, align: "center" });
  tx(s, "SOM", { x: 2.7, y: 4.2, w: 1.8, h: 0.4, fontSize: 14, bold: true, color: K.white, align: "center" });
  rings.forEach((r, i) => {
    const y = 2.1 + i * 1.5;
    tx(s, r[0], { x: 7.2, y, w: 1.8, h: 0.35, fontSize: 12, bold: true, color: K.saffron, charSpacing: 1 });
    tx(s, r[1], { x: 7.2, y: y + 0.32, w: 5.5, h: 0.55, fontSize: 24, bold: true, color: K.forest, fontFace: L.HF });
    tx(s, r[2], { x: 7.2, y: y + 0.88, w: 5.5, h: 0.4, fontSize: 13, color: K.mute });
  });
  tag(s, 7.2, 6.45, "Calculated estimates, not measured", K.mist, K.brick, 3.2);
  return s;
};

S.map = (p, k = "INITIAL TARGET MARKET") => {
  const s = content(p, { kicker: k, title: "Start where supply and demand are both within 80 km: the Gajwel–Siddipet belt to west Hyderabad",
    source: "Town coordinates approximate (OpenStreetMap-level). Distances are straight-line; road distance ≈ 1.3×. Kheyti cluster locations are NOT confirmed and must come from Kheyti. Demo route villages from the original BiGeo planner.",
    notes: "This map is drawn to scale from approximate coordinates. Demand sits in west Hyderabad, where IT campuses and their caterers are, around Gachibowli and HITEC City. Bowenpally and Gudimalkapur are the main wholesale markets. Supply: the Gajwel, Wargal and Mulugu belt, where our planner demo ran, is 45 to 55 kilometres north; Siddipet is about 85. The Chevella and Vikarabad belt to the west is a known vegetable area. We do not yet know where Kheyti's Telangana farmers sit; that is the first question for Kheyti." });
  const cx = 9.55, cy = 4.55, sc = 0.028, lat0 = 17.385, lon0 = 78.487;
  const P = (lat, lon) => [cx + (lon - lon0) * 106 * sc, cy - (lat - lat0) * 111 * sc];
  s.addShape("rect", { x: 6.35, y: 1.95, w: 6.35, h: 4.85, fill: { color: K.pale }, line: { color: K.line } });
  [60, 30].forEach((km) => { const r = km * sc; s.addShape("ellipse", { x: cx - r, y: cy - r, w: 2 * r, h: 2 * r, fill: { color: K.pale }, line: { color: K.line, dashType: "dash", width: 1 } }); });
  tx(s, "30 km", { x: cx + 0.62, y: cy - 0.68, w: 0.6, h: 0.25, fontSize: 9, color: K.mute });
  tx(s, "60 km", { x: cx + 1.25, y: cy - 1.35, w: 0.6, h: 0.25, fontSize: 9, color: K.mute });
  const pts = [["Gajwel", 17.85, 78.68, "s"], ["Wargal", 17.77, 78.62, "s"], ["Mulugu", 17.72, 78.61, "s"], ["Siddipet", 18.10, 78.85, "s"], ["Narsapur", 17.74, 78.28, "s"],
    ["Chevella", 17.31, 78.13, "s"], ["Vikarabad", 17.34, 77.90, "s"], ["Shadnagar", 17.07, 78.20, "s"], ["Bhongir", 17.51, 78.89, "s"],
    ["HITEC City / Gachibowli", 17.44, 78.36, "d"], ["Bowenpally mandi", 17.47, 78.48, "m"], ["Gudimalkapur mandi", 17.39, 78.43, "m"]];
  const off = { "Wargal": [0.12, -0.05], "Mulugu": [0.12, 0.02], "Gudimalkapur mandi": [-0.55, 0.42], "Chevella": [-0.25, 0.14], "Vikarabad": [-0.45, 0.14], "HITEC City / Gachibowli": [-1.95, -0.12], "Bowenpally mandi": [0.12, -0.12] };
  pts.forEach(([n, la, lo, t]) => {
    const [x, y] = P(la, lo); const d = t === "d" ? 0.22 : 0.16; const col = t === "s" ? K.green : t === "d" ? K.saffron : K.forest;
    s.addShape(t === "m" ? "rect" : "ellipse", { x: x - d / 2, y: y - d / 2, w: d, h: d, fill: { color: col }, line: { color: K.white, width: 1 } });
    const o = off[n] || [0.12, -0.05];
    tx(s, n, { x: x + o[0], y: y + o[1] - 0.08, w: 1.9, h: 0.25, fontSize: 9.5, bold: t !== "s", color: K.ink });
  });
  const [hx, hy] = P(lat0, lon0);
  s.addShape("ellipse", { x: hx - 0.14, y: hy - 0.14, w: 0.28, h: 0.28, fill: { color: K.forest }, line: { color: K.white, width: 1.5 } });
  tx(s, "Hyderabad", { x: hx + 0.18, y: hy + 0.0, w: 1.2, h: 0.3, fontSize: 11, bold: true, color: K.forest });
  // legend & left text
  const items = [["Starting supply", "Gajwel–Wargal–Mulugu (45-55 km): original demo routes. Kheyti farmers' locations to be confirmed."], ["Starting demand", "West Hyderabad: IT-campus caterers and central kitchens in Gachibowli, HITEC City, Financial District."], ["Why not elsewhere first", "Pune and Bengaluru have more polyhouses but also Ninjacart, WayCool, KisanKonnect. Hyderabad is a deficit market and Kheyti's home."]];
  items.forEach((it, i) => {
    tx(s, it[0].toUpperCase(), { x: 0.6, y: 2.0 + i * 1.6, w: 5.4, h: 0.3, fontSize: 11, bold: true, color: K.saffron, charSpacing: 2 });
    tx(s, it[1], { x: 0.6, y: 2.33 + i * 1.6, w: 5.4, h: 1.2, fontSize: 14 });
  });
  [[K.green, "supply belt", 6.55], [K.saffron, "demand", 8.3], [K.forest, "mandi", 9.6]].forEach(([c, t, x]) => {
    s.addShape("ellipse", { x, y: 6.52, w: 0.14, h: 0.14, fill: { color: c }, line: { color: c } });
    tx(s, t, { x: x + 0.2, y: 6.47, w: 1.2, h: 0.25, fontSize: 9.5, color: K.mute });
  });
  return s;
};

S.personas = (p, k = "WHO WE SERVE") => {
  const s = content(p, { kicker: k, title: "Three people must say yes: the kitchen's buyer, the farmer and Kheyti's programme lead",
    source: "Personas are composites built from desk research and the founder's field work. They are not real interviewees. Replace with interview quotes after week 2.",
    notes: "Three personas. Ravi runs purchasing for a contract caterer feeding 3,000 meals a day across two IT campuses. He is judged on food cost and on never running out. Lakshmi farms a Kheyti greenhouse near Gajwel. She has grade-A cucumbers but sells at the local mandi's average price. Priya runs Kheyti's market programme and is measured on farmer income. Each needs something different from us. These are composites, not real people." });
  const ps = [["Ravi, 38", "Purchase manager, contract caterer (illustrative)", ["Feeds ~3,000 meals/day across 2 IT campuses", "Judged on food cost and zero stock-outs", "Buys from 4-6 vendors; reconciles invoices weekly"], "Needs: a fixed weekly rate, full delivery, one invoice"],
    ["Lakshmi, 34", "Kheyti greenhouse farmer, Gajwel (illustrative)", ["~200 m² greenhouse; cucumber then capsicum", "Sells to a local trader at the mandi's average", "Wants cash on a fixed day; distrusts new buyers"], "Needs: a buyer before harvest, a rate she knows, paid every Friday"],
    ["Priya, 30", "Market linkage lead, Kheyti (illustrative)", ["Measured on farmer income per greenhouse", "Has 8,000+ farmers and limited staff for sales", "Cannot carry inventory or trading risk"], "Needs: proof that income rises, with clean data for donors"]];
  ps.forEach((q, i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 2.0, 3.85, 4.75, K.pale);
    node(s, x + 0.25, 2.2, 0.7, q[0][0], [K.forest, K.green, K.saffron][i], 22);
    tx(s, q[0], { x: x + 1.1, y: 2.22, w: 2.6, h: 0.4, fontSize: 18, bold: true, color: K.forest });
    tx(s, q[1], { x: x + 1.1, y: 2.62, w: 2.6, h: 0.6, fontSize: 11.5, color: K.mute });
    bullets(s, q[2], { x: x + 0.25, y: 3.4, w: 3.4, h: 2.0, fontSize: 13.5 });
    tx(s, q[3], { x: x + 0.25, y: 5.55, w: 3.4, h: 1.05, fontSize: 13.5, bold: true, color: K.green });
  });
  return s;
};

S.solution = (p, k = "OUR SOLUTION") => {
  const s = content(p, { kicker: k, title: "We sell one thing: a weekly supply contract with a fixed rate and a written fill guarantee",
    source: "Product definition is the recommendation of this review. Prices illustrative (base scenario: ₹30/kg delivered blended). Fill-rate credit terms to be tested with first buyers.",
    notes: "The product is a weekly supply contract. The kitchen tells us by Thursday what it needs for the next week, for a short list of crops. We quote a fixed rate per kilo for the week. We promise to deliver at least 95 percent of what was ordered, and if we fall short we credit the difference at the retail price the kitchen had to pay. Behind that promise we run harvest planning on greenhouses and FPO farms. The buyer sees one invoice and one weekly report." });
  const parts = [["Fixed weekly rate", "One price per crop per week, agreed by Thursday. No morning surprises."], ["95% fill guarantee", "Shortfalls credited at the retail price the kitchen had to pay."], ["Graded, traceable", "Grade A/B, every crate traced to a farm and harvest day."], ["One invoice, one report", "Weekly statement with kg ordered, delivered, rejected."]];
  parts.forEach((q, i) => {
    const x = 0.6 + i * 3.08;
    card(s, x, 2.05, 2.85, 2.55, K.pale);
    node(s, x + 0.25, 2.25, 0.5, i + 1, K.saffron);
    tx(s, q[0], { x: x + 0.25, y: 2.9, w: 2.4, h: 0.5, fontSize: 16.5, bold: true, color: K.forest });
    tx(s, q[1], { x: x + 0.25, y: 3.4, w: 2.4, h: 1.15, fontSize: 13 });
  });
  tx(s, "STARTING CROP LIST (greenhouse-suited, to be confirmed with Kheyti)", { x: 0.6, y: 4.95, w: 9, h: 0.3, fontSize: 11, bold: true, color: K.saffron, charSpacing: 2 });
  let x = 0.6; ["Cucumber", "Green capsicum", "Coloured capsicum", "Tomato", "Beans", "Leafy greens (FPO)", "Gourds (FPO)"].forEach((c) => { x += tag(s, x, 5.35, c, K.mist, K.forest) + 0.15; });
  card(s, 0.6, 5.95, 12.1, 0.8, K.forest);
  tx(s, "What we do NOT sell: daily spot produce, consumer delivery, software licences to farmers.", { x: 0.85, y: 6.03, w: 11.6, h: 0.62, fontSize: 14.5, color: K.white, valign: "middle" });
  return s;
};

S.howItWorks = (p, k = "HOW IT WORKS") => {
  const s = content(p, { kicker: k, title: "A weekly rhythm: plan on Thursday, harvest to order Monday to Saturday, pay farmers Friday",
    source: "Operating design proposed by this review, adapted from the original BiGeo daily cycle (order by 6 pm, pickup 6:30 am). Times to be tested in the pilot.",
    notes: "The original deck had a daily cycle. We add a weekly layer because planned kitchens buy weekly. Thursday: buyers confirm next week's needs. Friday: the planner matches orders to farms using planting dates, books greenhouses first and FPO farmers for the rest, and shares a harvest plan with each farmer on WhatsApp. Every evening before a run, farmers confirm ready kilos. Morning: crates move to a village drop point, ride a vehicle already going to Hyderabad, and are graded at the pack point. Friday: farmers are paid by UPI for everything we collected, even if a buyer later cancels." });
  const st = [["THU", "Buyers confirm next week", "Kg per crop per day, fixed rate agreed"], ["FRI", "Planner books farms", "Greenhouses first, FPO top-up; harvest plan to each farmer"],
    ["EVE", "Farmers confirm kg", "WhatsApp voice or tap in Telugu; planner adjusts"], ["6:30", "Crates to drop point", "Shared vehicle to Hyderabad pack point"],
    ["10:00", "Graded, delivered", "Grade A/B, crate IDs, one delivery note"], ["FRI", "Farmers paid by UPI", "For every crate collected, even if a buyer cancels"]];
  st.forEach((q, i) => {
    const x = 0.6 + i * 2.05;
    node(s, x + 0.55, 2.1, 0.75, q[0], i === 5 ? K.green : K.saffron, 12);
    if (i < 5) arrow(s, x + 1.35, 2.47, x + 2.55, 2.47, K.line, 1.5);
    tx(s, q[1], { x, y: 3.05, w: 1.9, h: 0.75, fontSize: 14.5, bold: true, color: K.forest, align: "center" });
    tx(s, q[2], { x, y: 3.8, w: 1.9, h: 1.3, fontSize: 12, color: K.ink, align: "center" });
  });
  card(s, 0.6, 5.3, 12.1, 1.4, K.pale);
  tx(s, "RULES WE NEVER BREAK", { x: 0.85, y: 5.45, w: 4, h: 0.3, fontSize: 11, bold: true, color: K.saffron, charSpacing: 2 });
  tx(s, "No harvest without an order  ·  No farmer paid late  ·  No crop kept if it loses money four weeks running  ·  No own truck until shared freight is full", { x: 0.85, y: 5.85, w: 11.6, h: 0.7, fontSize: 14.5, color: K.forest, bold: true });
  return s;
};

S.beforeAfter = (p, k = "BEFORE AND AFTER") => {
  const s = content(p, { kicker: k, title: "For the kitchen and the farmer, the change is the same: the price and the plan are known in advance",
    source: "'After' column describes the target design; none of it has been run yet (no buyers signed, no runs completed as of Dec 2026).",
    notes: "Before and after, side by side. Today the kitchen finds out the price each morning, and the farmer finds out at the mandi. With BiGeo both know the rate before the week starts, the farmer knows the pickup time, and the kitchen has a written fill promise. None of this has been run yet. The pilot will tell us whether it holds." });
  const rows = [["", "Today", "With BiGeo (target)"], ["Kitchen knows the price", "Each morning", "By Thursday for the whole week"], ["Kitchen protected from short-shipments", "No", "95% fill, shortfall credited"],
    ["Farmer knows the buyer", "At the mandi", "Before harvest"], ["Farmer knows the rate", "On the day", "Weekly rate + grade-A premium"], ["Farmer paid", "Cash, uncertain", "UPI every Friday"],
    ["Produce traced to a farm", "No", "Every crate"], ["Unsold harvest", "Farmer's loss", "Not harvested without an order"]];
  table(s, rows.map((r, i) => i === 0 ? r : [r[0], { text: r[1], options: { color: K.brick } }, { text: r[2], options: { color: K.green, bold: true } }]), { x: 0.6, y: 2.0, w: 12.1, colW: [4.5, 3.3, 4.3], fs: 15, hfs: 14, rowH: 0.56 });
  return s;
};

function phone(s, x, y, title, msgs) {
  s.addShape("roundRect", { x, y, w: 3.3, h: 4.75, fill: { color: K.ink }, line: { color: K.ink }, rectRadius: 0.25 });
  s.addShape("rect", { x: x + 0.12, y: y + 0.35, w: 3.06, h: 4.1, fill: { color: "ECE5DD" }, line: { color: "ECE5DD" } });
  s.addShape("rect", { x: x + 0.12, y: y + 0.35, w: 3.06, h: 0.45, fill: { color: "075E54" }, line: { color: "075E54" } });
  tx(s, title, { x: x + 0.25, y: y + 0.4, w: 2.8, h: 0.35, fontSize: 11.5, bold: true, color: K.white, valign: "middle" });
  let yy = y + 0.95;
  msgs.forEach(([who, t, h]) => {
    const me = who === "me"; const bw = 2.35;
    s.addShape("roundRect", { x: me ? x + 0.7 : x + 0.22, y: yy, w: bw, h, fill: { color: me ? "DCF8C6" : K.white }, line: { color: me ? "DCF8C6" : K.white }, rectRadius: 0.06 });
    tx(s, t, { x: (me ? x + 0.7 : x + 0.22) + 0.08, y: yy + 0.05, w: bw - 0.16, h: h - 0.1, fontSize: 10, color: K.ink });
    yy += h + 0.1;
  });
}
S.mockups = (p, k = "PRODUCT EXPERIENCE") => {
  const s = content(p, { kicker: k, title: "Everything runs on WhatsApp and one trip sheet: no app to install for farmers or buyers",
    source: "Mockups. Farmer messages shown in English; the live line will run in Telugu and English, with voice notes. Trip sheet values are sample data from the original planner demo (252 kg, 31 km), not real runs.",
    notes: "Three screens. On the left, the farmer line on WhatsApp: the evening before, the planner asks how many kilos are ready and the farmer answers by voice or a tap. In the middle, the buyer's Thursday order and the confirmed weekly rate. On the right, the trip sheet the planner writes every evening, which already exists in the demo. Nobody installs an app. The data from these messages is what builds the forecast over time." });
  phone(s, 0.6, 2.0, "BiGeo farmer line", [["them", "Namaste Lakshmi garu. Tomorrow pickup 6:40 am at Wargal drop point. How many kg cucumber ready?", 0.85], ["me", "🎤 Voice note (0:07)  →  \"40 kilos\"", 0.42], ["them", "Booked: 40 kg grade A @ ₹23/kg. Friday UPI. Reply 1 to confirm.", 0.62], ["me", "1", 0.3], ["them", "This week: 118 kg collected, ₹2,714 due Friday.", 0.55]]);
  phone(s, 4.25, 2.0, "BiGeo order desk", [["them", "Next week order, Campus Kitchen A:", 0.38], ["them", "Cucumber 60 kg/day · Capsicum 35 · Tomato 50 · Mon-Sat", 0.62], ["me", "Confirmed. Weekly rate: cucumber ₹28, capsicum ₹46, tomato ₹30. Fill ≥95% or shortfall credited.", 0.85], ["them", "OK. Deliver by 10 am.", 0.35], ["me", "Last week: 97.8% filled, 1.2% rejected. Report attached.", 0.55]]);
  tx(s, "TOMORROW'S TRIP SHEET · CLUSTER 1 (sample)", { x: 7.95, y: 2.0, w: 4.8, h: 0.3, fontSize: 11, bold: true, color: K.saffron, charSpacing: 1 });
  table(s, [["Stop", "Farm", "Village", "Crop", "kg", "Time"], ["1", "GH-07", "Mulugu", "Cucumber", "42", "6:35"], ["2", "GH-12", "Wargal", "Cucumber", "38", "6:48"], ["3", "GH-03", "Wargal", "Capsicum", "55", "7:02"], ["4", "GH-19", "Gajwel", "Tomato", "30", "7:20"], ["5", "GH-21", "Gajwel", "Tomato", "47", "7:31"], ["6", "GH-09", "Mulugu", "Capsicum", "40", "7:49"]],
    { x: 7.95, y: 2.4, w: 4.75, colW: [0.55, 0.75, 0.95, 1.1, 0.6, 0.8], fs: 11.5, hfs: 11, rowH: 0.36 });
  const kp = [["252 kg", "collected"], ["31 km", "loop"], ["6", "farms"]];
  kp.forEach((q, i) => { stat(s, 7.95 + i * 1.6, 5.15, 1.5, q[0], q[1], K.forest, 22); });
  return s;
};

S.aiMethods = (p, k = "AI-POWERED SUPPLY INTELLIGENCE") => {
  const s = content(p, { kicker: k, title: "Most of the intelligence is plain software and maths; AI earns its place only in a few jobs",
    source: "Method choices are this review's recommendation (see 08_AI_Technology_Architecture.pdf). Data thresholds for ML are rules of thumb, not measured.",
    notes: "We should be honest about AI. Most of what makes this work is ordinary software, a ledger and an order desk, and well-known maths: harvest curves from planting dates and an optimiser that assigns orders to farms and plans routes. Machine learning only helps once we have thousands of harvest records. Generative AI is useful today for one big job: talking to farmers and buyers in Telugu and English on WhatsApp, turning voice notes and free text into structured orders, with a person checking. Saying this plainly is more credible with Kheyti and investors than putting AI on every box." });
  const rows = [["Job", "Best method", "When", "Why"],
    ["Orders, ledger, payments, trip sheets", "Conventional software", "Day 1", "Must be exact and auditable"],
    ["Harvest forecast per greenhouse", "Statistics: crop curves from planting date", "Day 1 → ML after ~5,000 records", "Small data; curves are known"],
    ["Which farm fills which order", "Operations research (min-cost assignment)", "Day 1", "Exact optimum, explainable"],
    ["Routes and loads", "OR-Tools vehicle routing", "When we run own trucks (>3 t/day)", "Free, proven"],
    ["Mandi price baseline", "Statistics on Agmarknet history", "Week 1", "Seasonality, not prediction"],
    ["Telugu/English WhatsApp + voice", "Generative AI with human check", "Day 1", "Turns messy input into orders"],
    ["Grading from photos", "Computer vision (ML)", "After ~10,000 labelled photos", "Needs data we don't have"]];
  table(s, rows, { x: 0.6, y: 2.0, w: 12.1, colW: [3.4, 3.6, 2.9, 2.2], fs: 12.5, hfs: 12.5, rowH: 0.52 });
  return s;
};

function box(s, x, y, w, h, t, fill = K.pale, fc = K.forest, fs = 12) { card(s, x, y, w, h, fill); tx(s, t, { x: x + 0.08, y, w: w - 0.16, h, fontSize: fs, bold: true, color: fc, align: "center", valign: "middle" }); }
S.architecture = (p, k = "TECHNOLOGY ARCHITECTURE") => {
  const s = content(p, { kicker: k, title: "A small stack: WhatsApp in, one Postgres database, a planner, and people approving every plan",
    source: "Recommended stack and costs in 08_AI_Technology_Architecture.pdf. Monthly MVP infrastructure estimated at ₹8,000-20,000 (vendor price lists; verify at signup).",
    notes: "The architecture fits on one slide. Inputs come from WhatsApp messages and voice notes, a buyer order form, Agmarknet price files, weather data and the pack-point log. Everything lands in one Postgres database. Three engines sit on top: the harvest forecast, the order-to-farm planner, and later the route planner. A language model turns messages into structured records, and a person approves the plan each evening. Outputs go back out as WhatsApp messages, trip sheets, buyer reports and farmer payment files. Every delivery and rejection flows back into the database, which is how the forecast improves." });
  const col = [0.6, 3.75, 6.9, 10.05];
  tx(s, "INPUTS", { x: col[0], y: 1.95, w: 2.7, h: 0.3, fontSize: 11, bold: true, color: K.saffron, align: "center", charSpacing: 2 });
  tx(s, "DATA", { x: col[1], y: 1.95, w: 2.7, h: 0.3, fontSize: 11, bold: true, color: K.saffron, align: "center", charSpacing: 2 });
  tx(s, "ENGINES", { x: col[2], y: 1.95, w: 2.7, h: 0.3, fontSize: 11, bold: true, color: K.saffron, align: "center", charSpacing: 2 });
  tx(s, "OUTPUTS", { x: col[3], y: 1.95, w: 2.7, h: 0.3, fontSize: 11, bold: true, color: K.saffron, align: "center", charSpacing: 2 });
  const ins = ["WhatsApp farmer line (text, voice)", "Buyer order form", "Agmarknet mandi prices", "IMD / weather API", "Pack-point log (kg, grade, crate)"];
  ins.forEach((t, i) => box(s, col[0], 2.35 + i * 0.83, 2.7, 0.68, t, K.pale, K.forest, 11.5));
  box(s, col[1], 2.35, 2.7, 1.2, "Language model + human check\n(parse messages → records)", K.mist, K.forest, 11.5);
  box(s, col[1], 3.75, 2.7, 1.55, "Postgres database\nfarms · plantings · orders · harvests · crates · payments", K.forest, K.white, 12);
  box(s, col[1], 5.5, 2.7, 0.9, "Mapping layer (BiGeo village graph)", K.mist, K.forest, 11.5);
  ["Harvest forecast\n(crop curves → ML later)", "Order-to-farm planner\n(min-cost assignment)", "Route & load planner\n(OR-Tools, >3 t/day)", "Price baseline\n(seasonal statistics)"].forEach((t, i) => box(s, col[2], 2.35 + i * 1.03, 2.7, 0.86, t, K.pale, K.forest, 11.5));
  ["WhatsApp harvest plans & confirmations", "Trip sheet + crate labels", "Buyer weekly report & invoice", "Farmer UPI payment file", "Ops dashboard (human approves plan)"].forEach((t, i) => box(s, col[3], 2.35 + i * 0.83, 2.7, 0.68, t, i === 4 ? K.saffron : K.pale, i === 4 ? K.white : K.forest, 11.5));
  [[col[0] + 2.72, 3.0, col[1] - 0.02, 3.0], [col[1] + 1.35, 3.57, col[1] + 1.35, 3.73], [col[1] + 2.72, 4.5, col[2] - 0.02, 4.5], [col[2] + 2.72, 4.5, col[3] - 0.02, 4.5]].forEach((a) => arrow(s, ...a, K.saffron, 1.75));
  arrow(s, col[0] + 2.72, 5.7, col[1] - 0.02, 4.9, K.saffron, 1.75);
  tx(s, "Feedback loop: every delivery, rejection and payment is written back and re-trains the forecast weekly.", { x: 0.6, y: 6.55, w: 12.1, h: 0.3, fontSize: 12, italic: true, color: K.mute });
  return s;
};

S.dataMoat = (p, k = "PROPRIETARY DATA ADVANTAGE") => {
  const s = content(p, { kicker: k, title: "Each order makes the next promise cheaper to keep, but only once we have thousands of them",
    source: "Flywheel logic is a hypothesis (thesis T7). Gro Intelligence (agri data) shut down in 2024 (Semafor): data alone is not a business; data tied to transactions can be.",
    notes: "The data advantage is real but slow. Every harvest we log, by greenhouse, crop and planting date, sharpens the forecast. A better forecast means we can promise a higher fill rate while keeping less spare supply booked. That lowers cost per kilo and wins more buyers, which brings more data. Nobody else logs plot-level kilos for smallholders against real orders. But the moat is weak until we have thousands of records, and Kheyti owns its farmers' relationship. So we treat data as a long-term advantage, not a reason to be funded today." });
  const ring = [["More buyers on weekly contracts", 4.95, 2.05], ["More plot-level harvest records", 8.6, 3.55], ["Sharper forecast per greenhouse", 4.95, 5.55], ["Less spare supply booked → lower cost/kg", 1.3, 3.55]];
  ring.forEach(([t, x, y], i) => { card(s, x, y, 3.4, 1.05, i % 2 ? K.pale : K.mist); tx(s, t, { x: x + 0.15, y, w: 3.1, h: 1.05, fontSize: 14, bold: true, color: K.forest, align: "center", valign: "middle" }); });
  arrow(s, 8.35, 2.6, 9.6, 3.5, K.saffron, 2); arrow(s, 9.6, 4.65, 8.35, 5.6, K.saffron, 2); arrow(s, 4.9, 6.1, 3.3, 4.65, K.saffron, 2); arrow(s, 3.3, 3.5, 4.9, 2.6, K.saffron, 2);
  tx(s, "What is ours", { x: 9.3, y: 5.35, w: 3.4, h: 0.3, fontSize: 11, bold: true, color: K.saffron, charSpacing: 1 });
  tx(s, "Orders, fill history, rejections by crop and farm, freight costs, buyer prices.", { x: 9.3, y: 5.65, w: 3.4, h: 1.1, fontSize: 12.5 });
  tx(s, "What is not", { x: 0.6, y: 5.35, w: 3.4, h: 0.3, fontSize: 11, bold: true, color: K.brick, charSpacing: 1 });
  tx(s, "Farmer identity and agronomy data belong to farmers and Kheyti. Use only with consent.", { x: 0.6, y: 5.65, w: 3.6, h: 1.1, fontSize: 12.5 });
  return s;
};

S.demandLed = (p, k = "DEMAND-LED PRODUCTION") => {
  const s = content(p, { kicker: k, title: "The margin is decided at planting, 60-90 days before harvest, so contracts must reach the farm early",
    source: "Crop durations are typical agronomy ranges (cucumber ~35-45 days to first pick; capsicum ~70-90; tomato ~60-75) and must be confirmed with Kheyti agronomists.",
    notes: "Here is the deeper version of order-first. If we only plan the harvest, we are stuck with whatever was planted. The real lever is planting: when a caterer signs a three-month contract for capsicum, we can ask Kheyti agronomists to stagger planting across greenhouses so supply is steady. That is how factories plan parts. It needs contracts longer than a week, so the pilot starts with weekly contracts and moves the best buyers to three-month volume agreements." });
  const rows = [["Crop", "Days to first harvest", "Harvest window", "Planting decision needed"], ["Cucumber", "35-45", "~45-60 days", "~6 weeks before supply starts"], ["Green capsicum", "70-90", "~3-4 months", "~3 months before"], ["Tomato", "60-75", "~2-3 months", "~2.5 months before"], ["Beans (FPO)", "45-55", "~4-6 weeks", "~7 weeks before"]];
  table(s, rows, { x: 0.6, y: 2.0, w: 7.3, colW: [1.9, 1.7, 1.7, 2.0], fs: 13, hfs: 12.5, rowH: 0.5 });
  card(s, 8.2, 2.0, 4.5, 4.7, K.pale);
  tx(s, "HOW CONTRACTS GROW", { x: 8.45, y: 2.2, w: 4, h: 0.3, fontSize: 11, bold: true, color: K.saffron, charSpacing: 2 });
  const st = [["Weeks 1-4", "Weekly orders, harvest what is planted"], ["Months 2-3", "Monthly volume bands per crop"], ["Month 4+", "3-month contracts → staggered planting plan with Kheyti"]];
  st.forEach((q, i) => { node(s, 8.45, 2.7 + i * 1.3, 0.45, i + 1, K.green, 13); tx(s, q[0], { x: 9.05, y: 2.68 + i * 1.3, w: 3.5, h: 0.35, fontSize: 14, bold: true, color: K.forest }); tx(s, q[1], { x: 9.05, y: 3.03 + i * 1.3, w: 3.5, h: 0.8, fontSize: 13 }); });
  tx(s, "Cucumber gives the fastest learning loop; start there.", { x: 0.6, y: 5.0, w: 7.3, h: 0.4, fontSize: 14, bold: true, color: K.green });
  return s;
};

S.procurement = (p, k = "PROCUREMENT AND DISTRIBUTION") => {
  const s = content(p, { kicker: k, title: "Rent the road before owning it: shared freight to 3 t/day, hired trucks after, no cold rooms",
    source: "06_Financial_Model.xlsx Operations sheet (base). Shared freight ₹1.8/kg is an unvalidated assumption (A18); 1 t pickup ₹2,800/trip (A07).",
    notes: "Three stages. Up to three tonnes a day, crates ride on vehicles already making the trip, paid per crate, at an assumed 1.8 rupees a kilo. That beats our own pickup, which costs 2.8 rupees a kilo even when full. From three to about ten tonnes, we hire 4 and 9 tonne trucks by the trip. Beyond that we can consider contracts with transporters. At no stage do we own cold rooms: the produce moves within hours from harvest to kitchen. The pack point is a rented shed near the cluster or in north Hyderabad." });
  const tpk = op(R, "Transport ₹ per kg sold");
  const st = [["0-3 t/day", "Shared freight", "Crates ride on vendor/mandi trucks already making the trip; per-crate rate", "₹" + tpk[2].toFixed(1) + "/kg at 1 t"],
    ["3-10 t/day", "Hired trucks by the trip", "4 t and 9 t trucks mixed to fit the load; one pack point per cluster", "₹" + tpk[4].toFixed(1) + "/kg at 10 t"],
    ["10 t+/day", "Transport contracts", "Fixed monthly contracts; route planner earns its keep here", "₹" + tpk[5].toFixed(1) + "/kg at 50 t"]];
  st.forEach((q, i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 2.05, 3.85, 3.4, i === 0 ? K.forest : K.pale);
    const fc = i === 0 ? K.white : K.forest;
    tx(s, q[0], { x: x + 0.25, y: 2.25, w: 3.4, h: 0.35, fontSize: 12, bold: true, color: i === 0 ? "E9A15A" : K.saffron, charSpacing: 1 });
    tx(s, q[1], { x: x + 0.25, y: 2.65, w: 3.4, h: 0.5, fontSize: 19, bold: true, color: fc, fontFace: L.HF });
    tx(s, q[2], { x: x + 0.25, y: 3.25, w: 3.4, h: 1.2, fontSize: 13, color: i === 0 ? "D6E2DA" : K.ink });
    tx(s, q[3], { x: x + 0.25, y: 4.65, w: 3.4, h: 0.5, fontSize: 18, bold: true, color: i === 0 ? K.white : K.green });
  });
  card(s, 0.6, 5.7, 12.1, 1.0, K.mist);
  tx(s, "Never own: cold rooms, warehouses or trucks before 10 t/day. WayCool and others burned crores doing this early.", { x: 0.85, y: 5.8, w: 11.6, h: 0.8, fontSize: 15, bold: true, color: K.forest, valign: "middle" });
  return s;
};

S.kheytiModels = (p, k = "KHEYTI PARTNERSHIP OPTIONS") => {
  const s = content(p, { kicker: k, title: "Three ways to work with Kheyti, from a free pilot to a long-term technology partnership",
    source: "Partnership structures are proposals. Kheyti has NOT agreed to any of them. Fees are illustrative and must be negotiated.",
    notes: "Three models. A is a low-cost pilot: one cluster, eight to twelve weeks, Flashpoint funded, no fees either way; we share all data. B is a commercial supply partnership: we become a buyer of record for Kheyti farmers in named clusters, pay a grade premium, and Kheyti pays a per-farmer market-linkage fee from programme budgets. C is a technology partnership: Kheyti uses our planner and order desk across states, and pays per active farmer, while we keep running Hyderabad trading ourselves. We should only propose B and C after A shows real numbers." });
  const m = [["A", "Low-cost pilot", "8-12 weeks, 1 cluster", ["Kheyti: farmer intros, agronomy, planting data", "BiGeo: buyers, runs, weekly UPI, all data shared", "Money: Flashpoint stipend + sponsored pilot; no fees"], "Outcome: per-kg P&L, fill rate, farmer income change"],
    ["B", "Commercial supply", "12 months, 3-5 clusters", ["BiGeo is buyer of record; pays grade-A premium", "Kheyti aligns planting with contracts", "Money: trading margin + ₹300-600 per farmer per season from Kheyti/donor budget"], "Outcome: ₹9-13k more per greenhouse per year (target)"],
    ["C", "Technology partner", "Multi-year, all states", ["Kheyti uses BiGeo planner + order desk in other states", "Local partners do trading there", "Money: per-active-farmer licence; data-sharing agreement"], "Outcome: one planning layer for Kheyti's network"]];
  m.forEach((q, i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 2.0, 3.85, 4.75, i === 0 ? K.forest : K.pale);
    const dk = i === 0;
    node(s, x + 0.25, 2.2, 0.6, q[0], dk ? K.saffron : K.green, 18);
    tx(s, q[1], { x: x + 1.0, y: 2.2, w: 2.7, h: 0.4, fontSize: 18, bold: true, color: dk ? K.white : K.forest });
    tx(s, q[2], { x: x + 1.0, y: 2.6, w: 2.7, h: 0.3, fontSize: 12, color: dk ? "D6E2DA" : K.mute });
    bullets(s, q[3], { x: x + 0.25, y: 3.1, w: 3.4, h: 2.45, fontSize: 12.5, color: dk ? K.white : K.ink });
    tx(s, q[4], { x: x + 0.25, y: 5.7, w: 3.4, h: 0.9, fontSize: 13, bold: true, color: dk ? "E9A15A" : K.green });
  });
  return s;
};

S.kheytiValue = (p, k = "VALUE FOR KHEYTI AND ITS FARMERS") => {
  const s = content(p, { kicker: k, title: "A ₹2-3/kg better price could lift a greenhouse's extra income by about 35-55%",
    source: "Median additional income $292/yr (~₹25,000), Wharton Lipman Family Prize 2026 (self-reported by Kheyti). Greenhouse output ~4.5 t/yr (calculated estimate). Price gain is a TARGET, not a result.",
    notes: "This is the number that matters to Kheyti. Kheyti says its median farmer earns about 292 dollars, roughly 25 thousand rupees, of extra income a year from the greenhouse. If we raise the price a greenhouse gets by two to three rupees a kilo on about four and a half tonnes a year, that is nine to thirteen and a half thousand rupees, a 35 to 55 percent rise in that extra income. Kheyti is judged on farmer income, so this is what it can show donors. It is a target. The pilot measures whether it happens." });
  const bars = [["Median extra income today", 25000, K.sage], ["+ ₹2/kg on 4.5 t", 25000 + 9000, K.green], ["+ ₹3/kg on 4.5 t", 25000 + 13500, K.forest]];
  bars.forEach((b, i) => {
    const y = 2.2 + i * 1.2; const w = b[1] / 40000 * 3.4;
    tx(s, b[0], { x: 0.6, y: y + 0.12, w: 3.0, h: 0.5, fontSize: 15, bold: true, color: K.forest });
    s.addShape("rect", { x: 3.7, y, w, h: 0.72, fill: { color: b[2] }, line: { color: b[2] } });
    tx(s, inr(b[1]) + " / yr", { x: 3.8 + w, y: y + 0.15, w: 1.6, h: 0.45, fontSize: 15, bold: true });
  });
  card(s, 0.6, 5.85, 7.9, 0.85, K.mist);
  tx(s, "Plus: crop loss falls when nothing is harvested without an order; farmers get a weekly UPI record usable for credit.", { x: 0.8, y: 5.9, w: 7.5, h: 0.75, fontSize: 13, color: K.forest, valign: "middle" });
  card(s, 8.9, 2.0, 3.8, 4.7, K.forest);
  tx(s, "FOR KHEYTI", { x: 9.15, y: 2.2, w: 3.3, h: 0.3, fontSize: 11, bold: true, color: "E9A15A", charSpacing: 2 });
  bullets(s, ["A measurable farmer-income result for donors", "No inventory or trading risk on its books", "Clean, consented data on prices and harvests", "A playbook it can copy to other states"], { x: 9.15, y: 2.6, w: 3.35, h: 3.9, fontSize: 14, color: K.white });
  return s;
};

S.pilot = (p, k = "PROPOSED 90-DAY PILOT") => {
  const s = content(p, { kicker: k, title: "Ninety days, one cluster, three to eight buyers, and stop rules written down before we start",
    source: "Full plan, budget and owners in 10_90_Day_Execution_Plan.xlsx. Budget excludes working capital (~₹1-3 lakh). Kheyti's participation is a proposal, not agreed.",
    notes: "The pilot has three phases. Days one to thirty: map one cluster of about 25 greenhouses with Kheyti, interview 15 farmers and 15 buyers, sign three buyers to four-week trials, and do six paid runs. Days thirty to sixty: three runs a week with FPO top-up, aiming for 300 to 500 kilos a run, and pay farmers every Friday. Days sixty to ninety: five to eight buyers, near one tonne a day, and a go or no-go decision on written criteria. Budget is about 3.2 lakh rupees plus 2 to 3 lakh of working capital." });
  const ph = [["Days 1-30", "Prove buyers pay", ["Map 25 greenhouses; 15 farmer + 15 buyer interviews", "3 buyers on 4-week trials", "6 paid runs; first ₹1 lakh revenue"], "₹84k"],
    ["Days 31-60", "Prove supply holds", ["3 runs/week + FPO top-up", "300-500 kg per run", "Fill ≥ 95%; on-time handover ≥ 80%"], "₹90k"],
    ["Days 61-90", "Prove it pays", ["5-8 buyers; ~1 t/day", "Ask Kheyti for a paid commitment", "Go / no-go on written rules"], "₹1.5 lakh"]];
  ph.forEach((q, i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 2.0, 3.85, 3.35, K.pale);
    tx(s, q[0], { x: x + 0.25, y: 2.15, w: 2.2, h: 0.35, fontSize: 12, bold: true, color: K.saffron, charSpacing: 1 });
    tx(s, q[3], { x: x + 2.4, y: 2.15, w: 1.2, h: 0.35, fontSize: 12, bold: true, color: K.mute, align: "right" });
    tx(s, q[1], { x: x + 0.25, y: 2.5, w: 3.4, h: 0.5, fontSize: 19, bold: true, color: K.forest, fontFace: L.HF });
    bullets(s, q[2], { x: x + 0.25, y: 3.1, w: 3.4, h: 2.2, fontSize: 13.5 });
  });
  card(s, 0.6, 5.55, 12.1, 1.2, K.forest);
  tx(s, "WE STOP IF", { x: 0.85, y: 5.65, w: 2, h: 0.3, fontSize: 11, bold: true, color: "E9A15A", charSpacing: 2 });
  tx(s, "Contribution < ₹2/kg after 8 weeks  ·  fill rate < 90% two weeks running  ·  fewer than 3 buyers re-ordering  ·  buyers pay later than 15 days", { x: 0.85, y: 5.98, w: 11.6, h: 0.65, fontSize: 14.5, color: K.white, bold: true });
  return s;
};

S.bizModel = (p, k = "BUSINESS MODEL") => {
  const s = content(p, { kicker: k, title: "Kitchens pay us per kilo delivered; Kheyti pays for income gains; farmers pay nothing",
    source: "Prices and fees: base-scenario assumptions in 06_Financial_Model.xlsx (A02, A16, A17). Service fee from Kheyti is an unvalidated hypothesis (T6).",
    notes: "Who pays, for what, how often. Primary revenue: planned kitchens pay a weekly rate per kilo delivered, invoiced weekly, paid within seven to fifteen days. We are merchant of record, but we only take title to produce that a buyer has ordered. Secondary revenue: Kheyti or a donor pays a market-linkage fee per farmer per season, for verified income gains. In the very first weeks, with almost no cash, we can run a brokered version where the buyer pays the farmer and we take a 6 percent commission. Farmers never pay us." });
  const rows = [["", "Primary: weekly supply", "Secondary: market-linkage fee", "Day-one fallback: brokered"],
    ["What we sell", "Graded vegetables on a weekly contract", "Measured farmer-income gain + data", "Matching buyer to farmer"],
    ["Who pays", "Planned kitchens", "Kheyti / donor / CSR budget", "Buyer (commission)"],
    ["How much", "~₹30/kg blended (base)", "₹300-600 per farmer per season", "~6% of order value"],
    ["How often", "Weekly invoice, 7-15 days", "Per season, on results", "Per delivery"],
    ["Our gross margin", "~22% of revenue (base)", "~90% (software + reporting)", "100% of commission"],
    ["Working capital", "Yes: buyer days − farmer days", "None", "None"]];
  table(s, rows, { x: 0.6, y: 2.0, w: 12.1, colW: [2.2, 3.5, 3.4, 3.0], fs: 13, hfs: 13, rowH: 0.56 });
  tx(s, "Rule: revenue is not profit. GMV = revenue only in the merchant model; in the brokered model revenue is the commission.", { x: 0.6, y: 6.2, w: 12.1, h: 0.4, fontSize: 13, italic: true, color: K.mute });
  return s;
};

S.unitEcon = (p, k = "UNIT ECONOMICS") => {
  const u = R.UnitEconomics;
  const g = (l) => u[l][1];
  const sell = g("Revenue per kg BOUGHT (after wastage)"), farm = -g("Less: farmer price"), pack = -g("Less: crates & packaging"), grade = -g("Less: grading & loading"), tr = -g("Less: transport per kg bought (1 t/day, active design)"), con = g("Contribution per kg bought (1 t/day)");
  const labels = ["Revenue", "Farmer price", "Crates", "Grading", "Freight", "Contribution"];
  const base = [0, sell - farm, sell - farm - pack, sell - farm - pack - grade, con, 0];
  const val = [sell, farm, pack, grade, tr, con];
  const s = content(p, { kicker: k, title: "Out of every ₹28 we collect per kilo bought, about ₹2.70 is left to pay for the team",
    source: "06_Financial_Model.xlsx, UnitEconomics sheet, base scenario, redesigned operation at 1 t/day. Revenue per kg bought = ₹30 sell price × (1 − 6% wastage). All inputs are assumptions until the pilot.",
    notes: "Per kilo bought from a farmer, we collect about 28 rupees 20 after wastage. The farmer gets 22. Crates cost 80 paise, grading 90 paise and shared freight about 1 rupee 80. That leaves about 2 rupees 70 to pay for the team, rent and software. At one tonne a day that is about 70 thousand a month, just enough for a lean team. This is why price and wastage dominate: a one rupee change in either moves the contribution by more than a third." });
  const pos = val.map((v, i) => (i === 0 || i === 5 ? v : 0)), neg = val.map((v, i) => (i === 0 || i === 5 ? 0 : v));
  chart(s, "bar", [{ name: "base", labels, values: base }, { name: "Money in / left", labels, values: pos }, { name: "Costs", labels, values: neg }], {
    x: 0.6, y: 1.95, w: 8.2, h: 4.8, barDir: "col", barGrouping: "stacked", chartColors: ["FFFFFF", K.green, K.brick], showValue: false, showLegend: false,
    showTitle: true, title: "₹ per kg bought (base, 1 t/day, redesigned)", valAxisMinVal: 0, valAxisMaxVal: 30 });
  card(s, 9.1, 2.0, 3.6, 4.7, K.pale);
  const kv = [["₹" + sell.toFixed(2), "revenue per kg bought"], ["₹" + farm.toFixed(2), "to the farmer (78%)"], ["₹" + (pack + grade + tr).toFixed(2), "crates, grading, freight"], ["₹" + con.toFixed(2), "contribution per kg"]];
  kv.forEach((q, i) => { tx(s, q[0], { x: 9.35, y: 2.15 + i * 1.1, w: 3.1, h: 0.55, fontSize: 24, bold: true, color: i === 3 ? K.green : K.forest, fontFace: L.HF }); tx(s, q[1], { x: 9.35, y: 2.7 + i * 1.1, w: 3.1, h: 0.35, fontSize: 12.5, color: K.mute }); });
  return s;
};

S.gtm = (p, k = "GO-TO-MARKET") => {
  const s = content(p, { kicker: k, title: "Win demand before supply: founder-sold contracts first, then referrals between kitchens",
    source: "Playbook, scripts and onboarding flows in 09_Go_To_Market_Playbook.pdf. Customer counts are targets, not forecasts.",
    notes: "Demand first, always. We do not onboard a single farmer for a run until a buyer has signed a trial. The first ten buyers come from the founder walking into caterers' offices with a one-page offer. The next hundred come from caterers referring each other and from the facility managers of IT campuses, who choose caterers. The first thousand need a small sales team and probably a second city. Farmers come through Kheyti and FPOs; we never market to farmers one by one." });
  const st = [["First 10 buyers", "Founder-led", "Walk-ins to IT-campus caterers, hostels, hospital canteens in west Hyderabad; 4-week trial with fill guarantee", "Months 0-6"],
    ["First 100 buyers", "Referrals + campus facility managers", "One satisfied caterer → its other sites; facility managers who choose caterers; ₹ credit per referral", "Months 6-24"],
    ["First 1,000 buyers", "Small sales team + second city", "Account managers by zone; chain central kitchens; Kheyti's next state", "Year 3+"]];
  st.forEach((q, i) => {
    const y = 2.0 + i * 1.55;
    card(s, 0.6, y, 12.1, 1.35, i === 0 ? K.forest : K.pale);
    const dk = i === 0;
    tx(s, q[0], { x: 0.85, y: y + 0.2, w: 2.6, h: 0.45, fontSize: 18, bold: true, color: dk ? K.white : K.forest, fontFace: L.HF });
    tx(s, q[3], { x: 0.85, y: y + 0.7, w: 2.6, h: 0.35, fontSize: 12, color: dk ? "E9A15A" : K.saffron, bold: true });
    tx(s, q[1], { x: 3.6, y: y + 0.2, w: 3.0, h: 0.95, fontSize: 15, bold: true, color: dk ? K.white : K.green });
    tx(s, q[2], { x: 6.7, y: y + 0.2, w: 5.8, h: 0.95, fontSize: 13.5, color: dk ? "D6E2DA" : K.ink });
  });
  tx(s, "Farmers: first 100 via one Kheyti cluster + one FPO · first 1,000 via 3-4 clusters · first 10,000 only through Kheyti and FPO partners in more states.", { x: 0.6, y: 6.7 - 0.05, w: 12.1, h: 0.3, fontSize: 12, color: K.mute, italic: true });
  return s;
};

S.density = (p, k = "DISTRIBUTION GROWTH MECHANISMS") => {
  const tpk = op(R, "Transport ₹ per kg sold"), cm = op(R, "Contribution margin %");
  const s = content(p, { kicker: k, title: "Density is the growth engine: after the step up to hired trucks, freight per kg falls as corridors fill",
    source: "06_Financial_Model.xlsx Operations sheet (base, redesigned): transport ₹/kg sold and contribution margin by daily volume.",
    notes: "This is how we grow without adding people at the same rate. Freight per kilo is about 1.9 rupees at one tonne on shared freight. It jumps to about 2.3 at five tonnes, when we move to hired trucks that are not yet full, then falls to about 1.4 at fifty tonnes as trucks fill. Contribution margin follows the same shape. Each new buyer on an existing corridor adds volume to trucks already running. Each new farmer in an existing cluster adds supply without adding a stop. So we grow corridor by corridor, filling one before opening the next, and the planner handles more orders per person each month." });
  const lab = ["1 t", "5 t", "10 t", "50 t", "100 t"];
  chart(s, "line", [{ name: "Transport ₹/kg", labels: lab, values: tpk.slice(2).map((v) => +v.toFixed(2)) }], {
    x: 0.6, y: 1.95, w: 6.0, h: 4.5, chartColors: [K.saffron], lineSize: 3, lineDataSymbol: "circle", lineDataSymbolSize: 8, showValue: true, dataLabelPosition: "t", dataLabelFormatCode: '"₹"0.00',
    showTitle: true, title: "Freight per kg sold (₹)", showLegend: false, valAxisMinVal: 0, valAxisMaxVal: 3 });
  chart(s, "line", [{ name: "Contribution margin", labels: lab, values: cm.slice(2).map((v) => +(v * 100).toFixed(1)) }], {
    x: 6.75, y: 1.95, w: 6.0, h: 4.5, chartColors: [K.green], lineSize: 3, lineDataSymbol: "circle", lineDataSymbolSize: 8, showValue: true, dataLabelPosition: "t", dataLabelFormatCode: '0.0"%"',
    showTitle: true, title: "Contribution margin (% of revenue)", showLegend: false, valAxisMinVal: 0, valAxisMaxVal: 15 });
  tx(s, "Loops: buyer refers buyer (₹ credit) · caterer adds sites · farmer refers neighbour (₹ bonus after 4 weeks) · Kheyti opens next cluster", { x: 0.6, y: 6.5, w: 12.1, h: 0.35, fontSize: 12.5, color: K.forest, bold: true });
  return s;
};

S.matrix = (p, k = "COMPETITIVE LANDSCAPE") => {
  const s = content(p, { kicker: k, title: "We sit where nobody well-funded is playing: planned B2B buyers, with almost no assets",
    source: "Positions are analyst judgement from public business models (07_Competitor_Intelligence.xlsx, Positioning_Matrix). Not market-share data.",
    notes: "On this map, the horizontal axis is how much the company owns: trucks, warehouses, dark stores. The vertical axis is who it sells to, from consumers at the bottom to planned B2B buyers at the top. The quick-commerce players and KisanKonnect sit bottom right: consumer and asset-heavy. Ninjacart, WayCool and Hyperpure are B2B but asset-heavy. Mandi vendors are light but trade day to day. The top-left corner, planned buyers with few assets, is open. The risk is that it is open because it is small. Counting planned kitchens in week one answers that." });
  const bx = 0.9, by = 2.0, bw = 7.6, bh = 4.6;
  s.addShape("rect", { x: bx, y: by, w: bw, h: bh, fill: { color: K.pale }, line: { color: K.line } });
  s.addShape("line", { x: bx + bw / 2, y: by, w: 0, h: bh, line: { color: K.line, width: 1, dashType: "dash" } });
  s.addShape("line", { x: bx, y: by + bh / 2, w: bw, h: 0, line: { color: K.line, width: 1, dashType: "dash" } });
  tx(s, "Owns few assets  →  owns many assets", { x: bx, y: by + bh + 0.05, w: bw, h: 0.3, fontSize: 11, color: K.mute, align: "center" });
  s.addText("Consumer  →  planned B2B", { isTextBox: true, x: bx - 2.55, y: by + bh / 2 - 0.15, w: 4.6, h: 0.3, fontSize: 11, color: K.mute, align: "center", rotate: 270, margin: 0, fontFace: L.BF });
  const pts = [["Ninjacart", 4, 4], ["WayCool", 5, 3.3], ["DeHaat", 3, 2.2], ["Hyperpure", 4.2, 3], ["Zepto", 4.8, 1.2], ["Blinkit", 4.6, 1.0], ["KisanKonnect", 3.8, 1.4], ["Otipy (closed)", 3.0, 1.0], ["Mandi vendors", 2, 3], ["BiGeo", 1.1, 4.7]];
  pts.forEach(([n, a, b]) => {
    const x = bx + (a - 0.8) / 4.6 * bw, y = by + bh - (b - 0.6) / 4.6 * bh; const me = n === "BiGeo";
    s.addShape("ellipse", { x: x - (me ? 0.17 : 0.11), y: y - (me ? 0.17 : 0.11), w: me ? 0.34 : 0.22, h: me ? 0.34 : 0.22, fill: { color: me ? K.saffron : K.green }, line: { color: K.white } });
    tx(s, n, { x: x + 0.2, y: y - 0.15, w: 1.8, h: 0.3, fontSize: me ? 13 : 11, bold: me, color: me ? K.saffron : K.ink });
  });
  card(s, 8.9, 2.0, 3.8, 4.6, K.forest);
  tx(s, "HONEST READ", { x: 9.15, y: 2.2, w: 3.3, h: 0.3, fontSize: 11, bold: true, color: "E9A15A", charSpacing: 2 });
  bullets(s, ["The corner is open partly because it is small", "Hyperpure could add weekly contracts quickly", "Mandi vendors are the real rival: they give credit", "Our edge must be fill rate and price certainty, not tech"], { x: 9.15, y: 2.6, w: 3.35, h: 3.9, fontSize: 13.5, color: K.white });
  return s;
};

S.defensibility = (p, k = "OUR DEFENSIBILITY") => {
  const s = content(p, { kicker: k, title: "Our moat is thin today; it thickens only with contracts, density and plot-level data",
    source: "Assessment by this review. 'Today' reflects Dec 2026: no buyers signed, no runs completed.",
    notes: "We should not oversell defensibility. Today we have a map, a planner demo and grants. A route planner can be copied in a weekend with free tools. What can become hard to copy: three-month contracts with planned kitchens, corridor density that lowers our cost per kilo, plot-level harvest data that lets us promise fill rates others can't, and a preferred-partner position with Kheyti. None of these exist yet. The plan is designed to build them in that order." });
  const rows = [["Possible moat", "Strength today", "In 2 years if the plan works", "How it is built"],
    ["Route planner and village map", { text: "Weak (copyable)", options: { color: K.brick, bold: true } }, "Weak", "Useful tool, not a moat"],
    ["3-month contracts with planned kitchens", { text: "None", options: { color: K.brick, bold: true } }, { text: "Medium", options: { color: K.saffron, bold: true } }, "Fill-rate record, weekly reports"],
    ["Corridor density (cost per kg)", { text: "None", options: { color: K.brick, bold: true } }, { text: "Medium", options: { color: K.saffron, bold: true } }, "Fill one corridor before the next"],
    ["Plot-level harvest data", { text: "None", options: { color: K.brick, bold: true } }, { text: "Medium-strong", options: { color: K.green, bold: true } }, "Log every planting, harvest, rejection"],
    ["Preferred partner of Kheyti", { text: "None", options: { color: K.brick, bold: true } }, { text: "Medium", options: { color: K.saffron, bold: true } }, "Deliver the income result in the pilot"],
    ["Founder's Telangana network (TSIC, Telugu, grants)", { text: "Real", options: { color: K.green, bold: true } }, "Real", "Already exists"]];
  table(s, rows, { x: 0.6, y: 2.0, w: 12.1, colW: [4.0, 2.4, 2.8, 2.9], fs: 13.5, hfs: 13, rowH: 0.6 });
  return s;
};

S.financials = (p, k = "FINANCIAL PROJECTIONS") => {
  const rev = fy(R, "Total revenue"), gp = fy(R, "Gross profit"), np = fy(R, "Net profit before tax"), cum = fy(R, "Cumulative cash need (losses + WC)");
  const s = content(p, { kicker: k, title: "Base case: ₹44 Cr revenue and ₹2 Cr profit in year 5, a good regional business, not yet a venture one",
    source: "06_Financial_Model.xlsx FiveYear sheet, base scenario, redesigned operation. Volume path 0.6 → 3 → 10 → 25 → 50 t/day is an assumption. Conservative scenario loses money every year; aggressive reaches ~₹77 Cr revenue.",
    notes: "Five-year base case. Revenue grows from about half a crore in year one to 44 crore in year five, on volume rising from 600 kilos to 50 tonnes a day. Gross profit is about 22 percent of revenue. The business turns profitable in year three and makes about two crore before tax in year five, roughly four and a half percent of revenue. Total cash needed, including working capital, is about 1.7 crore over five years. In the conservative scenario, it never makes money. That is the honest picture: worth building, but the trading business alone is not a billion-dollar company." });
  const yl = ["Y1", "Y2", "Y3", "Y4", "Y5"];
  chart(s, "bar", [{ name: "Revenue (₹ Cr)", labels: yl, values: rev.map((v) => +(v / 1e7).toFixed(1)) }], {
    x: 0.6, y: 1.95, w: 6.2, h: 4.6, barDir: "col", chartColors: [K.green], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: '"₹"0.0',
    showTitle: true, title: "Revenue, ₹ crore (base)", showLegend: false, valAxisMinVal: 0 });
  const rows = [["₹ lakh", ...yl], ["Revenue", ...rev.map(lakh)], ["Gross profit", ...gp.map(lakh)], ["Net profit before tax", ...np.map((v) => ({ text: String(lakh(v)), options: { color: v < 0 ? K.brick : K.green, bold: true } }))], ["Cumulative cash need", ...cum.map(lakh)]];
  table(s, rows, { x: 7.1, y: 2.0, w: 5.6, colW: [1.85, 0.75, 0.75, 0.75, 0.75, 0.75], fs: 12, hfs: 12, rowH: 0.48 });
  card(s, 7.1, 4.65, 5.6, 1.9, K.pale);
  tx(s, "Scenario check (year 5 net profit before tax)", { x: 7.3, y: 4.75, w: 5.2, h: 0.3, fontSize: 12, bold: true, color: K.forest });
  const c5 = M.d2s1.FiveYear["Net profit before tax"][5], a5 = M.d2s3.FiveYear["Net profit before tax"][5];
  tx(s, `Conservative: ${inr(c5 / 1e5)} lakh  ·  Base: ${inr(np[4] / 1e5)} lakh  ·  Aggressive: ${inr(a5 / 1e5)} lakh`.replace(/₹-/g, "−₹"), { x: 7.3, y: 5.1, w: 5.2, h: 0.6, fontSize: 13 });
  tx(s, "GMV = revenue (merchant model). Net profit is before tax.", { x: 7.3, y: 5.8, w: 5.2, h: 0.5, fontSize: 11.5, color: K.mute });
  return s;
};

S.capital = (p, k = "CAPITAL REQUIREMENTS") => {
  const cap = R.Capital;
  const s = content(p, { kicker: k, title: "₹5 lakh is enough to prove the model at one cluster; raise equity only after that",
    source: "06_Financial_Model.xlsx Capital sheet (base, redesigned). 'Max kg/day' is what the cash left after setup and overhead buffer can carry in working capital and crates.",
    notes: "What each amount of money buys. With 50 thousand rupees we can only broker: the buyer pays the farmer, we take a commission. One lakh lets us run a few merchant deliveries for buyers who pay within a week. Five lakh supports about 900 kilos a day, enough to prove break-even at one cluster. Ten to twenty-five lakh funds two clusters. One crore funds about ten tonnes a day. The recommendation: fund the first five lakh with grants and the Flashpoint stipend, and raise equity only after the go or no-go decision." });
  const keys = Object.keys(cap).filter((k2) => /^\d/.test(k2));
  const rows = [["Capital", "Model", "Cash for WC", "Max kg/day", "Proves"]];
  keys.forEach((k2) => { const v = cap[k2]; rows.push([inr(+k2), v[0], typeof v[4] === "number" ? inr(v[4]) : "—", typeof v[5] === "number" ? Math.round(v[5]).toLocaleString("en-IN") : "n/a (brokered)", v[7]]); });
  table(s, rows, { x: 0.6, y: 2.0, w: 12.1, colW: [1.3, 4.2, 1.4, 1.5, 3.7], fs: 11.5, hfs: 12, rowH: 0.62 });
  return s;
};

S.roadmap = (p, k = "EXECUTION ROADMAP") => {
  const s = content(p, { kicker: k, title: "From ten buyer conversations this week to a profitable 10 t/day corridor in two years",
    source: "10_90_Day_Execution_Plan.xlsx (90-day plan and roadmap to 24 months). Budgets are cumulative and exclude working capital. Targets are goals, not forecasts.",
    notes: "The roadmap. This week: decide focus, survey prices at Bowenpally, talk to ten kitchens and send Kheyti the pilot proposal. By day thirty: three trial buyers and the first one lakh of revenue. By day ninety: five to eight buyers and about a tonne a day, then a go or no-go. By six months: a second cluster. By twelve months: three to five tonnes a day and a seed round or grant on real numbers. By twenty-four months: ten tonnes a day and EBITDA positive." });
  const ph = [["7 days", "10 kitchens; price survey; Kheyti proposal", "₹6k"], ["30 days", "3 trial buyers; 6 runs; ₹1 lakh revenue", "₹80k"], ["90 days", "5-8 buyers; ~1 t/day; go/no-go", "₹3.2 lakh"],
    ["6 months", "2nd cluster; 2-3 t/day; first 3-month contract", "₹12-15 lakh"], ["12 months", "3-5 t/day; seed or grant on real data", "₹30-50 lakh"], ["24 months", "10 t/day; EBITDA positive; 2nd city scoped", "₹1.5-3 Cr"]];
  s.addShape("line", { x: 0.9, y: 2.75, w: 11.6, h: 0, line: { color: K.line, width: 2 } });
  ph.forEach((q, i) => {
    const x = 0.6 + i * 2.05;
    node(s, x + 0.65, 2.45, 0.6, i + 1, i < 3 ? K.saffron : K.green, 14);
    tx(s, q[0], { x, y: 3.2, w: 1.9, h: 0.4, fontSize: 16, bold: true, color: K.forest, align: "center" });
    tx(s, q[1], { x, y: 3.65, w: 1.9, h: 1.5, fontSize: 12.5, align: "center" });
    tx(s, q[2], { x, y: 4.7, w: 1.9, h: 0.35, fontSize: 13, bold: true, color: K.green, align: "center" });
  });
  card(s, 0.6, 5.8, 12.1, 0.9, K.mist);
  tx(s, "Each phase has a no-go signal. Example: if cluster 2 costs more per kg than cluster 1, do not open cluster 3.", { x: 0.85, y: 5.85, w: 11.6, h: 0.8, fontSize: 14, color: K.forest, valign: "middle", bold: true });
  return s;
};

S.risks = (p, k = "RISKS AND MITIGATION") => {
  const s = content(p, { kicker: k, title: "The six things most likely to kill this, and what we do about each",
    source: "Risk assessment by this review. Likelihood and impact are judgement.",
    notes: "Six killers. One: buyers will not pay a premium for reliability; we test that first, in week one. Two: supply is too thin or too seasonal; FPO top-up and staggered planting address it. Three: buyers pay late and working capital runs out; written payment terms and stopping supply at fifteen days overdue. Four: Kheyti decides to build this itself or picks another startup; deliver numbers fast and offer to run it for them. Five: founder focus split between BiGeo and AcquaHT; this must be decided before the pilot starts." });
  const rows = [["Risk", "Likelihood", "Impact", "Mitigation", "Early signal"],
    ["Buyers won't pay for reliability", "High", "Fatal", "Test with 10 kitchens before any run", "< 3 of 10 sign a trial"],
    ["Supply thin or seasonal", "Medium", "High", "FPO top-up; staggered planting with Kheyti", "Fill < 90% two weeks"],
    ["Buyers pay late; cash runs out", "Medium", "High", "Written 7-15 day terms; pause at 15 days overdue", "Any buyer > 21 days"],
    ["Kheyti insources or picks a rival", "Medium", "High", "Ship numbers in 8 weeks; offer model C", "No data access by day 21"],
    ["Founder split across BiGeo and AcquaHT", "High", "Fatal", "Decide full-time owner before January", "Missed weekly runs"],
    ["Food-safety or quality incident", "Low", "High", "Grading SOP; crate traceability; FSSAI registration", "Rejections > 5%"]];
  table(s, rows.map((r, i) => i === 0 ? r : [r[0], { text: r[1], options: { bold: true, color: r[1] === "High" ? K.brick : K.saffron } }, { text: r[2], options: { bold: true, color: r[2] === "Fatal" ? K.brick : K.ink } }, r[3], r[4]]), { x: 0.6, y: 2.0, w: 12.1, colW: [3.2, 1.3, 1.1, 3.9, 2.6], fs: 12.5, hfs: 12.5, rowH: 0.6 });
  return s;
};

S.expansion = (p, k = "LONG-TERM EXPANSION") => {
  const m = R.Milestones;
  const g = (l) => m[l].slice(1, 5);
  const s = content(p, { kicker: k, title: "₹100 Cr of revenue needs ~110 t/day, ~700 buyers and 18 clusters; ₹1,000 Cr is Ninjacart-scale",
    source: "06_Financial_Model.xlsx Milestones sheet (base). Ninjacart FY25: ₹1,634 Cr revenue, ₹256 Cr loss (PTI, Dec 2025). Team sizes are estimates.",
    notes: "What each revenue milestone requires. One crore a year is about one tonne a day and eight buyers: one cluster. Ten crore is eleven tonnes a day and about seventy buyers. A hundred crore is about 110 tonnes a day, 700 buyers and 18 clusters, across Telangana and two more cities. A thousand crore is Ninjacart's size today, and Ninjacart still loses money. So revenue is not the goal. The goal is profit per kilo at each step." });
  const rows = [["Annual revenue", "₹1 Cr", "₹10 Cr", "₹100 Cr", "₹1,000 Cr"],
    ["Kg bought per day", ...g("Kg BOUGHT per day").map((v) => Math.round(v).toLocaleString("en-IN"))],
    ["B2B buyers", ...g("B2B buyers needed (at average volume)").map((v) => Math.round(v).toLocaleString("en-IN"))],
    ["Farmers (35% greenhouse / 65% FPO)", ...g("Farmers needed at 35% greenhouse / 65% FPO mix").map((v) => Math.round(v).toLocaleString("en-IN"))],
    ["Clusters", ...g("Clusters (≈300 farmers each)").map((v) => Math.round(v).toLocaleString("en-IN"))],
    ["Working capital", ...g("Working capital required").map((v) => "₹" + (v / 1e7 >= 1 ? (v / 1e7).toFixed(1) + " Cr" : Math.round(v / 1e5) + " lakh"))],
    ["Team (estimate)", ...g("Team size (estimate, input)").map(String)],
    ["Geography", ...g("Geography (estimate)")]];
  table(s, rows, { x: 0.6, y: 2.0, w: 12.1, colW: [3.3, 2.0, 2.2, 2.3, 2.3], fs: 12.5, hfs: 13, rowH: 0.55 });
  return s;
};

S.becomes = (p, k = "WHAT WE COULD BECOME") => {
  const s = content(p, { kicker: k, title: "A billion-dollar outcome needs us to become the planning layer for fresh produce, not a bigger trader",
    source: "Judgement of this review. Probability estimates are guesses and are labelled as such.",
    notes: "Could this be a billion-dollar company? As a trader, almost certainly not: the best-funded produce traders in India lose money at over a thousand crore of revenue. The path to a large outcome is different. If plot-level forecasts and weekly contracts work, the same software can plan supply for other traders, FPOs, Kheyti's other states and large kitchen chains, and earn licence fees and finance income with much better margins. That needs three things to be true: contracts that buyers renew, forecasts that beat simple averages, and partners willing to pay for planning. Our guess is a five percent chance or less today. A profitable regional company earning 40 to 100 crore is the realistic good outcome." });
  const ph = [["6 months", "One cluster, 5-8 buyers, real per-kg numbers"], ["1 year", "3-5 t/day; Kheyti paid partner"], ["3 years", "10-25 t/day; 2-3 cities; contracts renew"], ["5 years", "₹40-80 Cr revenue; planning software used by partners"], ["10 years", "Supply-planning layer for protected cultivation and FPOs across states (if the data proves out)"]];
  ph.forEach((q, i) => {
    const y = 2.0 + i * 0.82;
    node(s, 0.6, y + 0.05, 0.55, "", i < 2 ? K.saffron : i < 4 ? K.green : K.forest);
    tx(s, q[0], { x: 1.35, y: y + 0.1, w: 1.6, h: 0.45, fontSize: 15, bold: true, color: K.forest });
    tx(s, q[1], { x: 3.0, y: y + 0.1, w: 5.4, h: 0.65, fontSize: 13.5 });
  });
  card(s, 8.8, 2.0, 3.9, 4.75, K.forest);
  tx(s, "WHAT MUST BE TRUE", { x: 9.05, y: 2.2, w: 3.4, h: 0.3, fontSize: 11, bold: true, color: "E9A15A", charSpacing: 2 });
  bullets(s, ["Buyers renew 3-month contracts (≥ 80%)", "Our forecast beats a simple average by 30%+", "Others pay for planning, not just produce", "Contribution ≥ ₹3/kg at 50 t/day"], { x: 9.05, y: 2.6, w: 3.4, h: 2.8, fontSize: 13.5, color: K.white });
  tx(s, "Our guess: ≤ 5% chance of a $1B outcome. A profitable ₹40-100 Cr company is the realistic win.", { x: 9.05, y: 5.4, w: 3.4, h: 1.25, fontSize: 13, bold: true, color: "E9A15A" });
  return s;
};

S.close = (p, o = {}) => dark(p, { kicker: o.kicker || "WHAT HAPPENS NEXT",
  title: o.title || "Ten kitchen conversations before one more line of code.",
  body: o.body || "This week: decide founder focus, survey Bowenpally prices, talk to ten planned kitchens, send Kheyti the pilot proposal. If three kitchens say yes, the pilot starts.",
  foot: o.foot || "Swamy, founder  ·  bigeo.in",
  notes: o.notes || "Close with the action. Do not build more software. Talk to ten kitchens this week. If three will sign a trial, we have a business to test with Kheyti. If none will, we have saved months." });

module.exports = { S, R, O, M, op, fy, inr, lakh };
