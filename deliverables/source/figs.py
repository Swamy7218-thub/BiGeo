import json, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch

F, G, SAGE, MIST, SAF, BRICK, INK, MUTE = "#14342B", "#2F6B4F", "#8AA89A", "#EEF2EC", "#D9731A", "#B5472F", "#1B2420", "#5E6B64"
plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 9, "axes.spines.top": False, "axes.spines.right": False,
                     "axes.edgecolor": "#C9D6CE", "axes.labelcolor": MUTE, "xtick.color": MUTE, "ytick.color": MUTE})
OUT = "/tmp/claude-0/s/591030749730/scratchpad/build/tmp/"
M = json.load(open("/tmp/claude-0/s/591030749730/scratchpad/build/model_values.json"))


def box(ax, x, y, w, h, t, fc=MIST, tc=F, fs=8.5, bold=False):
    ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.02,rounding_size=0.08", fc=fc, ec="#C9D6CE", lw=0.8))
    ax.text(x + w / 2, y + h / 2, t, ha="center", va="center", color=tc, fontsize=fs, fontweight="bold" if bold else "normal", wrap=True)


def arr(ax, a, b, c=SAF):
    ax.add_patch(FancyArrowPatch(a, b, arrowstyle="-|>", mutation_scale=10, color=c, lw=1.2))


def value_chain():
    fig, ax = plt.subplots(figsize=(9, 2.6)); ax.set_xlim(0, 10); ax.set_ylim(0, 3); ax.axis("off")
    st = [("Farmer\n~33% of consumer ₹\n(tomato)", G, "white"), ("Aggregator /\nlocal trader", MIST, F), ("Mandi\ncommission agent", MIST, F), ("Wholesaler /\nvendor", MIST, F), ("Kitchen or\nretailer", F, "white")]
    for i, (t, fc, tc) in enumerate(st):
        box(ax, 0.1 + i * 2, 1.2, 1.7, 1.3, t, fc, tc, 8.5, True)
        if i < 4: arr(ax, (1.82 + i * 2, 1.85), (2.08 + i * 2, 1.85))
    ax.text(5, 0.6, "Loss after harvest: tomato 11.6% (8.4 pts at farm stage) · onion 7.3% · potato 6.0%   [Certain: NABCONS 2022 via PIB]", ha="center", color=MUTE, fontsize=8)
    ax.text(5, 0.2, "Information gap: kitchens know next week's menu; farmers know next week's harvest; nobody connects them   [Likely]", ha="center", color=BRICK, fontsize=8)
    fig.savefig(OUT + "value_chain.png", dpi=200, bbox_inches="tight"); plt.close(fig)


def losses():
    names = ["Ninjacart", "DeHaat (op.)", "WayCool FY23", "Vegrow", "KisanKonnect", "Bijak", "Arya.ag"]
    v = [-256, -207, -686, -154, -66, -61, 32]
    fig, ax = plt.subplots(figsize=(6.5, 2.8))
    ax.barh(names[::-1], v[::-1], color=[G if x > 0 else BRICK for x in v[::-1]])
    for i, x in enumerate(v[::-1]): ax.text(x + (8 if x > 0 else -8), i, f"{x:,}", va="center", ha="left" if x > 0 else "right", fontsize=8)
    ax.set_xlim(-800, 120); ax.axvline(0, color=MUTE, lw=0.6); ax.set_xlabel("Profit / loss, ₹ crore (FY25 unless noted)")
    fig.savefig(OUT + "losses.png", dpi=200, bbox_inches="tight"); plt.close(fig)


def funding():
    fig, ax = plt.subplots(figsize=(6.5, 2.5))
    yrs, v = ["2021", "2022", "2023", "2024", "2025"], [1170, 851, 498, 391, 182]
    ax.bar(yrs, v, color=[SAGE] * 4 + [SAF])
    for i, x in enumerate(v): ax.text(i, x + 20, f"${x}M", ha="center", fontsize=8)
    ax.set_ylabel("$ million"); ax.set_ylim(0, 1350)
    fig.savefig(OUT + "funding.png", dpi=200, bbox_inches="tight"); plt.close(fig)


def ebitda():
    lab = ["0.1", "0.5", "1", "5", "10", "50", "100"]
    a = [x / 1e5 for x in M["d1s2"]["Operations"]["EBITDA per month"][1:8]]
    b = [x / 1e5 for x in M["d2s2"]["Operations"]["EBITDA per month"][1:8]]
    fig, ax = plt.subplots(figsize=(6.5, 2.7)); import numpy as np; x = np.arange(7)
    ax.bar(x - 0.2, a, 0.4, color=BRICK, label="Original design"); ax.bar(x + 0.2, b, 0.4, color=G, label="Lean redesign")
    ax.set_xticks(x, [l + " t/day" for l in lab]); ax.set_ylabel("EBITDA / month, ₹ lakh"); ax.axhline(0, color=MUTE, lw=0.6); ax.legend(frameon=False)
    ax.set_yscale("symlog", linthresh=1)
    fig.savefig(OUT + "ebitda.png", dpi=200, bbox_inches="tight"); plt.close(fig)


