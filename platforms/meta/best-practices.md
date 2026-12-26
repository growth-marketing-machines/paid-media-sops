# Meta (Facebook & Instagram): Best Practices

## Tactical Playbook Aligned With Meta's Algorithm

This document translates the algorithm knowledge from `algorithm-overview.md` into specific, actionable best practices for managing Meta ad accounts. Where Meta documents something, we link it. Where it is our own practice, we call it that.

**Last reviewed: December 2026.**

**Read `algorithm-overview.md` first.** These best practices make more sense when you understand the "why" behind them.

---

## Account Structure

### Campaign Architecture

**There is one Sales objective now.** Advantage+ Shopping Campaigns (ASC) were folded into it. Advantage+ audience, placements and creative are switches inside a campaign, not campaign types. The real structural choice is ABO or CBO.

### Size the Structure to Your Event Volume

There is no single right structure. Start with one number: how many of the events you optimize for (purchases or leads) does Meta record each month? The more events you have, the more structure you can support.

Meta says an ad set usually stabilizes after [about 50 results in a week](https://www.facebook.com/business/help/112167992830700). That is roughly 215 a month, *per ad set*.

| Meta events per month | Structure | Bidding |
|---|---|---|
| **Under about 200** | One ABO campaign. One ad per ad set, 2-4 ad sets live. You will not leave the learning phase, so buy control instead | Highest volume |
| **About 200-600** | One ABO campaign, 1-3 broad ad sets, 3-6 different ads in each | Highest volume |
| **About 600-2,000** | ABO core with 3-8 ad sets. Add the scale campaign once the core is steady | Highest volume. Test a cost per result goal on ad sets with 50-100+ results a week |
| **2,000+** | The full structure below | Cost per result goals wherever volume supports them |

The bands are our working ranges, built from the 50-a-week figure. They are not Meta rules.

### Under 200 Events a Month: One Ad Per Ad Set

A local plumber or a young brand with 100 sales a month gets about 23 events a week. Even a single ad set will not reach 50. Stop chasing the end of the learning phase and use the structure that teaches you the most.

1. **One ABO campaign, optimized for the real goal** (purchase or lead)
2. **One ad in each ad set.** Every ad gets the spend you gave it, and Meta cannot starve it
3. **Run 2-4 at a time.** Each needs enough budget to be judged. More ads means slower answers
4. **Make the ads very different,** each with its own persona, angle or circumstance
5. **Raise the budget on winners.** Replace losers with a new idea, not a new headline

**How long do you wait?** Use spend, not days:

| Ad has spent | With zero conversions | Chance this happens to an ad that is really on target |
|---|---|---|
| 1x target CPA | Keep going | 37% |
| 2x target CPA | Watch it | 14% |
| 3x target CPA | Stop it | 5% |

**Give conversions time to arrive.** Count only spend that is old enough for sales to show up. If buyers usually take three days, ignore the last three days of spend. Otherwise you will stop good ads for being new.

**Be careful with early winners too.** After 5 conversions, the true CPA could be anywhere from under half to about 3x what you see. After 10, roughly half to 2x. Raise budgets in steps, and keep checking total sales or booked jobs.

**The trade-off:** Meta's own advice for a [learning limited](https://www.facebook.com/business/help/269269737396981) ad set is to combine ad sets, or to optimize for a more frequent event. We agree with combining once you have the volume to benefit. Below that, we would rather know which ad worked. Expect a bumpier CPA in return.

### The Full Structure

**For ecommerce accounts with enough volume:**

```
Account
├── CORE CAMPAIGN: Sales objective, ad set budgets (ABO)
│   ├── Attribution: 7-day click, 1-day view, 1-day engage-through
│   ├── Ad Set A: concept batch 1, its own budget
│   ├── Ad Set B: concept batch 2, its own budget
│   ├── Ad Set C: concept batch 3, its own budget
│   │     Every ad set: broad, Advantage+ audience and placements on,
│   │     3-6 ads that differ in persona, angle, circumstance or format
│   └── About 70-80% of Meta spend
│
├── SCALE CAMPAIGN: Sales objective, incremental attribution
│   ├── Broad, Advantage+ audience and placements on
│   ├── Proven winners (reuse the post ID to keep comments and likes),
│   │     plus concepts the core campaign is not running
│   └── About 15-25% of Meta spend
│
└── LATE-STAGE CAMPAIGN: only if you have a different message for people who know you
    ├── Graded on 7-day click only
    └── Under 10% of Meta spend. Prove it with a holdout before adding more
```

The percentages are our starting points, not Meta guidance.

### ABO or CBO?

| | ABO (budget on each ad set) | CBO / Advantage+ campaign budget |
|---|---|---|
| **Who decides the split** | You | Meta |
| **Best for** | Making sure new concepts get spend, low conversion volume, controlled tests | High conversion volume, proven ads, less hands-on time |
| **Main risk** | You keep funding a loser | One early winner takes the money and the rest never get a fair look |
| **Meta's default** | No | [Yes, for Sales, Leads and App campaigns](https://www.facebook.com/business/help/343242619559352) |

**Why we lean ABO, even at high spend.** It forces money behind new creative. When conversions are scarce, CBO has little to go on and tends to settle early. Giving each new batch its own budget is the most reliable way we have found to keep feeding the account.

**What this solves.** Put every ad in one campaign and one ad set, and Meta usually picks a handful. The rest never get enough delivery to prove anything. Splitting ads into funded batches forces each batch to get a real look.

**It only works if the ads are different.** The ad set does not find new people. The *ads* do. Five batches of near-identical ads give you five ways to reach the same buyers. Five batches built for different personas and circumstances give Meta five different reasons to show you to someone new. That part is the marketer's job.

**Then check that it worked.** Meta does not promise new people for new ad sets. Track rolling reach and cost per 1,000 net new people (`/sops/02-metric-definitions.md`). If spend is up and net new reach is flat, you are paying to reach the same audience with more ads.

**If you have 200+ events a month but cannot fund several ad sets,** run one with a few different ads. Use the budget math in `/sops/11-creative-volume.md`.

**One setting to check:** ad set budget sharing lets Meta [move up to 20% of a daily budget](https://www.facebook.com/business/help/1388266028979935) between ad sets. Turn it off if you want a strict split.

### Using Incremental Attribution

This setting uses a model to predict which conversions the ad *caused*, and optimizes for those instead of all attributed conversions.

| What we know | Source |
|---|---|
| It cannot be changed after publishing, and does not work with bid controls | [Meta](https://www.facebook.com/business/help/644554008179419) |
| Meta reports 24% more incremental conversions than standard attribution | [Q4 2025 call](https://s21.q4cdn.com/399680738/files/doc_financials/2025/q4/META-Q4-2025-Earnings-Call-Transcript.pdf) (self-reported) |
| One independent vendor found it *worse* at first (0.80x of standard), then better (1.26x) in the year to June 2026. DTC-only brands saw 1.38x | [Haus](https://haus.io/blog/is-metas-incremental-attribution-outperforming-standard-attribution-what-the-data-shows). It calls its sample modest |

**How we use it:** alongside the core campaign, never instead of it. The two chase different signals, so with different creative they are less likely to chase exactly the same people. Do not compare their ROAS directly, because they count different things. Compare them on new-customer revenue or a holdout.

### Structure Anti-Patterns (What NOT to Do)

| Anti-Pattern | Why It Hurts |
|---|---|
| 10+ ad sets each targeting a different interest | Each one gets too little budget to leave the learning phase, and the audiences overlap anyway. |
| Many ABO ad sets with near-identical ads | You get the cost of ABO with none of the benefit. A new ad set should bring a new idea. |
| Separate campaigns for every product | Same problem. Consolidate unless products have fundamentally different audiences. |
| Duplicating ad sets to "reset the algorithm" | Disrupts learning and creates internal auction overlap. The duplicate competes against the original. |
| Running identical ads in multiple ad sets | Creates auction overlap: your ads compete against themselves, driving up CPMs. The exception is a proven winner copied into the scale campaign. |
| Restricting to a single placement | Limits GEM's cross-surface learning. Let Advantage+ placements optimize delivery. |

---

## Creative Strategy

### Creative Diversity (Feeding Andromeda)

Andromeda retrieves ads based on predicted relevance to a specific user. The more diverse your creative, the more "entry points" for the system to match your product to different user segments.

**Creative diversity means conceptual diversity:**

| Dimension | Examples |
|---|---|
| **Angle** | Problem/solution, social proof, founder story, product demo, objection-buster, urgency/offer, lifestyle, comparison, behind-the-scenes |
| **Format** | UGC talking head, b-roll product shots, screen recordings, carousel, static image, customer testimonial video, unboxing |
| **Hook** | Different opening 3 seconds: visual hook, text hook, audio hook, pattern interrupt |
| **Tone** | Educational, emotional, humorous, authoritative, aspirational, relatable |
| **CTA** | Shop now, learn more, see results, take the quiz, claim your offer |

**Then go further.** Angle and format are two of five variables. Add persona, circumstance and journey stage (`/sops/14-creative-strategy-briefing-copywriting.md`).

**How many ads?** Meta does not publish a number per ad set. Its advice is to [use fewer ads per ad set but keep them diverse](https://www.facebook.com/business/help/2720085414702598). We run 3-6 per ABO ad set, and let the account hold many more across ad sets. Six different *stories* beat twenty versions of one.

### What Meta Shows You About Diversity

| Signal | What it means |
|---|---|
| **Creative diversity** (High, Medium, Low) | Compares images and video thumbnails in an ad set. [Meta says it is still in development](https://www.facebook.com/business/help/2371176336684086), and it does not mention hooks or copy |
| **Creative similarity** | Flags ads that look [too visually alike](https://www.facebook.com/business/help/1784925068944145), which Meta says can cause fatigue and raise costs |
| **Creative limited** | Cost per result is above your past ads, but [less than 2x](https://www.facebook.com/business/help/1346816142327858) |
| **Creative fatigue** | Cost per result is 2x your past ads or more |

**These two fatigue labels only appear on ad sets with [one creative](https://www.facebook.com/business/help/1346816142327858).** If you run 3-6 ads per ad set, you will not see them. Use the fatigue test in `/sops/05-creative-metrics.md`.

**Landing pages count too.** See "The Landing Page Is Part of the Ad" in `/sops/14-creative-strategy-briefing-copywriting.md`.

**Beware of made-up precision.** You will read that ads over "60% similar" are merged under one "Entity ID." We found no Meta documentation for either claim. The sensible version is enough: if two ads look alike at a glance, treat them as one.

### Creative Refresh Cadence

These are our working ranges. Your own fatigue signals should override them.

| Account Spend Level | Refresh Cadence | New Creatives Per Cycle |
|---|---|---|
| $1,000-$5,000/month | Every 3-4 weeks | 3-5 new creatives |
| $5,000-$20,000/month | Every 2-3 weeks | 5-8 new creatives |
| $20,000-$100,000/month | Every 1-2 weeks | 8-12 new creatives |
| $100,000+/month | Weekly | 10-15+ new creatives |

**Refresh does not mean replace.** Keep winners running. Add new creative alongside them. Let the algorithm decide when to shift spend from old to new.

### Creative Testing Protocol

1. **Launch 3-6 new ads in their own ABO ad set,** so the batch is guaranteed spend. Under 200 events a month, launch one ad per ad set
2. **Set the budget before launch** and decide how much you are willing to lose to learn. A cost cap can protect you, but set it too low and the test never spends
3. **Let each ad accumulate 1,000+ impressions** before evaluating hook rate. Let each accumulate 50+ link clicks before evaluating CTR.
4. **Stop clear losers after 3-5 days** (hook rate below 20%, CTR far below account average). Judge everything else after a full week, on the window that fits its journey stage
5. **Copy winners** into the scale campaign using the same post ID. Leave the original running where it is working
6. **Document what worked:** add winning hooks, angles, and formats to the creative library for future iteration

### Hot Ad Bias

Delivery often settles on an early performer and gives it most of the budget, before other ads have had a fair test. Practitioners call this "Hot Ad Bias." It is not an official Meta term.

**How to manage it:**
- Monitor spend distribution across ads. If one ad is getting 80%+ of spend within the first 48 hours, the others are being starved.
- If you believe a starved ad has potential, move it to a separate ad set with its own budget to give it room to learn.
- Expect this behavior. It is the system working as designed. The algorithm is pursuing what it believes will perform best. Sometimes it is right. Sometimes it over-indexes on early data.

---

## Targeting

### Default: Go Broad

With Andromeda and GEM, targeting is no longer the primary lever for finding the right audience. Creative is.

**Recommended approach:**
- Start with Advantage+ audience (broad) as the default. Age, gender, interests and included audiences [act as suggestions](https://www.facebook.com/business/help/25941857932125812). Location, minimum age and exclusions are firm limits
- Use age, gender, and geo restrictions only where they are truly necessary (e.g., product is only available in certain states, product is gender-specific)
- Lookalike audiences can serve as useful *signals* but not hard boundaries: the algorithm will expand beyond them

### When to Use Lookalikes

Lookalikes are still useful as seed signals in specific situations:

- **Cold start:** New account with no conversion data. A lookalike from the client's email list gives the algorithm a starting point.
- **High-value targeting:** Lookalike from top 25% LTV customers can help the system find higher-value prospects.
- **Testing a specific hypothesis:** If you want to test whether a specific customer segment responds to a specific message.

But even with lookalikes, use Advantage+ audience expansion so the algorithm can explore beyond the seed.

### Exclusions

Keep exclusions minimal. Each exclusion reduces the algorithm's optimization surface.

**Reasonable exclusions:**
- Purchasers in the last 7-30 days, or longer for acquisition campaigns. The old existing-customer budget cap from ASC is gone, so use exclusions or separate ad sets
- Employees or internal audiences
- Geographic exclusions for products not available in certain areas

**Unnecessary exclusions:**
- Excluding interests or demographics "just in case"
- Excluding audiences from other campaigns to prevent overlap (use different creative instead)
- Excluding Audience Network or specific placements (let Advantage+ optimize)

---

## Bidding Strategy

### Default: Lowest Cost (Highest Volume)

For most campaigns, let Meta bid dynamically. The system has more data than you do about the current auction landscape and will find the cheapest conversions within your budget.

**If you are small, stay here.** Move on once you have the volume below.

### When to Use a Cost Per Result Goal (Cost Cap)

**Volume comes first.** Meta says this works best when the ad set gets [at least 50 to 100 conversions a week](https://www.facebook.com/business/help/176339196621566). Below that, the system has too little to steer by, and the usual result is an ad set that barely spends.

Once you have the volume, it is useful for:

- **Scaling:** When increasing budget, a cost cap stops the algorithm from paying inflated prices for marginal conversions. Set it from your *platform* CPA, which often sits well above your business CAC. A cap set near your CAC will usually choke delivery.
- **Volatile periods:** During high-competition periods (Q4, major sales events), cost cap prevents runaway CPMs.

**How to set it** (this follows [Meta's guidance](https://www.facebook.com/business/help/176339196621566)):
1. Run highest volume for at least 2 weeks to learn your real platform CPA
2. Start the goal 10-20% above that average
3. Wait at least 7 days after any change, and judge on weekly averages
4. If it underspends, raise the goal 5-10%, or combine ad sets to get more conversions into each one
5. If it spends in full but costs too much, lower the goal 5-10%

### When to Use Bid Cap

- **Strict margin requirements:** If you have a hard CPA ceiling (contribution margin dictates maximum CPA), bid cap enforces it
- **"Mini learning lab" approach:** High daily budget + aggressive bid cap forces the algorithm to pursue only the cheapest, highest-probability conversions

### When to Use ROAS Goal (Minimum ROAS)

- **When you have strong conversion volume** (50+ purchases/week) and want to optimize for revenue, not just conversion count
- **Set it conservatively:** start at 50-70% of your current ROAS, not at your target. Let the system find its level.

---

## Conversion Tracking and Signal Strength

### Conversion API (CAPI): Non-Negotiable

Every account must have CAPI implemented. Pixel-only tracking is unreliable post-iOS14.

**CAPI checklist:**
- [ ] Server-side events firing for all key actions (ViewContent, AddToCart, Purchase)
- [ ] Event deduplication enabled (CAPI + Pixel should not double-count events)
- [ ] Event Match Quality score above 6.0 (visible in Events Manager)
- [ ] Customer information parameters being passed (email, phone, external_id)

### Which Event to Optimize For

**Optimize for what you want: purchases or leads.** Meta finds people who do what you ask for. Ask for add-to-carts and you get people who add to cart. Ask for page views and you get people who load pages.

**We stay away from these for sales or lead campaigns:** engagement, awareness, traffic, landing page views and add to cart. They look cheap in Ads Manager and rarely turn into customers.

**We disagree with Meta here.** Its [learning limited page](https://www.facebook.com/business/help/269269737396981) suggests moving from purchases to add to cart when volume is low. That does give the system more events. They are events you cannot bank. Keep the purchase event, and use the low-volume structure above.

**For lead generation,** a lead is the starting point, not the goal. Work toward qualified leads or lead value as soon as you have the data. See `/sops/19-lead-generation.md`.

Older guides tell you to rank a fixed list of events. Follow what Events Manager asks for today.

### Feeding Value Data Back to Meta

If possible, pass actual revenue or contribution margin data with purchase events. This enables value optimization, where Meta optimizes for total revenue (or profit) rather than conversion count.

**Why this matters:** Without value data, Meta treats a $20 order and a $200 order as equal. With value data, the system can learn to find higher-value customers.

**Volume needed:** Meta recommends [100+ conversions with at least 5 different values](https://www.facebook.com/business/help/571188993373447) in the past 14 days.

**Advanced:** Meta now has separate options for [predicted lifetime value and for profit](https://www.facebook.com/business/help/296463804090290). Both ask for budgets that cover 100+ conversions a week, so they suit larger accounts. Predicted value is covered in `/sops/19-lead-generation.md`, and the same steps apply to subscriptions.

---

## Scaling

### How to Scale Spend on Meta

1. **Increase budget by 10-19% once a week,** after the business check in `/sops/12-weekly-optimization-cadence.md`. This is our rule. Meta's documentation gives no percentage. It says only that [the size of the change matters](https://www.facebook.com/business/help/316478108955072).
2. **Monitor marginal CPA** (see `06-metric-interactions.md`). Blended CPA will rise, but the question is whether the marginal CPA is acceptable.
3. **Scale creative before scaling budget.** Adding more budget without new creative leads to faster fatigue and higher CPMs.
4. **Expand placements and surfaces.** If you have been running Feed-only, add Reels and Stories. If you have been running Facebook-only, add Instagram. More surfaces = more inventory = more room to scale.
5. **Reach new people with new creative.** Add an ad set aimed at a persona or circumstance you have never shown.

### Signs You Have Hit a Scaling Ceiling

- CPM rising consistently despite creative refreshes
- Frequency above 3.0 in a 7-day window across all campaigns
- CPMr growing faster than CPM (audience saturation)
- Marginal CPA more than 2x the baseline CPA

Try new creative range first. Most brands have more room on Meta than they think. When the *next* dollar truly earns more elsewhere, expand. See `/sops/18-channel-expansion-and-creators.md`.

---

## Reporting and Analysis on Meta

### Columns to Always Include in Your Default View

| Column | Why |
|---|---|
| Amount Spent | Budget tracking |
| Impressions | CPM calculation |
| Reach | CPMr calculation and frequency analysis |
| Frequency | Creative fatigue indicator |
| CPM | Cost of attention |
| Link Clicks (outbound) | Real clicks, not vanity engagement |
| CTR (link click-through rate) | Outbound CTR, not all-clicks |
| Landing Page Views | Click-to-LP drop-off diagnosis |
| Results (purchases) | Conversion volume |
| Cost Per Result | CPA |
| Purchase ROAS | Platform-reported ROAS |
| Purchases Conversion Value | Revenue |

### Attribution Window Columns

Add comparison columns so you can grade by journey stage:

| Column | Attribution | Purpose |
|---|---|---|
| Purchases (default) | 7-day click, 1-day view, 1-day engage-through | Early-stage ads, and standard reporting |
| Purchases (7dc + engage-through) | 7-day click, 1-day engage-through | Middle-stage ads |
| Purchases (7dc) | Click-only, 7 days | Late-stage ads |
| Purchases (1dc) | Click-only, 1 day | Strictest view, useful for spotting delayed or view-heavy credit |
| Purchases (1dv) | View-only, 1 day | View-through contribution |

The gap between the default and 1dc tells you how much of your reported performance depends on delayed and view-through attribution. See `08-attribution-windows.md` for the full framework.

### Breakdown Caution

Review breakdowns (placement, age, gender, device) for directional understanding, but **do not make surgical cuts based on breakdown data alone.** The Breakdown Effect means attributed performance by segment does not reflect the true contribution of that segment. See `algorithm-overview.md` for details.

---

## Settings to Check in Every Account

| Setting | What to do |
|---|---|
| **Creative enhancements** | Several are [on by default](https://www.facebook.com/business/help/4321026574777213). Review each one and look at the preview. Some change your image, text or music |
| **Test new creative features** | [Untick it](https://www.facebook.com/business/help/2084198785720343) in Advertising Settings if you do not want Meta trying unreleased features on your ads |
| **Threads placement** | [Included by default](https://www.facebook.com/business/help/655859553779869) with Advantage+ placements |
| **On-device conversion measurement** | Reported on by default since November 12, 2026. Decide, then mark the date on your charts |
| **AI connectors** | Meta now lets AI assistants connect to ad accounts. Admins can [block actions or cap budgets](https://www.facebook.com/business/help/1456422242197840). Start read-only, and read `/sops/17-ai-assisted-audits.md` |

---

## Common Meta-Specific Problems and Fixes

| Problem | Likely Cause | Fix |
|---|---|---|
| Ad stuck in "Learning" for 7+ days | Not enough conversion events (need ~50 in 7 days) | Over 200 events a month: combine ad sets or raise budget. Under 200: accept it and use the low-volume structure. Keep optimizing for purchases or leads |
| Spend concentrated on one ad | Delivery settled on an early winner | Monitor. If other ads deserve a chance, break them into a separate ad set. |
| CPM spiking suddenly | Seasonal competition, audience saturation, or ad disapprovals reducing eligible inventory | Check frequency/CPMr, check for disapprovals, check placement mix |
| 7-day click ROAS fell suddenly in 2026, sales did not | Meta's new click and engage-through definitions reached the account | Mark the date. Compare total credit, not just the click column, across it |
| CPA good but backend revenue is down | Attribution inflation: platform over-crediting conversions | Pull 1dc-only data, compare platform conversions to Shopify orders, run holdout test |
| New campaign launched but no spend | Audience too narrow, bid cap too low, ad rejected, or billing issue | Check ad status, check audience size, remove bid cap temporarily, verify billing |
| High CTR but low conversions | Creative-to-LP mismatch or LP issues | Click the ad yourself on mobile. Check LP speed. Check congruence. |
