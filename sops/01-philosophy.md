# 01: Paid Media Management Philosophy

## The Operating System for Performance Marketing

This document outlines the foundational thinking behind how we manage paid media accounts. Everything in this SOP library builds on the principles laid out here. Read this first.

---

## Core Principle: The Revenue Chain

Every dollar of ad spend flows through a single causal chain before it becomes revenue. Understanding this chain is the key to diagnosing any performance problem in any ad account on any platform.

```
Spend → Impressions → Clicks → Conversions → Revenue
```

Each link in this chain is governed by a single metric:

| Chain Link | Governing Metric | What It Tells You |
|---|---|---|
| Spend → Impressions | **CPM** (Cost Per Mille) | How much are we paying for attention? |
| Impressions → Clicks | **CTR** (Click-Through Rate) | Are we earning engagement from that attention? |
| Clicks → Conversions | **CVR** (Conversion Rate) | Are we converting that engagement into action? |
| Conversions → Revenue | **AOV** (Average Order Value) | How much value does each conversion generate? |

**Spend** is the input. It is the only lever we directly control. The other four metrics are *outcomes* that we influence through strategy, creative, targeting, and landing page optimization.

### The Four Metrics That Make Your Results

Once the budget is set, four numbers decide what you get back. Each has its own levers:

| Metric | What improves it |
|---|---|
| **CPM** | Better signal (clean conversion data sent back to the platform), broader audiences, better ad quality |
| **CTR** | Better ads, or a better offer |
| **CVR** | A better offer, or a better landing page |
| **AOV** | Cross-sells, upsells and bundles. For subscriptions, also look at lifetime value |

**Small gains multiply.** Spend $10,000 at a $20 CPM, 1% CTR, 2% CVR and $100 AOV:

| | Now | Each one 10% better |
|---|---|---|
| Impressions | 500,000 | 550,000 |
| Clicks | 5,000 | 6,050 |
| Orders | 100 | 133 |
| **Revenue** | **$10,000** | **about $14,640** |

Four 10% improvements add up to 46% more revenue on the same spend. The offer shows up twice in the first table, so when both CTR and CVR are weak, fix the offer first.

**Lead generation uses the same chain** with more steps after the click. See `19-lead-generation.md`.

---

## Why These Five Metrics Matter

Every derived metric in paid media is just arithmetic on these five inputs:

| Derived Metric | Formula | Built From |
|---|---|---|
| CPC (Cost Per Click) | CPM / (CTR × 1,000) | CPM, CTR |
| CPA (Cost Per Acquisition) | CPC / CVR | CPM, CTR, CVR |
| ROAS (Return on Ad Spend) | AOV / CPA, which is the same as (CVR × AOV) / CPC | CPM, CTR, CVR, AOV |
| MER (Marketing Efficiency Ratio) | Total Revenue / Total Spend | All five (blended) |

When a CPA rises or ROAS drops, the answer is *always* hiding inside one or more of the five core metrics. We do not troubleshoot CPA directly. We decompose it and find which link in the chain broke.

This is what separates a media buyer from a button-pusher. Anyone can see that CPA went up. The job is to know *why*, and that means knowing which of the five metrics moved.

---

## Platform Agnosticism

This framework applies to every paid media platform:

- **Meta (Facebook/Instagram):** Spend → Impressions (CPM) → Clicks (CTR) → Conversions (CVR) → Revenue (AOV)
- **Google (Search, Shopping, PMax):** Same chain. Search has keyword-level CPCs, but those CPCs are still a function of CPM and CTR.
- **TikTok:** Same chain. Creative metrics layer underneath CTR (hook rate, hold rate).
- **YouTube:** Same chain. View-based metrics map to the Impressions → Clicks link.
- **Reddit, Pinterest, Programmatic, Native:** Same chain. Always.

The platform changes what tactical levers you pull. The diagnostic framework does not change.

---

## The Fault Isolation Mindset

When performance changes (up or down) the first question is always:

> "Which link in the chain moved?"

This is fault isolation. It is borrowed from engineering, and it is the most important habit a media buyer can develop. Do not start changing things until you have identified the fault.

**The diagnostic flow:**

1. Performance changed (CPA up, ROAS down, spend not delivering, etc.)
2. Pull the five core metrics for the relevant time period
3. Identify which metric(s) moved
4. Determine the cause of the movement
5. Execute the appropriate response

This flow is covered in detail in `04-diagnostic-engine.md`. The key principle here is: **diagnose before you act.**

---

## Try to Prove Yourself Wrong

Before you launch a strategy, ask one question:

> **"What would need to be true for this to be wrong?"**

Then go and look for it. Most people do the opposite. They have an idea, find three numbers that support it, and launch. You can find three numbers that support almost anything.

**The best strategies are the ones you tried hard to break and could not.**

### The Five Steps

In Claude Code, [`/final-pass`](../.claude/skills/final-pass/SKILL.md) walks you through these.

