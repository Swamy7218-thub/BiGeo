"""Shared helpers: python-docx documents in the BiGeo style, converted to PDF by LibreOffice."""
import os, subprocess
from docx import Document
from docx.shared import Pt, RGBColor, Inches, Cm
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

FOREST = RGBColor(0x14, 0x34, 0x2B); SAFFRON = RGBColor(0xD9, 0x73, 0x1A); MUTE = RGBColor(0x5E, 0x6B, 0x64)
SK = "/root/.claude/skills/synced/ffe78ac2-fc68-4178-843f-ecb449f91188_942059da-29fa-47e4-8c42-1ae01bb82acf/pptx/scripts/office/soffice.py"


def new(title, subtitle):
    d = Document()
    sec = d.sections[0]
    sec.page_width, sec.page_height = Cm(21), Cm(29.7)
    for m in ("left_margin", "right_margin"): setattr(sec, m, Cm(2.2))
    sec.top_margin = sec.bottom_margin = Cm(2)
    st = d.styles["Normal"]; st.font.name = "Calibri"; st.font.size = Pt(10.5)
    st.element.rPr.rFonts.set(qn("w:eastAsia"), "Calibri")
    st.paragraph_format.space_after = Pt(5); st.paragraph_format.line_spacing = 1.12
    for lvl, size, col in ((1, 16, FOREST), (2, 12.5, FOREST), (3, 11, SAFFRON)):
        h = d.styles[f"Heading {lvl}"]; h.font.name = "Cambria"; h.font.size = Pt(size); h.font.bold = True; h.font.color.rgb = col
        h.element.rPr.rFonts.set(qn("w:asciiTheme"), "") if False else None
        h.paragraph_format.space_before = Pt(14 if lvl == 1 else 10); h.paragraph_format.space_after = Pt(4)
    p = d.add_paragraph(); r = p.add_run("BIGEO · STRATEGY REVIEW · DECEMBER 2026"); r.font.size = Pt(9); r.font.bold = True; r.font.color.rgb = SAFFRON
    p = d.add_paragraph(); r = p.add_run(title); r.font.name = "Cambria"; r.font.size = Pt(24); r.font.bold = True; r.font.color.rgb = FOREST
    p = d.add_paragraph(); r = p.add_run(subtitle); r.font.size = Pt(12); r.font.color.rgb = MUTE
    footer = sec.footer.paragraphs[0]; footer.text = "BiGeo strategy review · Dec 2026 · Claims tagged [Certain] / [Likely] / [Guessing]. Re-check sources before quoting."
    footer.runs[0].font.size = Pt(8); footer.runs[0].font.color.rgb = MUTE
    return d


def h(d, text, lvl=1): d.add_heading(text, lvl)


def para(d, text, bold_lead=None, italic=False, size=None):
    p = d.add_paragraph()
    if bold_lead:
        r = p.add_run(bold_lead + " "); r.bold = True
    r = p.add_run(text); r.italic = italic
    if size: r.font.size = Pt(size)
    return p


def bullets(d, items, style="List Bullet"):
    for it in items:
        p = d.add_paragraph(style=style)
        if isinstance(it, tuple):
            r = p.add_run(it[0] + " "); r.bold = True; p.add_run(it[1])
        else:
            p.add_run(it)


def callout(d, title, text):
    t = d.add_table(rows=1, cols=1); t.alignment = WD_TABLE_ALIGNMENT.CENTER
    c = t.cell(0, 0); shade(c, "EEF2EC")
    p = c.paragraphs[0]; r = p.add_run(title.upper()); r.bold = True; r.font.size = Pt(8.5); r.font.color.rgb = SAFFRON
    p2 = c.add_paragraph(); r = p2.add_run(text); r.font.size = Pt(10.5); r.font.color.rgb = FOREST
    d.add_paragraph()


def shade(cell, hexcol):
    tcPr = cell._tc.get_or_add_tcPr(); s = OxmlElement("w:shd")
    s.set(qn("w:val"), "clear"); s.set(qn("w:color"), "auto"); s.set(qn("w:fill"), hexcol); tcPr.append(s)


def table(d, rows, widths=None, fs=9):
    t = d.add_table(rows=len(rows), cols=len(rows[0])); t.style = "Table Grid"; t.alignment = WD_TABLE_ALIGNMENT.CENTER
    if widths:
        t.autofit = False
        tw = sum(widths); widths = [w * 6.5 / tw for w in widths]
        tblPr = t._tbl.tblPr; lay = OxmlElement("w:tblLayout"); lay.set(qn("w:type"), "fixed"); tblPr.append(lay)
        grid = t._tbl.tblGrid
        for gc, w in zip(grid.findall(qn("w:gridCol")), widths): gc.set(qn("w:w"), str(int(w * 1440)))
    for i, row in enumerate(rows):
        for j, v in enumerate(row):
            c = t.cell(i, j); c.text = ""
            r = c.paragraphs[0].add_run(str(v)); r.font.size = Pt(fs)
            c.paragraphs[0].paragraph_format.space_after = Pt(1)
            if i == 0:
                r.bold = True; r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF); shade(c, "14342B")
            elif i % 2 == 0:
                shade(c, "F6F8F5")
            if widths: c.width = Inches(widths[j])
    d.add_paragraph()
    return t


def image(d, path, w=6.3, caption=None):
    d.add_picture(path, width=Inches(w))
    if caption:
        p = d.add_paragraph(); r = p.add_run(caption); r.italic = True; r.font.size = Pt(8.5); r.font.color.rgb = MUTE


def save(d, docx_path, pdf=True):
    d.save(docx_path)
    if pdf:
        out = os.path.dirname(docx_path)
        subprocess.run(["python3", SK, "--headless", "--convert-to", "pdf", "--outdir", out, docx_path], check=True, capture_output=True)
        return docx_path[:-5] + ".pdf"
    return docx_path
