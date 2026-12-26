# 12: Weekly Optimization Cadence and Budget Management

## The 7-Day Rhythm: Why We Optimize Weekly, Not Daily

This document defines how and when we make changes to ad accounts. The core principle: **we optimize on a 7-day cadence, not daily.** Every budget change, creative swap, and targeting adjustment follows a disciplined weekly rhythm designed to work with the platform's learning phase rather than against it.

---

## Why Weekly, Not Daily

Three platform realities drive this cadence:

**1. Attribution windows are 7 days.** Meta's default attribution is 7-day click. A conversion that happens on day 6 after a click will not appear in your data until day 6. If you make a decision on day 2 based on what you see, you are missing 5 days of conversion data that has not yet materialized. You are making decisions on incomplete information.

**2. The learning phase needs 7 days.** Meta (and TikTok) need approximately 50 conversion events in a 7-day window to exit the learning phase. Significant edits (targeting, creative, a new ad, or a large budget change) can restart it. Making changes every 2-3 days means the algorithm never stabilizes. It is perpetually learning and never optimizing.

**3. Emotions are the enemy of optimization.** When a business owner manages their own account, they check it daily, see a bad day, panic, and make changes. Then the next day looks worse (because the change reset learning), so they change again. This spiral is the single most common way accounts get destroyed. The 7-day cadence removes emotion from the process. You evaluate a full week of data, make a deliberate decision, and then leave it alone for another week.

**Exception cases exist** (see section below), but the default is weekly.

---

## Start With the Business, Not the Ad Account

Before you open Ads Manager, look at the numbers no ad platform can grade for itself. In-platform CPA and ROAS are early indicators. They tell you where to look. They are not a reason, on their own, to scale or kill anything.

| Source-of-truth metric | Formula | What it tells you |
|---|---|---|
| **Total revenue and gross profit** | From your store or accounting system | Did the business grow? |
| **MER** (Marketing Efficiency Ratio) | Total revenue / total ad spend | Overall efficiency, including repeat customers |
| **aMER** (acquisition MER) | New-customer revenue / total ad spend | Are ads bringing in *new* customers? |
| **Contribution margin** | Revenue - COGS - variable costs - ad spend | Did we make money? See `10-contribution-margin.md` |
| **LTGP:CAC** | Lifetime gross profit per customer / cost to acquire a customer | Is a new customer worth what we pay? |
| **Marginal return** | Change in revenue (or margin) / change in spend | What did the *last* dollar do? |

**Use gross profit, not revenue, in the lifetime number.** A 3:1 ratio on revenue can lose money at a 30% margin.

**Where these numbers come from:** a daily export from the store, split by new and returning customers, by SKU and by cohort. See `21-daily-store-data.md`.

### Read Spend Against the Business

Every week, plot each channel's spend next to total new-customer revenue. Ask: when we spent more here, did the business move?

**Expect MER to fall as you scale.** Each added dollar usually works a little less hard than the one before it, so a falling MER is not proof that a channel is failing. A rising MER is not proof that it works, either: cutting spend often raises MER while the business shrinks. The better question is whether the *extra* spend paid for itself.

| | Before | After | Change |
|---|---|---|---|
| Meta spend | $50,000 | $60,000 | +$10,000 |
| Total revenue | $250,000 | $280,000 | +$30,000 |
| MER (Meta is the only channel here) | 5.0x | 4.67x | Down |
| Marginal return | | | $30,000 / $10,000 = **3.0x** |

MER fell and the decision was still right, provided 3.0x beats your breakeven. At a 50% margin, breakeven is 2.0x.

**This is correlation, not proof.** Sales, seasonality, email and stock levels move revenue too. Treat the pattern as a reason to test, then confirm it with a holdout (`09-incrementality-bridge.md`).

### The High-ROAS Trap

A 9x retargeting campaign sits beside a 1.8x prospecting campaign. The dashboard says move the money. Before you do, ask three questions:

1. **How is each one tracked?** Compare click-only results and new-customer share, not the headline ROAS.
2. **Who does each one reach?** People who already visited your site, or people who had never heard of you?
3. **What happens to the business when spend changes?** If retargeting spend doubles and new-customer revenue stays flat, the 9x was credit, not growth.

---

## The Budget Change Framework