1. **Write the claim so it can fail.** "YouTube helps the brand" cannot fail. "Adding $10K a month to YouTube will bring in new-customer revenue at 2x or better within 8 weeks" can
2. **List what would make it wrong.** Aim for at least three ways. Include the boring ones: bad tracking, a sale, seasonality, stock
3. **Check what you can today.** Look in your own data for the evidence that would sink the idea, not the evidence that supports it
4. **Ask someone else to break it.** You are the worst person to find the hole in your own plan. Ask a colleague, or tell an AI to argue against it (`17-ai-assisted-audits.md`)
5. **Decide now what would change your mind.** Write down the number, the date and what you will do. After launch, everyone finds a reason to wait another week

### Worked Example

**The idea:** "Our brand search campaign has a 12x ROAS. Double the budget."

| What would make this wrong? | How to check | What we found |
|---|---|---|
| Those people would have bought anyway | Pause it in some regions and compare total orders | Total orders barely moved |
| There are no more searches to buy | Look at impression share | Already 94% |
| Other ads are creating the searches | Compare brand searches with Meta and YouTube spend | They rise and fall together |

*Illustrative numbers.* The dashboard said double it. Three checks said no.

### Two Warnings

**"I can't think of anything" is not a pass.** It counts only if you honestly looked and someone else did too. If *no* result could ever prove the idea wrong, that is a problem with the idea.

**Match the effort to the risk.** A new headline needs no debate. Launch it and see. Save the full five steps for moves that are expensive, slow or hard to undo: a new channel, a big budget shift, a sitewide sale, a new account structure.

**Surviving is not proof.** It means the idea has earned a test. Start small, and let the result decide.

---

## The Role of the Media Buyer

A media buyer's job is not to "run ads." It is not even to "optimize ROAS." It is to **generate incremental contribution margin** for the client's business. This requires:

1. **Allocate spend** to the highest-value opportunities, where "value" means incremental profit, not attributed revenue
2. **Diagnose** performance shifts by decomposing derived metrics into the five core inputs
3. **Execute** the correct response based on the diagnosis
4. **Measure** whether the response worked, ideally through causal measurement, not just platform-reported attribution
5. **Own the full funnel:** ads, creative, landing pages, checkout, and upsells all affect whether ad spend generates profit

The platform is a tool. The algorithm is a tool. The media buyer's value is in the *decisions*: knowing what to change, when to change it, and when to leave it alone. And those decisions should always be in service of contribution margin, not vanity metrics.

For a deep dive on why ROAS is insufficient and how to think in contribution margin terms, see `10-contribution-margin.md`.

---

## A Note on Platform-Reported Metrics vs. Reality

Platform metrics (CPA, ROAS, etc.) are reported through an attribution model chosen in the ad account settings. These numbers are useful for relative comparison and directional optimization, but they are not ground truth.

A campaign with a reported 5x ROAS might be capturing demand that would have converted anyway (non-incremental). A campaign with a reported 1.5x ROAS might be driving entirely new customers the business would never have reached (highly incremental).

This SOP library treats platform metrics as the operational layer: the dials you turn day-to-day. But we always keep one eye on the incrementality layer, whether the spend is actually driving business outcomes that would not have happened without it.

More on this in `08-attribution-windows.md` and `09-incrementality-bridge.md`.

---

## The Three Pillars of Measurement

Platform-reported attribution (MTA) is only part of the picture. If it is your only source, you cannot tell when it is wrong. The full framework has three pillars. The percentages are our rule of thumb for how much weight each deserves:

1. **MTA (40%):** Click-level attribution data from platforms and third-party tools. Good for operational optimization within a platform. Blind to impressions, view-through influence, and causation.
2. **Qualitative / Post-Purchase Surveys (20%):** Let the customers tell you where they came from and why they converted. Reveals channels MTA cannot see (word of mouth, podcasts, organic social) and objections no pixel captures.
3. **Causal Measurement (40%):** Incrementality tests, MMM, and holdout studies that answer "what would have happened without this ad?" The only way to know if spend is truly driving outcomes.

Not every brand will have all three. **Every brand should have at least two.** For a small brand, that means multi-touch attribution and a post-purchase survey. See `13-three-pillars-of-measurement.md` for the complete framework.

---

## The Weekly Optimization Discipline

We optimize accounts on a 7-day cadence, not daily. This aligns with the 7-day attribution window, the 7-day learning phase, and the need to remove emotion from decision-making. Budget changes follow a strict framework tied to performance vs. target, with a maximum 20% increase so each week's results stay readable. See `12-weekly-optimization-cadence.md` for the full protocol.

---

## Summary

- There are five atomic metrics: **Spend, CPM, CTR, CVR, AOV**
- Every other metric is derived from these five
- The revenue chain (Spend → Impressions → Clicks → Conversions → Revenue) is the universal diagnostic framework
- Diagnose before you act: identify which link in the chain broke before making changes
- Try to prove yourself wrong before you launch. Ask what would need to be true for the plan to fail, then go and look
- This framework is platform-agnostic. It works everywhere, always
- Platform metrics (MTA) are only part of the picture. Combine them with surveys and causal measurement
- Manage from the business, not the dashboard: contribution margin, MER, new-customer revenue and gross-profit LTV:CAC
- Optimize weekly, not daily: respect the learning phase and remove emotion from decisions
- The job is incremental contribution margin, not ROAS
