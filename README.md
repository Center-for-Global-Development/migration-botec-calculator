# Migration BOTEC calculator

Interactive for the CGD blog "What AI Philanthropy Should Fund to Make Labor Mobility Work at Scale" (Dempster and Wendle). One figure: `migration-botec.html`.

**Live figure:** <https://center-for-global-development.github.io/migration-botec-calculator/migration-botec.html>
· **Live review page:** <https://center-for-global-development.github.io/migration-botec-calculator/preview.html>
· local: [`migration-botec.html`](migration-botec.html), [`preview.html`](preview.html)

| File | What it is |
|---|---|
| `migration-botec.html` | The figure (`data-cgd-interactive-name="migration-botec-calculator"`). |
| `data/presets.js` | Preset scenarios and constants (cash benchmark, bar, AIM range). |
| `shared/` | The shared CGD layer, unchanged: `cgd-figure.css`, `cgd-responsive.css`, `chart-core.js`, `dom.js`, `cgd-embed.js`. |
| `preview.html` | Review page that embeds the figure as cgdev.org does and applies the height it reports. Not for publication. |
| `qa/verify.py` | QA gate (Python port of `verify.mjs`): headless Chromium at 320/768/1200px. |
| `.github/workflows/verify.yml` | Runs the QA gate on every push to `main` and on pull requests. |
| `.nojekyll` | Serves the repo as-is on GitHub Pages. |

**Question.** How much good does a philanthropic dollar spent on migration pathways do, and does it beat giving cash and Coefficient Giving's bar?

