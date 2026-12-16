// Shared design system for BiGeo decks
const pptxgen = require("pptxgenjs");

const K = {
  forest: "14342B", green: "2F6B4F", sage: "8AA89A", mist: "EEF2EC", line: "C9D6CE",
  ink: "1B2420", mute: "5E6B64", saffron: "D9731A", brick: "B5472F", white: "FFFFFF", pale: "F6F8F5",
};
const THEME = {
  name: "BiGeo Field", headFontFace: "Cambria", bodyFontFace: "Calibri",
  colors: { dk1: K.ink, lt1: K.white, dk2: K.forest, lt2: K.mist, accent1: K.green, accent2: K.saffron, accent3: K.sage,
    accent4: K.line, accent5: K.mute, accent6: K.brick, hlink: K.green, folHlink: K.mute },
};
const W = 13.333, H = 7.5, MX = 0.6;
const HF = "Cambria", BF = "Calibri";

function newDeck(title) {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.author = "BiGeo";
  pres.company = "BiGeo";
  pres.title = title;
  pres.theme = { headFontFace: HF, bodyFontFace: BF };
  pres.defineSlideMaster({
    title: "DARK", background: { color: K.forest },
    objects: [
      { placeholder: { options: { name: "kicker", type: "body", x: MX, y: 0.55, w: 9, h: 0.35, fontFace: BF, fontSize: 12, bold: true, color: "E9A15A", charSpacing: 2, margin: 0 }, text: "" } },
      { placeholder: { options: { name: "title", type: "title", x: MX, y: 1.6, w: 11.6, h: 2.6, fontFace: HF, fontSize: 40, bold: true, color: K.white, valign: "top", align: "left", margin: 0 }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: MX, y: 4.5, w: 10.5, h: 1.6, fontFace: BF, fontSize: 18, color: "D6E2DA", valign: "top", margin: 0 }, text: "" } },
      { placeholder: { options: { name: "foot", type: "body", x: MX, y: 6.7, w: 12, h: 0.4, fontFace: BF, fontSize: 11, color: "A9BDB1", margin: 0 }, text: "" } },
    ],
  });
  pres.defineSlideMaster({
    title: "CONTENT", background: { color: K.white },
    margin: [0.5, 0.6, 0.6, 0.6],
    objects: [
      { placeholder: { options: { name: "kicker", type: "body", x: MX, y: 0.4, w: 10, h: 0.3, fontFace: BF, fontSize: 11, bold: true, color: K.saffron, charSpacing: 2, margin: 0 }, text: "" } },
      { placeholder: { options: { name: "title", type: "title", x: MX, y: 0.72, w: 12.1, h: 1.05, fontFace: HF, fontSize: 28, bold: true, color: K.forest, valign: "top", align: "left", margin: 0 }, text: "" } },
      { placeholder: { options: { name: "source", type: "body", x: MX, y: 6.95, w: 11.2, h: 0.36, fontFace: BF, fontSize: 9, color: K.mute, valign: "top", margin: 0 }, text: "" } },
    ],
    slideNumber: { x: 12.25, y: 6.95, w: 0.5, h: 0.3, fontFace: BF, fontSize: 9, color: K.mute, align: "right" },
  });
  return pres;
}

let SEC = null;
function section(pres, t) { pres.addSection({ title: t }); SEC = t; }

function dark(pres, { kicker = "", title, body = "", foot = "", notes = "" }) {
  const s = pres.addSlide({ masterName: "DARK", sectionTitle: SEC });
  if (kicker) s.addText(kicker, { placeholder: "kicker" });
  s.addText(title, { placeholder: "title" });
  if (body) s.addText(body, { placeholder: "body" });
  if (foot) s.addText(foot, { placeholder: "foot" });
  if (notes) s.addNotes(notes);
  return s;
}

function content(pres, { kicker, title, source = "", notes = "" }) {
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: SEC });
  s.addText(kicker, { placeholder: "kicker" });
  s.addText(title, { placeholder: "title" });
  if (source) s.addText(source, { placeholder: "source" });
  if (notes) s.addNotes(notes);
  return s;
}