Once a week, on the same day, use this framework.

### Step 1: Pass the Business Gate

| Business check (trailing 7 and 28 days) | What it allows |
|---|---|
| Contribution margin and aMER on or above plan | Increases are allowed. Go to Step 2. |
| Mixed or unclear | Hold total budget. You may still move money between ads. |
| Below plan | No increases, whatever in-platform ROAS says. Diagnose first. |

### Step 2: Set the Size of the Change

"Target" here means the CPA or ROAS target **for that campaign's journey stage**, graded on the attribution setting in `08-attribution-windows.md`. A platform CPA target is usually not the same number as your true CAC, because platforms miss some sales and claim others. Set it from the ratio you have actually observed between the two.

| Performance vs. target (7-day) | Action | Why |
|---|---|---|
| **More than 10% better** | Increase 20% | Strong. Take the bigger step while it is working. |
| **On target, up to 10% better** | Increase 10% | Working. Grow it steadily. |
| **Up to 10% worse** | Hold | Normal week-to-week noise. Do not reward it or punish it. |
| **11-20% worse** | Hold and investigate | Soft. Find the cause with the diagnostic engine (04) before you touch the budget. |
| **More than 20% worse** | Reduce 10% and fix the cause | Sustained weakness. Cut gently while you fix the reason. |

**Never cut an upper-funnel campaign (YouTube, CTV, non-brand search, early-stage prospecting) on in-platform CPA alone.** Check surveys, new-customer revenue and any test result first. See `17-ai-assisted-audits.md` for the full checklist.

### When the Whole Business Beats Its Goal

The table above works campaign by campaign. The simplest version works on the total:

> **If the last 7 days beat the business goal, raise total budget 20% this week. If they landed on the goal, raise it 10%.**

It is the same loop we run hourly in a big sale (`24-running-a-sale.md`), slowed down to a week.

**Put the raise behind new ads.** If you add 20% to the same ads, they mostly buy more views from people like the ones they already reach. New, truly different ads give the money somewhere new to go: another persona, another circumstance. The easiest way is a new ABO ad set with its own budget, so the new ads are sure to get spend.

**Example.** Last week the account spent $7,000 and beat its goal by 15%. This week's budget is $8,400. Leave the proven ads at $7,000 and give the extra $1,400 to a new ad set with two or three new ads. That is $200 a day. At a $60 CPA it is room for three ads (`11-creative-volume.md`).

**No new ads ready?** Raise by 10% and make creative the priority. Use the [creative map](../tools/creative-map.html) to find what is missing.

**Some clients want a flat budget every month.** That is their call. Hold the total and move money between ads instead (see "Budget Management" below).

### Why These Specific Thresholds

**Why 10% increases, not 50%:** Small steps let you see what the extra money did before you add more. Six weeks of consistent 10% increases takes the budget to 1.77x. Eight weeks takes it to 2.14x. That is aggressive growth, just done responsibly.

**Why a 20% ceiling:** This is our house rule, not a platform limit. You will often read that a change over 20% "resets the learning phase." Meta's current documentation gives no percentage. It says [the size of the change matters](https://www.facebook.com/business/help/316478108955072), and that a tiny change is unlikely to restart learning while a tenfold one may. We stop at 20% because it keeps weekly results readable, not because 21% trips an alarm.

**Why only 10% decreases:** A sudden 30-50% cut makes the next week's numbers as hard to read as a sudden increase does. A 10% cut is enough to signal a pullback without shocking the system. If performance continues to degrade the following week, cut another 10%. Gradual is always better than sudden.

**Why we hold in the 11-20% worse range instead of cutting:** Because the cause of the underperformance matters more than the symptom. If CPM spiked because of seasonal competition, cutting budget will not fix the CPM. It will just reduce your volume while the underlying issue persists. Diagnose first, then act. Cutting budget is a response to sustained underperformance after the diagnosis has been addressed, not a first reaction.

### Visualization of the Framework

```
                 Performance vs. Target (7-day, after the business gate)

  ◄── Worse ─────────────────── TARGET ─────────────────── Better ──►

  over 20% worse   11-20% worse   0-10% worse │ 0-10% better   over 10% better
        │               │              │      │       │              │
        ▼               ▼              ▼      │       ▼              ▼
    Reduce 10%        Hold           Hold     │  Increase 10%   Increase 20%
    + fix cause    + investigate   (noise)    │   (steady)      (accelerate)
```

