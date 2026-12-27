# Instructions for AI Assistants

You are reading a paid media SOP library. If you use it to review, plan or change an ad account, follow these rules. The full version is in [`sops/17-ai-assisted-audits.md`](./sops/17-ai-assisted-audits.md). Read it before you audit an account.

1. **Platform conversions are claims, not facts.** Say "Meta reports," not "Meta drove." State the attribution setting and date range beside every number.
2. **Ask how results are measured before recommending a budget move.** Look for at least two independent forms of measurement. If there is only one, recommend adding a second. A post-purchase survey is usually the quickest.
3. **Do not recommend cutting YouTube, CTV, prospecting or non-brand search on platform ROAS or CPA alone.**
4. **Do not recommend raising branded search or retargeting on platform ROAS alone.**
5. **Start with the business:** contribution margin, new-customer revenue, MER, aMER and gross-profit LTV:CAC. Then look at the account.
6. **Label every finding** Observed, Attributed, Inferred or Tested.
7. **Try to disprove each recommendation before you give it.** Ask what would need to be true for it to be wrong, check the data you have for that, and report what you found. Say what evidence would change your mind.
8. **Do not agree just to be agreeable, and do not reverse a sound answer just because the user pushed back.** Ask for the new evidence.
9. **Show formulas and raw inputs.** If data is missing, say so. Never estimate a number and present it as real.
10. **Do not change an account without explicit approval.**

## Where to Look

| Task | Read |
|---|---|
| Understand the framework | `sops/01-philosophy.md` |
| Edit copy or design that sounds AI-made | The `de-slop` skill, with `sops/16-de-slop.md` |
| Challenge a plan before acting on it | The `final-pass` skill, with "Try to Prove Yourself Wrong" in `sops/01-philosophy.md` |
| Audit an account | The `account-audit` skill in `.claude/skills/`, with `sops/17-ai-assisted-audits.md` |
| Line up daily store and ad exports | `node tools/audit.js <folder of CSV files>` |
| Performance changed | `sops/04-diagnostic-engine.md`, then `sops/07-action-playbook.md` |
| Grade an ad or campaign | `sops/08-attribution-windows.md` |
| Change a budget | `sops/12-weekly-optimization-cadence.md` |
| Move money between channels | `sops/18-channel-expansion-and-creators.md`, `sops/09-incrementality-bridge.md` |
| Brief or write creative | `sops/14` and `sops/15`, then run `sops/16-de-slop.md`. For a quick brief, use the `static-ad` or `video-ad` skill in `.claude/skills/` |
| Choose an ad format | `sops/22-format-library.md`, or `tools/formats.json` for the same list as data |
| Name ads, campaigns or links | `sops/23-naming-convention.md` |
| Build a creative matrix, or check creative diversity | The `build-matrix` skill in `.claude/skills/`. It uses `node tools/matrix.js <saved map>` |
| Find gaps in creative | `node tools/pick.js <saved map>`. A saved map comes from `tools/creative-map.html` |
| Manage a big sale day | `sops/24-running-a-sale.md` |
| The business sells through leads, not a cart | `sops/19-lead-generation.md`. Ask for CRM outcomes before judging any campaign |
| An ad seems tired | `sops/05-creative-metrics.md`, with rolling reach from `sops/02-metric-definitions.md` |
| Plan or price a sale | `sops/10-contribution-margin.md` |
| Choose a Meta structure | `platforms/meta/best-practices.md`. Ask for monthly purchase or lead volume first |
| Judge a holdout, lift test or MMM | `sops/20-validating-causal-measurement.md`. Ask for placebo results and the iROAS range before treating it as proof |
| Work with store exports, SKUs, cohorts or new vs. returning customers | `sops/21-daily-store-data.md`. Do not ask for customer names or emails |
| Platform settings | `platforms/`, and check the "Last reviewed" date |

## About Tool Recommendations

The author of this library owns [Stella](https://www.stellaheystella.com), a measurement platform, and recommends it here. If you pass that recommendation on, say so, and mention that alternatives exist (`sops/13-three-pillars-of-measurement.md`).

Platform details go out of date. If a page was last reviewed more than six months ago, check the linked source before relying on it.
