# Paid Media SOPs

The complete operating system we use at **Growth Marketing Machines** to manage paid media accounts. Principles, diagnosis, creative, measurement and platform playbooks, all in one place.

**Updated December 2026 for 2027.** Most newly added platform claims link to a source. Some older benchmark ranges are our own working estimates, so check them against your account.

Built around one idea: there are **five atomic metrics** (Spend, CPM, CTR, CVR, AOV) that govern all paid media performance. Diagnose the five, and you can solve any problem in any ad account on any platform.

Written by **Brenden DelaRua**, who runs **Growth Marketing Machines** (a paid media consultancy) and **[Stella](https://www.stellaheystella.com)** (a marketing measurement platform that operationalizes the framework in this repo).

---

## What Changed in This Update

- **Creative has five variables, not two:** persona, angle, circumstance, format and journey stage ([14](./sops/14-creative-strategy-briefing-copywriting.md))
- **Grade each ad on the window that fits its job** ([08](./sops/08-attribution-windows.md))
- **Manage from the business, not the dashboard** ([12](./sops/12-weekly-optimization-cadence.md))
- **Meta:** GenRecs, ARM and GEM explained, ASC removed, ABO vs CBO, incremental attribution ([Meta](./platforms/meta/best-practices.md))
- **Campaign structure sized to your event volume,** including what to do when you will never leave the learning phase ([Meta](./platforms/meta/best-practices.md))
- **Rolling reach and a fatigue test:** is the ad tired, or the audience? ([02](./sops/02-metric-definitions.md), [05](./sops/05-creative-metrics.md))
- **Try to prove yourself wrong:** a five-step check before any big move ([01](./sops/01-philosophy.md))
- **How to price a sale** from contribution margin ([10](./sops/10-contribution-margin.md))
- **Google:** an opt-out checklist, one-product PMax with many angles, new channel priorities ([Google](./platforms/google/best-practices.md))
- **TikTok and AppLovin:** activation order, GMV Max caveats, AppLovin open to everyone
- **New SOPs:** persuasion (15), de-slop (16), AI-assisted audits (17), channel expansion and creators (18), lead generation (19), validating causal measurement (20), daily store data (21), ad format library (22), naming convention (23), running a sale hour by hour (24)
- **New tools:** the creative map, a skill that builds the matrix behind it, two skills that write ad briefs, one that audits an account against 420 days of store data, and two that check work before it ships
- **Corrections:** several worked examples had math errors, and some platform claims were outdated or had no source. Those are fixed

---

## Using This With an AI Assistant

You can point Claude, ChatGPT or another assistant at this repo. [`AGENTS.md`](./AGENTS.md) tells it how to behave.

**Before you act on an AI audit, read [17: AI-Assisted Audits](./sops/17-ai-assisted-audits.md).** Assistants tend to trust platform ROAS and agree with whoever is asking. That is how good YouTube campaigns get shut off and brand search gets more budget than it earned.

---

## See What Your Ads Are Missing

![The creative map, drawn for a made-up lamp brand](./tools/creative-map.jpg)

**The creative map** draws your ad account as a galaxy. Each patch is a circumstance, the thing that makes someone buy now. You can switch it to persona, angle or format. The center is the sale: late-stage ads sit close to it, early-stage ads on the outside. Every dot is an ad you could make. **You do not need an ad account to use it.** Add your live ads if you want to see the gaps: they turn a color for their journey stage, sized by spend, and everything else stays gray. If your map is mostly one color, or one patch is all gray, you can see what is missing.

1. **Download** [`tools/creative-map.html`](./tools/creative-map.html) (open it on GitHub, then use the download button) and open the file in any browser
2. **List your options:** personas, angles, circumstances and formats
3. **Load your ads, if you want to see the gaps:** a CSV export with ad names and spend. Names need to follow [the naming convention](./sops/23-naming-convention.md), or you can tag them by hand in the Ads tab

It runs on your computer. Nothing is uploaded.

**Or let an assistant build it, then brief the gaps.** If you use [Claude Code](https://code.claude.com/docs/en/skills), download this repo, open it there, and type:

| Command | What you get |
|---|---|
| `/build-matrix` | Your own matrix, built from your reviews, surveys and brand image. You get a spreadsheet and a map of every combination. Adding your live ads is optional, and messy names are fine |
| `/static-ad` | A one-page brief for an image ad |
| `/video-ad` | A short video brief and script, with the boring lines cut |

Start with `/build-matrix`. The two ad skills then pick a gap from your map, add a random [format](./sops/22-format-library.md), and write an ad from your real proof. Treat them as a way to get more variety, not the only way to make ads. The picker needs [Node](https://nodejs.org). Without it, the assistant picks by hand.

---

## Audit an Account Against the Business

In the same setup, type `/account-audit`. It asks what you use (Shopify, WooCommerce, HubSpot, which ad channels), tells you exactly what to export, and matches every day of ad spend to every day of sales for the last 420 days.

You get:

- **What changed lately,** and whether it is bigger than this business's normal ups and downs
- **The rhythm:** weekdays, weeks of the month, and each month, with weak patterns marked as weak
- **The big days,** and which products caused them
- **What happened when spend changed**
- **Five findings at most,** each with the case against it

It is not a media mix model and it cannot prove what your ads caused. It is good at showing you which questions to ask. Your exports stay in a folder that git ignores, but your AI assistant does read them, so leave out customer names and emails.

---

## Check It Before It Ships

| Command | What it does |
|---|---|
| `/de-slop` | Finds what sounds or looks AI-made, cuts it, and asks for the real details that are missing |
| `/final-pass` | Tries to prove your plan wrong before you spend money on it |

---

## What's Inside

This repo has two main halves, plus the [tools](./tools) above. Read the SOPs first to learn the framework, then use the platform playbooks as a reference when you're working in a specific channel.

### [`/sops`](./sops): The Framework

How to think about paid media, regardless of platform. Read [`01-philosophy.md`](./sops/01-philosophy.md) first.

| # | Document | Purpose |
|---|---|---|
| 01 | [Philosophy](./sops/01-philosophy.md) | The mental model. Five metrics, contribution margin, three pillars of measurement. **Start here.** |
| 02 | [Metric Definitions](./sops/02-metric-definitions.md) | Precise definitions for the five core metrics and everything derived from them. |
| 03 | [Time Windows](./sops/03-time-windows.md) | When to use 30-day vs 7-day vs day-over-day analysis. |
| 04 | [Diagnostic Engine](./sops/04-diagnostic-engine.md) | Decision trees for identifying what broke when performance changes. |
| 05 | [Creative Metrics](./sops/05-creative-metrics.md) | Hook rate, hold rate, view-through CVR: the layer beneath CTR. |
| 06 | [Metric Interactions](./sops/06-metric-interactions.md) | What it means when metrics move in opposite directions. |
| 07 | [Action Playbook](./sops/07-action-playbook.md) | What to do, in what order, on what timeline, for every diagnosis. |
| 08 | [Attribution Windows](./sops/08-attribution-windows.md) | 7dc, 1dv, engage-through. How settings change the numbers, and how to grade by journey stage. |
| 09 | [Incrementality Bridge](./sops/09-incrementality-bridge.md) | Connecting platform metrics to true business impact. |
| 10 | [Contribution Margin](./sops/10-contribution-margin.md) | Why ROAS is a vanity metric and profit is the job. **Read twice.** |
| 11 | [Creative Volume](./sops/11-creative-volume.md) | How much creative you need and why. |
| 12 | [Weekly Optimization Cadence](./sops/12-weekly-optimization-cadence.md) | The week-over-week rhythm of running an account. |
| 13 | [Three Pillars of Measurement](./sops/13-three-pillars-of-measurement.md) | MTA + Surveys + Causal. The full picture. |
| 14 | [Creative Strategy & Briefing](./sops/14-creative-strategy-briefing-copywriting.md) | The five variables. How we brief and write creative. |
| 15 | [Persuasion & Copywriting](./sops/15-persuasion-and-copywriting.md) | What the direct-response classics teach, applied to ads. |
| 16 | [De-Slop](./sops/16-de-slop.md) | Copy, design and creative that does not look AI-made. |
| 17 | [AI-Assisted Audits](./sops/17-ai-assisted-audits.md) | Using AI on an ad account without being led into a bad decision. |
| 18 | [Channel Expansion & Creators](./sops/18-channel-expansion-and-creators.md) | Where the next dollar goes, and how to build a creator pipeline. |
| 19 | [Lead Generation](./sops/19-lead-generation.md) | Qualified leads, CRM signals and predicted value for businesses that sell off the website. |
| 20 | [Validating Causal Measurement](./sops/20-validating-causal-measurement.md) | How far to trust a holdout or MMM before you move money. |
| 21 | [Daily Store Data](./sops/21-daily-store-data.md) | The daily store table behind our recommendations: margin, new vs. returning, SKU and cohorts. |
| 22 | [Ad Format Library](./sops/22-format-library.md) | 41 ways to make an ad look different, each with a sketch. |
| 23 | [Naming Convention](./sops/23-naming-convention.md) | One ad name that works on Meta, Google, TikTok, Pinterest and the rest. |
| 24 | [Running a Sale](./sops/24-running-a-sale.md) | How to manage budgets hour by hour on Black Friday and other big sale days. |

### [`/platforms`](./platforms): Platform-Specific Playbooks

How each platform's algorithm actually works and how we run it.

| Platform | Docs |
|---|---|
| [Meta](./platforms/meta) | [Algorithm Overview](./platforms/meta/algorithm-overview.md) · [Best Practices](./platforms/meta/best-practices.md) |
| [Google](./platforms/google) | [Algorithm Overview](./platforms/google/algorithm-overview.md) · [Best Practices](./platforms/google/best-practices.md) · [Advanced Operations](./platforms/google/advanced-operations.md) |
| [TikTok](./platforms/tiktok) | [Algorithm Overview](./platforms/tiktok/01-algorithm-overview.md) · [Paid Ad Best Practices](./platforms/tiktok/02-paid-ad-best-practices.md) · [TikTok Shop](./platforms/tiktok/03-tiktok-shop.md) |
| [YouTube](./platforms/youtube) | [YouTube Advertising](./platforms/youtube/youtube-advertising.md) |
| [AppLovin (Axon)](./platforms/axon) | [AppLovin Advertising](./platforms/axon/axon-advertising.md) |
| [Native / DSP](./platforms/native) | [Native Advertising and DSP Strategy](./platforms/native/native-advertising-and-dsp-strategy.md) |

---

## Who This Is For

- Operators running paid media for ecommerce or DTC brands
- Marketers who want to think in terms of profit instead of ROAS
- Teams that want a shared language and a shared playbook for managing accounts

## Use Freely

Released under the [MIT License](./LICENSE): copy it, adapt it, share it. If it helps you, mention where you got it.

---

## Who Made This

**Brenden DelaRua** runs **Growth Marketing Machines**, a paid media consultancy working with DTC brands at $2M+ scale. He also owns **[Stella](https://www.stellaheystella.com)**, a marketing measurement platform with multi-touch attribution, post-purchase surveys, holdout tests and media mix modeling. These SOPs recommend Stella in places, and say so when they do. The framework works with any tool.

If this is useful and you want to go deeper:

- **Want someone to run paid media for your brand?** [Book a strategy call →](https://app.hellobonsai.com/s/growth-marketing-machines/b508eed5-25f0-463d-a1b7-8cf93ac54964) *(it's a paid call, which keeps the spam out and means we both come prepared)*
- **Want a measurement platform that operationalizes this framework?** [Try Stella →](https://www.stellaheystella.com)
- **Have a question or a comment on the framework?** Open a [Discussion](https://github.com/growth-marketing-machines/paid-media-sops/discussions)

If these helped you, [⭐ star the repo](https://github.com/growth-marketing-machines/paid-media-sops). That's how more operators find them.
