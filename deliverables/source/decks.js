const path = require("path");
const L = require("./lib");
const { S } = require("./slides");
const { applyTheme } = require("/root/.claude/skills/synced/ffe78ac2-fc68-4178-843f-ecb449f91188_942059da-29fa-47e4-8c42-1ae01bb82acf/pptx/scripts/apply_theme.js");
const OUT = path.join(__dirname, "out");

function divider(p, n, t, b, notes) {
  return L.dark(p, { kicker: "PART " + n, title: t, body: b, notes });
}

async function master() {
  const p = L.newDeck("BiGeo Master Strategy");
  L.section(p, "Summary");
  S.cover(p); S.hardTruth(p); S.vision(p);
  L.section(p, "Market and problem");
  S.reality(p); S.chainToday(p); S.moneyLost(p); S.hiddenPain(p); S.whyFail(p); S.funding(p);
  L.section(p, "Insight");
  S.missing(p); S.contrarian(p); S.originalVsRedesign(p); S.supplyMath(p); S.whyNow(p);
  L.section(p, "Market size and focus");
  S.market(p); S.map(p); S.personas(p);
  L.section(p, "Solution");
  S.solution(p); S.howItWorks(p); S.mockups(p); S.aiMethods(p); S.architecture(p); S.dataMoat(p); S.demandLed(p); S.procurement(p);
  L.section(p, "Kheyti partnership");
  S.kheytiModels(p); S.kheytiValue(p); S.pilot(p);
  L.section(p, "Business");
  S.bizModel(p); S.unitEcon(p); S.gtm(p); S.density(p); S.matrix(p); S.defensibility(p);
  L.section(p, "Plan");
  S.financials(p); S.capital(p); S.roadmap(p); S.risks(p); S.expansion(p); S.becomes(p);
  S.close(p);
  const f = path.join(OUT, "01_Master_Strategy_Deck.pptx");
  await p.writeFile({ fileName: f }); await applyTheme(f, L.THEME); return f;
}

async function investor() {
  const p = L.newDeck("BiGeo Investor Pitch");
  L.section(p, "Pitch");
  S.cover(p, { kicker: "BIGEO · INVESTOR PITCH · PRE-SEED", title: "Weekly vegetable supply contracts for Hyderabad's planned kitchens, grown to order near the city.",
    body: "Stage: pre-revenue. No buyers signed, no runs completed. We are raising grant and stipend money first; equity only after a 90-day pilot proves the per-kilo numbers.",
    notes: "Open honestly. We are pre-revenue. This pitch is for grant-makers, fellowships and angels who back founders before traction. We will show the numbers we expect and the numbers that would make us stop." });
  S.reality(p, "PROBLEM"); S.hiddenPain(p, "THE PAIN"); S.solution(p, "SOLUTION"); S.whyNow(p); S.market(p);
  S.unitEcon(p); S.originalVsRedesign(p, "WHAT WE LEARNED FROM OUR OWN MODEL"); S.matrix(p, "COMPETITION"); S.gtm(p);
  S.financials(p); S.pilot(p, "THE NEXT 90 DAYS");
  S.close(p, { kicker: "THE ASK", title: "₹5 lakh of grant or stipend money to run a 90-day pilot with written stop rules.",
    body: "Uses: pilot running costs ~₹3.2 lakh (crates, scales, field trips, part-time helper, tools) and working capital ~₹2 lakh. We return with real per-kilo numbers and a go or no-go.",
    notes: "The ask is small and specific: five lakh rupees, ideally non-dilutive, to run the pilot. If the numbers hold we will raise a seed round on real data. If they do not, we stop and say so." });
  const f = path.join(OUT, "03_Investor_Pitch_Deck.pptx");
  await p.writeFile({ fileName: f }); await applyTheme(f, L.THEME); return f;
}

async function kheyti() {
  const p = L.newDeck("BiGeo x Kheyti Partnership Proposal");
  L.section(p, "Proposal");
  S.cover(p, { kicker: "PROPOSAL FOR KHEYTI · DRAFT FOR DISCUSSION", title: "A 90-day pilot to sell Kheyti greenhouse produce to Hyderabad's planned kitchens on weekly contracts.",
    body: "This is a proposal. Kheyti has not agreed to anything in it. Every number is a target to be measured together.",
    notes: "Open by being clear that this is a proposal, not a done deal. Our aim is a pilot that gives Kheyti a measurable farmer-income result with no inventory risk on its books." });
  S.hiddenPain(p, "WHAT WE HEARD AND WHAT WE THINK"); S.supplyMath(p, "WHY GREENHOUSES NEED A PARTNER"); S.solution(p, "WHAT WE WOULD SELL");
  S.howItWorks(p); S.kheytiValue(p); S.kheytiModels(p);
  dark0(p);
  S.pilot(p); S.mockups(p, "WHAT FARMERS WOULD SEE");
  S.close(p, { kicker: "WHAT WE ASK FROM KHEYTI", title: "Intro to one cluster of ~25 greenhouses, planting dates, and one person we can call.",
    body: "In return: all pilot data shared weekly, farmers paid every Friday by UPI, and a written result on farmer income at day 90. Next step: a 45-minute call to pick the cluster.",
    notes: "The ask is small: one cluster, planting data, one contact. Our offer is data, on-time payment and a measured result. Ask for the call to choose the cluster." });
  const f = path.join(OUT, "04_Kheyti_Partnership_Proposal.pptx");
  await p.writeFile({ fileName: f }); await applyTheme(f, L.THEME); return f;
}
function dark0(p) {
  return L.dark(p, { kicker: "THE HARD QUESTION", title: "\"Why should Kheyti work with us when it could build this itself?\"",
    body: "Because selling to kitchens is a daily sales and trading job that carries inventory, credit and quality risk, which a farmer-income nonprofit is right to keep off its books. Kheyti chose a venture-studio model with T-Hub for this reason. We take that risk, share all data, and Kheyti can take the playbook in-house later (model C).",
    notes: "Answer the hard question directly. Kheyti could build this, but trading carries inventory, credit and quality risk, and needs a daily sales effort in Hyderabad. Kheyti has signalled through Flashpoint that it wants startups to do this. We make it easy for Kheyti to leave or absorb the work later." });
}

(async () => { for (const fn of [master, investor, kheyti]) console.log(await fn()); })();