// ---------- primitives ----------
function tx(s, text, o) {
  s.addText(text, Object.assign({ isTextBox: true, fontFace: BF, fontSize: 14, color: K.ink, margin: 0, valign: "top" }, o));
}
function card(s, x, y, w, h, fill = K.pale, name = "card") {
  s.addShape("roundRect", { x, y, w, h, fill: { color: fill }, line: { color: fill === K.white ? K.line : fill, width: 0.75 }, rectRadius: 0.08, objectName: name });
}
function node(s, x, y, d, label, fill = K.saffron, fs = 14) {
  s.addShape("ellipse", { x, y, w: d, h: d, fill: { color: fill }, line: { color: fill } });
  s.addText(String(label), { isTextBox: true, x, y, w: d, h: d, align: "center", valign: "middle", fontFace: BF, fontSize: fs, bold: true, color: K.white, margin: 0 });
}
function arrow(s, x1, y1, x2, y2, color = K.sage, w = 1.5, dash) {
  const o = { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.max(Math.abs(x2 - x1), 0.001), h: Math.max(Math.abs(y2 - y1), 0.001),
    line: { color, width: w, endArrowType: "triangle" }, flipH: x2 < x1, flipV: y2 < y1 };
  if (dash) o.line.dashType = dash;
  s.addShape("line", o);
}
function stat(s, x, y, w, big, label, color = K.forest, bigSize = 44) {
  tx(s, big, { x, y, w, h: 0.85, fontFace: HF, fontSize: bigSize, bold: true, color });
  tx(s, label, { x, y: y + 0.9, w, h: 0.9, fontSize: 14, color: K.mute });
}
function bullets(s, items, o) {
  const arr = items.map((t, i) => {
    const run = typeof t === "string" ? { text: t } : t;
    return { text: run.text, options: Object.assign({ bullet: { indent: 16 }, breakLine: i < items.length - 1, paraSpaceAfter: 6 }, run.options || {}) };
  });
  s.addText(arr, Object.assign({ isTextBox: true, fontFace: BF, fontSize: 15, color: K.ink, margin: 0, valign: "top" }, o));
}
function tag(s, x, y, text, fill = K.mist, color = K.forest, w) {
  const ww = w || Math.max(0.9, text.length * 0.085 + 0.3);
  s.addShape("roundRect", { x, y, w: ww, h: 0.3, fill: { color: fill }, line: { color: fill }, rectRadius: 0.15 });
  s.addText(text, { isTextBox: true, x, y, w: ww, h: 0.3, align: "center", valign: "middle", fontFace: BF, fontSize: 10, bold: true, color, margin: 0 });
  return ww;
}
function table(s, rows, o) {
  const hdr = rows[0].map((h) => ({ text: h, options: { bold: true, color: K.white, fill: { color: K.forest }, fontSize: o.hfs || 12 } }));
  const body = rows.slice(1).map((r, i) => r.map((c) => {
    const cell = typeof c === "object" && c !== null && c.text !== undefined ? c : { text: String(c) };
    cell.options = Object.assign({ fill: { color: i % 2 ? K.white : K.pale }, fontSize: o.fs || 12, color: K.ink }, cell.options || {});
    return cell;
  }));
  s.addTable([hdr, ...body], Object.assign({ fontFace: BF, border: { type: "solid", pt: 0.5, color: K.line }, margin: [0.04, 0.08, 0.04, 0.08], valign: "middle" }, o));
}
const AX = { catAxisLabelColor: K.mute, valAxisLabelColor: K.mute, catAxisLabelFontSize: 11, valAxisLabelFontSize: 10, catAxisLabelFontFace: BF, valAxisLabelFontFace: BF,
  valGridLine: { color: "E3E9E5", size: 0.5 }, catGridLine: { style: "none" }, dataLabelFontSize: 11, dataLabelFontFace: BF, dataLabelColor: K.ink,
  titleFontFace: BF, titleFontSize: 13, titleColor: K.forest, legendFontFace: BF, legendFontSize: 11, legendColor: K.mute, catAxisLineShow: false, valAxisLineShow: false };
function chart(s, type, data, o) { const x = Object.assign({}, AX, o); if (x.barDir === "bar") x.catAxisLabelPos = "low"; s.addChart(type, data, x); }

module.exports = { pptxgen, K, THEME, W, H, MX, HF, BF, newDeck, section, dark, content, tx, card, node, arrow, stat, bullets, tag, table, chart };