---

## The Weekly Optimization Process

### What Day to Optimize

Pick one day per week and stick to it. We recommend **Monday or Tuesday**. This gives you a full 7-day window (Mon-Sun or Tue-Mon) and aligns with the start of most business reporting cycles.

**Do not optimize on different days each week.** The point is consistency. The algorithm needs a stable 7-day rhythm.

### The Weekly Checklist

Every optimization day, for each client:

**Step 1: Check the business first (5 minutes)**
- Pull total revenue, new-customer revenue, total ad spend and contribution margin
- Calculate MER, aMER and the marginal return on any spend change you made
- Decide whether the business gate is open, on hold or closed

**Step 2: Pull 7-day vs. prior 7-day data (5 minutes)**
- Pull all five core metrics: Spend, CPM, CTR, CVR, AOV
- Calculate CPA and ROAS for the current 7-day window
- Compare to the prior 7-day window and to the target

**Step 3: Diagnose any significant changes (10 minutes)**
- If any core metric moved >15%, use the diagnostic engine (04) to identify the cause
- Check frequency, CPMr and cost per 1,000 net new people (`02-metric-definitions.md`)
- Check the search term report (Google) for query drift
- Check creative performance for fatigue (declining CTR, rising frequency)

**Step 4: Determine the budget action (2 minutes)**
- Apply the budget change framework above
- For any large move, ask what would need to be true for it to be wrong, and check (`01-philosophy.md`)
- Document the decision and the reasoning

**Step 5: Make creative decisions (5 minutes)**
- Are any creatives fatiguing? (run the fatigue test in `05-creative-metrics.md`)
- Are there new creatives ready to launch?
- Give new ads their own ad set and their own budget. You can then raise the total and launch new creative in the same week and still see what each one did
- Do not add new ads to a proven ad set in the same week you change its budget. You will not know which one moved the result
- Read each ad by its job. Early-stage ads should be reaching new people, so look for the lowest frequency. Late-stage ads should be closing, so look for the highest conversion rate. Grade each on its own attribution window (`08-attribution-windows.md`)

**Step 6: Execute changes (5 minutes)**
- Make the budget change
- Launch or pause creatives as decided
- Do NOT touch anything else until next week's optimization

**Step 7: Write it down (2 minutes)**
- Log what changed, why, the numbers behind it and what you expect to happen

**Total time per account: about 35 minutes per week**

---

## Exception Cases: When to Break the Weekly Cadence

The 7-day rhythm is the default. These are the situations where faster action is justified:

### Emergency Exceptions (Act Immediately)

| Situation | Action | Why Weekly Rules Don't Apply |
|---|---|---|
| **Site/checkout is broken** | Pause all spend immediately | Every dollar spent is wasted if people cannot buy |
| **Tracking/pixel broke** | Pause conversion campaigns or fix immediately | The algorithm is optimizing on bad data |
| **Ad account suspended or billing failed** | Fix immediately | Ads are not running at all |
| **CPA doubled overnight (DoD)** | Investigate immediately (but do not change budget yet) | Likely a technical issue, not a performance issue. Fix the cause, not the budget. |

### Planned Exceptions (Accelerate on a Schedule)

| Situation | How to Handle |
|---|---|
| **BFCM / Major sale event** | Treat as a separate operating mode. Pre-set budgets and bid adjustments before the event. During BFCM, manage by the hour (`24-running-a-sale.md`). Set seasonality adjustments in Google. Return to weekly cadence after the event. |
| **Product launch / Movie release / Time-sensitive push** | Pre-scale budgets 7-14 days before the launch to build audience data. During the launch window (3-7 days), you may increase budgets more aggressively (20-30%) if performance supports it. The client's timeline overrides the weekly cadence, but communicate the risk. |
| **New campaign launch** | Give it a full 7-14 days before evaluating. Do not touch it. The learning phase needs uninterrupted time. |
| **Client requests an immediate change** | If the client asks for a budget cut or increase outside the weekly cadence, explain the learning phase risk. If they insist, make the change and document that it was client-directed. |

### BFCM: The Exception to Everything