def architecture():
    fig, ax = plt.subplots(figsize=(9.5, 5.2)); ax.set_xlim(0, 10); ax.set_ylim(0, 6); ax.axis("off")
    cols = [("SOURCES", 0.1), ("INGEST", 2.6), ("STORE", 5.0), ("SERVE", 7.5)]
    for t, x in cols: ax.text(x + 1.1, 5.75, t, ha="center", color=SAF, fontweight="bold", fontsize=9)
    src = ["WhatsApp Cloud API\n(farmers, buyers)", "Buyer order form\n(web, Sheets)", "Agmarknet / eNAM\n(data.gov.in)", "IMD + Open-Meteo\nweather", "Sentinel-2 imagery\n(later)", "Pack-point app\n(kg, grade, photo)"]
    for i, t in enumerate(src): box(ax, cols[0][1], 4.85 - i * 0.85, 2.2, 0.7, t, MIST, F, 7.5)
    ing = [("Webhook service\n(FastAPI)", MIST, F), ("LLM parser + human\napproval queue", "#FBE9D8", F), ("Nightly ETL jobs\n(prices, weather)", MIST, F)]
    for i, (t, fc, tc) in enumerate(ing): box(ax, cols[1][1], 4.4 - i * 1.4, 2.2, 1.0, t, fc, tc, 7.8)
    box(ax, cols[2][1], 2.6, 2.2, 2.2, "PostgreSQL + PostGIS\n\nfarms · plantings · orders\nharvest_logs · crates\ntrips · payments · prices", F, "white", 7.2, True)
    box(ax, cols[2][1], 1.2, 2.2, 1.0, "Object store\n(photos, voice notes)", MIST, F, 7.8)
    eng = [("Harvest forecast\n(crop curves → GBM)", MIST, F), ("Order-to-farm planner\n(OR-Tools MILP)", MIST, F), ("Route & load planner\n(OR-Tools VRP + OSRM)", MIST, F), ("Ops dashboard\n(human approves plan)", SAF, "white"), ("Outbound WhatsApp,\ntrip sheets, UPI file", MIST, F)]
    for i, (t, fc, tc) in enumerate(eng): box(ax, cols[3][1], 4.85 - i * 1.05, 2.3, 0.85, t, fc, tc, 7.8)
    for i in range(6): arr(ax, (2.32, 5.2 - i * 0.85), (2.58, 4.9 - min(i, 2) * 1.4 + 0.0 if i < 3 else 2.0 - (i - 3) * 0.3))
    for y in (4.9, 3.5, 2.1): arr(ax, (4.82, y), (4.98, 3.7))
    for i in range(5): arr(ax, (7.22, 3.7), (7.48, 5.27 - i * 1.05))
    ax.text(5, 0.35, "Feedback loop: deliveries, rejections and payments are written back nightly and re-fit the forecast weekly.", ha="center", color=MUTE, fontsize=8, style="italic")
    fig.savefig(OUT + "architecture.png", dpi=200, bbox_inches="tight"); plt.close(fig)


def dataflow():
    fig, ax = plt.subplots(figsize=(9.5, 2.4)); ax.set_xlim(0, 10); ax.set_ylim(0, 2.4); ax.axis("off")
    st = ["THU 6 pm\nBuyer orders\nlocked", "FRI\nPlanner books\nfarms (MILP)", "Each eve\nFarmers confirm\nkg on WhatsApp", "6:30 am\nPickup + crate\nIDs scanned", "10 am\nGrade, deliver,\nrejections logged", "FRI\nUPI payout +\nbuyer invoice"]
    for i, t in enumerate(st):
        box(ax, 0.05 + i * 1.66, 0.7, 1.45, 1.3, t, F if i in (1, 5) else MIST, "white" if i in (1, 5) else F, 7.8, True)
        if i < 5: arr(ax, (1.52 + i * 1.66, 1.35), (1.7 + i * 1.66, 1.35))
    ax.text(5, 0.25, "Every arrow writes a row: order_lines → allocations → harvest_confirmations → crate_events → deliveries → payments", ha="center", fontsize=8, color=MUTE)
    fig.savefig(OUT + "dataflow.png", dpi=200, bbox_inches="tight"); plt.close(fig)


def all_figs():
    import os; os.makedirs(OUT, exist_ok=True)
    value_chain(); losses(); funding(); ebitda(); architecture(); dataflow()


if __name__ == "__main__":
    all_figs()
