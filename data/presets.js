/* Preset scenarios for migration-botec.html. Illustrative inputs drawn from the
   models listed in README.md; they are not evaluations of any organisation.
   Fields:
     origin   counterfactual annual income of the worker at home (US$)
     wage     gross annual earnings in the destination (US$)
     ppp      value of a destination dollar spent by the worker, relative to home (0-1)
     remit    share of gross earnings sent home (0-1)
     years    expected years earning in the destination
     family   family members at home sharing the remittances
     famRatio family members' income per person as a share of the worker's origin income
     cost     philanthropic cost of the grant (US$)
     recycle  share of the cost repaid (e.g. through income-share agreements) and reused to fund
              further migrants on the same terms (0-1); net cost = cost x (1 - recycle)
     flow     additional migrants a year if the grant succeeds
     chance   probability the grant succeeds (0-1)
     credit   years of intake credited to the grant (each migrant counts once; time abroad is `years`)
     share    share of the credit taken by this funder (0-1) */
window.MIGRATION_BOTEC = {
  // $CG per unit of ln(income) per person per year (Coefficient Giving reference income).
  refIncome: 50000,
  // GiveDirectly in $CG per US$: 50,000 x ln(2) / US$330 per doubled year of income.
  cashX: 50000 * Math.log(2) / 330,
  // Coefficient Giving's current bar (cost-effectiveness page, checked 3 Dec 2026).
  barX: 1000,
  // AIM (2024) digital migration platform: US$26-78 per DALY-equivalent; $CG 100,000 per DALY.
  aim: { lo: 100000 / 78, hi: 100000 / 26 },
  presets: [
    { id: 'infra', group: 'Systems grants', name: 'Industry infrastructure', short: 'Industry systems',
      origin: 3600, wage: 28000, ppp: 0.5, remit: 0.10, years: 14, family: 4, famRatio: 0.35,
      cost: 30000000, recycle: 0, flow: 35000, chance: 0.5, credit: 5, share: 0.64 },
    // GWF values a single policy win at 100,000 workers a year; 20% chance (reviewer, 3 Dec 2026).
    { id: 'policy', group: 'Systems grants', name: 'Visa policy advocacy', short: 'Visa policy',
      origin: 3600, wage: 35000, ppp: 0.5, remit: 0.10, years: 14, family: 4, famRatio: 0.35,
      cost: 13000000, recycle: 0, flow: 100000, chance: 0.2, credit: 5, share: 0.32 },
    // Gross pay about £16,000 a season (US$21,300 at $1.33/£), about 70% (£11,300) sent home.
    // US$1m grant (reviewer); 3,000 a year at an 80% chance (reviewer, 3 Dec 2026). Half the cost repaid through an
    // income-share agreement and reused; 50% share of credit, as the scheme already runs (author, 8 Dec 2026).
    { id: 'seasonal', group: 'Placement programs', name: 'Seasonal work, Kenya–UK', short: 'Seasonal work',
      origin: 870, wage: 21300, ppp: 0.40, remit: 0.70, years: 3, family: 4, famRatio: 0.575,
      cost: 1000000, recycle: 0.5, flow: 3000, chance: 0.8, credit: 1, share: 0.5 },
    // TMF Velocity: US$366k first-cohort grant plus US$1.1m follow-on to break-even; 100 placed in year 1,
    // growing 20% a year, so about 750 over five years of intake; 90% chance (reviewer, 3 Dec 2026).
    { id: 'nurse', group: 'Placement programs', name: 'Nurses, Kenya–Germany', short: 'Nurses',
      origin: 4440, wage: 47000, ppp: 0.39, remit: 0.10, years: 20, family: 4, famRatio: 0.35,
      cost: 1465000, recycle: 0, flow: 150, chance: 0.9, credit: 5, share: 1 },
    // TBB UK: cost is already net of expected loan repayment, so recycle stays 0. 85% chance (reviewer, 3 Dec 2026).
    { id: 'refugee', group: 'Placement programs', name: 'Skilled refugees, Uganda–UK', short: 'Skilled refugees',
      origin: 3550, wage: 63000, ppp: 0.42, remit: 0.08, years: 25, family: 4, famRatio: 0.35,
      cost: 348000, recycle: 0, flow: 100, chance: 0.85, credit: 1, share: 1 },
    // Malengo's own best guess (Fall 2025), from the Malengo_BOTEC sheet of GiveWell's public workbook (author, 8 Dec 2026):
    // cost $30,010; 74.3% get a job in Germany; home income $1,503; average income after ISA repayments $44,800,
    // of which 8% ($3,604) is remitted to 4 households at $511 per person; price ratio 0.4172.
    // Repaid and reused 89%: Malengo expects 1.52 future scholars per student; its future-cohort total (discounted at 4%,
    // capped at 100 years) is 9.4 times one cohort's value, equivalent to 1 / (1 - 0.89).
    // Years abroad stays at 40 (GiveWell); Malengo uses 59.4 working years discounted at 4% (author, 8 Dec 2026).
    { id: 'uni', group: 'Placement programs', name: 'Single student, Uganda–Germany', short: 'One student',
      origin: 1503, wage: 44800, ppp: 0.4172, remit: 0.08, years: 40, family: 4, famRatio: 0.34,
      cost: 30010, recycle: 0.89, flow: 1, chance: 0.743, credit: 1, share: 1 }
  ]
};