Black Friday / Cyber Monday is a fundamentally different operating environment. For the 5-7 day window around BFCM:

- **Price the sale from contribution margin first,** and reset your CPA targets to match ("Pricing a Sale" in `10-contribution-margin.md`)
- **Manage total budget by the hour** on the biggest days, using store sales over ad spend. The full method is in `24-running-a-sale.md`
- Total budget may end up 50-100%+ above normal. Get there in steps, under a ceiling you set beforehand
- Creative refresh cadence compresses to daily
- Seasonality adjustments should be pre-set in Google (see `platforms/google/advanced-operations.md`)
- The goal shifts from "steady efficiency" to "capture maximum demand while it exists"
- After BFCM, return to weekly cadence immediately. Do not let the BFCM intensity become the new normal.

---

## Budget Management in the Context of Client Constraints

### Scenario 1: Fixed Budget Client

The client gives you a set monthly budget (e.g., $10,000/month) with no flexibility. Your weekly optimization adjusts spend within that ceiling.

**How to handle:**
- Calculate the daily target: $10,000 / 30 = $333/day
- Weekly budget target: $333 × 7 = $2,333/week
- Apply the budget change framework within the weekly target
- If performance is strong and you hit the monthly ceiling early, you cannot scale further: communicate this to the client as a missed opportunity

### Scenario 2: Performance-Based Budget (Preferred)

The client allows budget to grow as long as incremental contribution margin targets are met. No fixed ceiling.

**How to handle:**
- Set targets for contribution margin, aMER and LTGP:CAC first, then derive a platform CPA or ROAS target from them
- Apply the budget change framework weekly
- As long as performance is within target, budget grows 10-20% per week
- Over 8 weeks of consistent 10% increases: budget doubles
- This is the ideal client relationship. You are a growth partner, not a vendor spending a fixed allocation

### Scenario 3: Hybrid

The client has a soft budget range ($8K-$15K/month) with flexibility to exceed it if results justify it.

**How to handle:**
- Start at the lower end of the range
- Scale using the weekly framework
- When approaching the upper end, proactively show the client the data: "We are at $14K this month. Contribution margin is $X and the last $2K of spend returned $Y. Based on the trend, we recommend going to $18K next month. Here is the incremental CM projection."
- Let the data make the case for more budget, not your salesmanship

---

## What This Cadence Produces Over Time

The discipline of weekly optimization compounds. Here is what consistent 10% weekly budget increases look like:

| Week | Weekly Budget (starting at $2,000/week) |
|---|---|
| Week 1 | $2,000 |
| Week 2 | $2,200 (+10%) |
| Week 3 | $2,420 |
| Week 4 | $2,662 |
| Week 8 | $3,897 (~2x starting) |
| Week 12 | $5,706 (~2.85x starting) |
| Week 16 | $8,354 (~4.2x starting) |

In 16 weeks (4 months) of disciplined 10% weekly increases, you have quadrupled the budget in steps small enough to read. That only holds if marginal returns hold too. Most accounts hit a week where the next 10% does not pay. When that happens, stop and add new creative or a new audience before adding budget.

**This is how accounts scale profitably.** Not by doubling budget overnight. By compounding small, disciplined increases that the algorithm can absorb.

---

## How This Connects to the SOP Framework

| SOP Concept | Weekly Cadence Connection |
|---|---|
| **Time Windows** (03) | The 7-day vs. prior 7-day comparison is the primary window for weekly optimization. 30-day is for monthly reviews. DoD is for anomaly detection only. |
| **Diagnostic Engine** (04) | Every weekly optimization starts with a diagnostic check. Budget decisions follow the diagnosis, not the other way around. |
| **Metric Interactions** (06) | When scaling budget, expect the scale tax (CPM ↑, CTR ↓, CVR ↓). The 10% increment minimizes this. Monitor marginal CPA. |
| **Action Playbook** (07) | The playbook actions are executed within the weekly cadence. One change per week. Diagnose → decide → execute → wait 7 days → evaluate. |
| **Creative Volume** (11) | New ads get their own ad set and budget, so you can add spend and new creative in the same week and still read both. |
| **Contribution Margin** (10) | Budget scaling decisions should ultimately be validated against contribution margin, not just platform ROAS. The weekly review is where you check whether scaling is still profitable. |