**Default state.** Preset "Seasonal work, Kenya–UK" (author, 8 Dec 2026, to match the blog's worked example; set by `DEFAULT_PRESET`), shown in US dollars: each $1 does as much good as about $33 given in cash and adds about $120 to migrants' and families' incomes; one extra worker costs about $420, matches cash below about $14,000 and clears Coefficient Giving's bar below about $1,400.

**Display units (settled 3 Dec 2026).** A "Show results in" toggle switches between:
- *US dollars* (default, for readers new to Coefficient Giving's framework). Chart axis: good done per $1, as the GiveDirectly cash transfer that would do as much good ($CG value ÷ ~105), fixed at $0.10–$1,000. Coefficient Giving's 1,000× bar is about $9.50 on this scale. The panel also reports extra income per $1: price-adjusted kept earnings minus home income, plus remittances, over years abroad.
- *Coefficient Giving $*: the same model in $CG per US$ (10× to 100,000×), with cash at 105× and the bar at 1,000×.
The unit persists across preset changes and Reset. Each unit has its own fixed axis.

## Model

All in `calc()` (pure function, exposed as `window.MIGRATION_BOTEC_CALC` for QA):

- Worker, per year: `50,000 × ln(wage × (1 − remit) × ppp ÷ origin)`
- Family, per year: `family × 50,000 × ln(1 + (remit × wage ÷ family) ÷ (origin × famRatio))`
- Value per additional migrant = (worker + family) × years abroad. Undiscounted; excludes post-return earnings and destination effects.
- Additional migrants credited = flow × chance × years credited × share of credit
- Cost per additional migrant = grant cost × (1 − share repaid and reused) ÷ additional migrants credited. Repaid money is assumed to fund further migrants on the same terms indefinitely, so each dollar funds 1 ÷ (1 − r) dollars of program.
- Return (×) = value per migrant ÷ cost per additional migrant
- Cash = 50,000 × ln 2 ÷ 330 ≈ 105×; bar = 1,000× (Coefficient Giving cost-effectiveness page, checked 3 Dec 2026)
- AIM information platform: US$26–78 per DALY-equivalent at $CG 100,000 per DALY = 1,282–3,846×

Outputs are shown to two significant figures. Slider moves on log scales also snap to two significant figures; preset values are kept exactly.

## Hand-checked benchmarks (Python, matched in the browser)

| Preset | Value per migrant ($CG) | Cost per additional migrant | Return ($CG per $) | Good done per $1, as cash | Extra income per migrant | Extra income per $1 |
|---|---|---|---|---|---|---|
| Industry infrastructure | 2,114,066 | $536 | 3,946× | $37.6 | $165,200 | $308 |
| Visa policy advocacy | 2,509,728 | $406 | 6,178× | $58.8 | $219,100 | $539 |
| Seasonal work, Kenya–UK | 1,442,246 | $417 | 3,461× | $33.0 | $49,788 | $119 |
| Nurses, Kenya–Germany | 3,564,936 | $2,170 | 1,643× | $15.6 | $335,140 | $154 |
| Skilled refugees, Uganda–UK | 5,907,455 | $4,094 | 1,443× | $13.7 | $645,830 | $158 |
| Single student, Uganda–Germany | 12,976,912 | $4,443 | 2,921× | $27.8 | $771,053 | $174 |

Rechecked 8 Dec 2026 after the student preset moved to Malengo's own figures (Python, matched in the browser).

Cross-check: with GWF inputs (family income $1,250) the worker+family value is $CG 2.12m, within 2% of the $CG 2.09m in the Global Workforce Fund BOTEC's Single Worker Impact tab excluding post-return income (the GWF uses 13.85 expected years and deducts a $360 ISA repayment).

## Preset sources

Inputs live in `data/presets.js`. Systems presets: the Global Workforce Fund BOTEC (The Migration Opportunity), "market infrastructure" and "policy change" pillars, with the fund's 0.8 overlap adjustment folded into share of credit. Policy: GWF values a single win at 100,000 workers a year, with five coalitions each at 5%; shown as 100,000 a year at a 20% chance (reviewer, 3 Dec 2026; GWF's own figures imply about 25,000 a year expected). Destination wage raised to $35,000 for visa routes in the US and UK (reviewer request). Nurses: TMF Velocity SROI, $366k first-cohort grant plus the model's $1.1m follow-on funding to break-even, 100 placed in year 1 growing 20% a year (about 750 over five years of intake), at a 90% chance (author, 3 Dec 2026). Skilled refugees: TBB UK pathway CEA (net philanthropic cost after loan recovery, so each further cohort costs about the same again; one cohort shown), at an 85% chance (author, 3 Dec 2026); price ratio 0.42 (Uganda and UK price levels, World Bank). Single student (rechecked against Malengo's own best guess, Fall 2025, in the Malengo_BOTEC sheet of GiveWell's public workbook; author, 8 Dec 2026): cost $30,010; 74.3% get a job in Germany (chance of success); home income $1,503; average income after ISA repayments $44,800, of which 8% ($3,604) is remitted to four households at $511 per person (famRatio 0.34); price ratio 0.4172. Cost repaid and reused 89%: Malengo expects 1.52 future scholars funded per student, and its future-cohort total (discounted at 4%, capped at 100 years) is 9.4 times one cohort's value, which the calculator's 1 ÷ (1 − r) reproduces at r = 0.89. GiveWell's January 2024 view was far more cautious (0.73 future scholars, about 40% after discounting), which the preset used before. Years abroad stays at GiveWell's 40 (author's choice): Malengo uses 59.4 working years discounted at 4%, equivalent to about 23 undiscounted years. Not captured: Malengo's household multipliers, gains for the 26% who return to Uganda, mortality and network effects. Seasonal: reviewer figures, about £16,000 gross a season ($21,300 at $1.33/£) with 70% (£11,300) sent home; $1m grant (reviewer, 3 Dec 2026) for 3,000 extra placements a year at an 80% chance (author, 3 Dec 2026); 50% of the cost repaid through an income-share agreement and reused, and a 50% share of credit because the scheme already runs (author, 8 Dec 2026; the two offset, so cost per extra worker stays about $417); price ratio 0.40 (Kenya and UK price levels); third-decile Kenyan income. Several of these models are unpublished; the notes name only public sources.

## Settled design calls

- Title "Labor migration can be philanthropically efficient"; tagline, panel subtitle wording ("The grant facilitates one migrant for every …" (author, 8 Dec 2026); "breaks even with cash at less than … in costs per migrant and clears Coefficient Giving’s funding bar at up to …") and notes text set by the author, 3 Dec 2026. The notes end "Scenarios are illustrative." (author, 3 Dec 2026). US spelling ("program") in all reader-facing text.
- Slider layout (author, 3 Dec 2026), three columns of two on wide screens. The first group is headed "A typical additional migrant" (author, 8 Dec 2026), as the inputs are assumptions applied to every extra migrant. Migrant: Income at home / Earnings abroad; Share sent home / Family sharing remittances; Years abroad / Buying power of pay abroad. Grant: Grant cost / Share of credit; Chance it works / Extra migrants a year; Cost repaid and reused / Years of intake credited. The DOM lists sliders column by column (`SLIDER_ORDER`, `grid-auto-flow: column`), so each pair stays together as a row of two below 760px and in sequence on phones.
- The price-level input is labelled "Buying power of pay abroad" (author, 8 Dec 2026), so that higher reads as better for the worker. Shown as a percentage: 40% means a dollar spent abroad buys what 40 cents buys at home. Its tooltip follows the slider (`tip` is a function of the value, refreshed in `syncControls`). Earlier labels: "Value of a dollar abroad", "Buying power of $1 abroad", "Price level at home vs abroad".
- Rows saved for a narrow blog column (author, 3 Dec 2026): the scenario menu and units toggle share one row down to 460px wide (the menu shrinks from 340px; at 640px and below the toggle reads "US$" / "$CG", with full names in the tooltips and accessible names). On phones the toggle takes its own row with "Show results in" beside it. "Cost per additional migrant" sits on the right of "The grant" heading line rather than in a row of its own. Chart starts at 445px down at 640px wide (was 583px before the slider and row changes) and 565px at 390px (was 985px).
- Slim sliders, a deliberate departure from the sister figures (author, 3 Dec 2026): the figure sits in a narrow blog column, and the native controls made a heavy block above the chart. 2px track filled to the thumb (`--fill`, set in `syncControls`), 12px thumb, 16px hit height (20px on phones). Sliders stay in two columns down to 340px; single column only below that. Effect: control bank 490 → 384px at 640px wide, 869 → 502px at 390px.

- Values are not discounted, following Coefficient Giving's framework.
- Family income per person is a fixed share of the worker's origin income per preset (`famRatio`), not a slider, to keep the control bank to 12 inputs.
- The chart's axis is fixed at 10× to 100,000× (log); values outside show as `<10×` or `>100,000×` at the edge.
- Reference rows show each preset at its own default inputs; only "Your scenario" moves.
- "Years of intake credited" counts years of new arrivals, not years abroad: each migrant is counted once, and their time abroad is in "Years abroad". Raising it only lowers cost per migrant when the grant cost is a fixed sum (systems grants, the nurse program's set-up and follow-on funding); for per-person costs, more cohorts cost proportionally more.
- "Cost repaid and reused" (0–100%) handles income-share agreements and recycled loans. TBB's cost is already net of loan repayment, so it stays at 0 there. At 100% (author, 3 Dec 2026) the grant has no net cost: the heading reads "With all costs repaid and reused, the grant pays for itself", the readout shows $0, tooltips say "Unlimited: no net cost", and the dot sits at the right edge labelled "No net cost".
- Share sent home runs to 85%, the upper end seen in seasonal schemes.
- Value labels for off-scale or right-edge dots flip to the left of the dot (the label is now measured after it is attached to the page).

## Verification (3 Dec 2026)

Rendered in the Claude desktop browser pane at 320, 360, 390, 700 and 1200px: control-overflow audit clean, no SVG text clipped or overlapping, no page overflow, select at 16px on phones with option text fitting, no console errors. Exercised: preset change, slider moves, reset (disabled when pristine), a no-gain state, an off-scale state, tooltip on pointer, Escape. After the US$ switch and units toggle: re-audited at 320 and 700px in both units (clean), unit persists across preset change, notes switch with the unit. After the repayments input (third round): audits clean at 320, 700 and 1200px; Reset restores the student preset's 40%. QA gate (`python qa/verify.py migration-botec.html`): pass at 320, 768 and 1200px. `preview.html`: the iframe applies the reported height (1,222px at 800px wide), and `interactive_view` and `interactive_engagement` arrive. **Not yet run:** a check with Sofia Pro loaded, and the production-parent resize/origin test on cgdev.org.

## Local preview

```
python -m http.server 8765 --directory .
```

Then open `http://localhost:8765/preview.html` to test the iframe contract.

## QA gate

```
python -m pip install playwright
python -m playwright install chromium
python qa/verify.py migration-botec.html
```
