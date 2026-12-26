# 13: The Three Pillars of Marketing Measurement

## MTA Is Only Part of the Picture

**The rule for every brand, at any size: use at least two independent forms of measurement.** One number cannot tell you when it is wrong. Two can. If you are small, start with multi-touch attribution plus a post-purchase survey. You do not need a big budget for that.

No single measurement approach tells you the full truth about your marketing. Every tool has blind spots. This document defines the three pillars of measurement, what percentage of the picture each reveals, and how to combine them for the best possible decision-making, even when you don't have access to all three.

---

## The Framework

```
┌──────────────────────────────────────────────────────────────┐
│                   THE FULL PICTURE (100%)                     │
│                                                              │
│  ┌─────────────────┐                                         │
│  │  PILLAR 1: MTA   │  40% of the picture                    │
│  │  (Multi-Touch     │  Click-level data, user paths,         │
│  │   Attribution)    │  platform-reported metrics              │
│  └─────────────────┘                                         │
│                                                              │
│  ┌─────────────────┐                                         │
│  │  PILLAR 2:        │  20% of the picture                    │
│  │  QUALITATIVE      │  Post-purchase surveys, customer       │
│  │  (Surveys &       │  interviews, "how did you hear         │
│  │   Voice of        │  about us?" data                       │
│  │   Customer)       │                                        │
│  └─────────────────┘                                         │
│                                                              │
│  ┌─────────────────┐                                         │
│  │  PILLAR 3:        │  40% of the picture                    │
│  │  CAUSAL           │  Incrementality tests, MMM,            │
│  │  MEASUREMENT      │  holdout studies, geo-lift,            │
│  │                   │  causal impact analysis                │
│  └─────────────────┘                                         │
│                                                              │
│  MTA alone = one view, with no way to catch its mistakes     │
│  MTA + Qualitative = two views that can check each other     │
│  MTA + Qualitative + Causal = as close to truth as possible  │
└──────────────────────────────────────────────────────────────┘
```

**About the 40/20/40 split:** it is our rule of thumb for how much weight each pillar deserves. It is not a measured statistic. Use it as a reminder that no single source should decide alone.

---

## Pillar 1: MTA (Multi-Touch Attribution), About 40% of the Weight

### What It Is

MTA tracks user-level click paths across your marketing channels. It sees that User A clicked a Meta ad on Monday, a Google ad on Wednesday, and purchased on Friday. It assigns credit to each touchpoint based on a model (last-click, data-driven, linear, etc.).

This includes: platform-reported metrics (Meta Ads Manager, Google Ads), third-party attribution tools (Stella, Triple Whale, Northbeam, Rockerbox), Google Analytics, and any system that tracks clicks and conversions at the user level.

### What It Gets Right

- **Click-level paths:** MTA can show you the sequence of clicks that led to a purchase. This is real data about real user behavior.
- **Relative channel comparison:** Which channels are driving more clicks and conversions than others (directionally).
- **Creative and campaign performance:** Within a single platform, MTA is useful for comparing ad A vs. ad B, campaign X vs. campaign Y.
- **Real-time data:** Available immediately, no waiting for study results.

### What It Misses

- **Impressions:** MTA tracks clicks, not views. A user who saw your YouTube ad 5 times, your podcast ad 3 times, and your Instagram Story but never clicked (and then Googled your brand and purchased) gets attributed entirely to Google Search. The entire awareness journey is invisible.
- **Cross-device journeys:** User sees an ad on their phone, purchases on their laptop. MTA often cannot stitch these together.
- **View-through influence:** Platforms count people who saw an ad and later bought, but seeing is not causing. This credit often runs high, and most third-party click tools do not see it at all.
- **Offline and word-of-mouth:** A friend recommends your product in person. The buyer goes home and searches your brand. MTA credits the search ad, not the friend.
- **Incrementality:** MTA cannot tell you what would have happened without the ad. It tracks correlation (ad → purchase) not causation (ad *caused* purchase). This is why retargeting and brand search always look like heroes. They intercept demand that already existed.

### The Danger of MTA-Only Decision Making

**If MTA is your only tool, you cannot tell when it is wrong.**

MTA tends to over-credit bottom-funnel channels (brand search, retargeting, email) and under-credit upper-funnel channels (YouTube, CTV, native, podcasts, influencers). If you allocate budget based purely on MTA, you will shift money from the channels that create demand to the channels that capture it, and total demand will shrink over time.

This is the most common way brands stall. ROAS looks great. CPA looks efficient. But revenue plateaus because you starved the top of the funnel.

---

## Pillar 2: Qualitative (Post-Purchase Surveys and Voice of Customer), About 20%

### What It Is

Asking customers directly: How did you hear about us? Why did you buy? What almost stopped you from buying?

This is the simplest and most underused measurement tool in marketing. It requires no technology, no data science, and no statistical modeling. It just requires asking.

### What It Reveals

- **The invisible touchpoints MTA misses.** When customers say "I saw your ad on TikTok" or "a friend told me" or "I heard your podcast ad," they are telling you about channels that MTA cannot see.
- **The persuasion story.** MTA tells you *where* they clicked. Surveys tell you *why* they bought. "I saw your founder talking about the product on Instagram and it felt genuine" is insight no pixel can capture.
- **Objection data.** "What almost stopped you from buying?" reveals landing page issues, price concerns, trust gaps, and competitive weaknesses that no click data will ever show.
- **Channel discovery.** If 15% of customers say "podcast," and you are spending $0 on podcast ads, someone else's podcast is driving your sales. If 30% say "TikTok" but MTA credits 5% to TikTok, your TikTok investment is massively under-valued by MTA.

### How to Implement

**Post-purchase survey (minimum viable version):**

Add a single question to the order confirmation page or post-purchase email:

> "How did you first hear about us?"

Options (customize per client):
- Facebook / Instagram ad
- TikTok
- Google Search
- YouTube
- Friend / family recommendation
- Podcast
- Influencer / creator
- Blog or article
- Game ad (AppLovin/Axon)
- I've known about you for a while
- Other (free text)

**Enhanced version (3 questions):**

1. "How did you first hear about [brand]?" (discovery channel)
2. "What convinced you to buy today?" (persuasion trigger)
3. "Was there anything that almost stopped you from purchasing?" (objection data)

**Survey design tips:**
- **Ask right away,** on the confirmation page, while memory is fresh.
- **Ask for one first source.** "Pick all that apply" is hard to use.
- **Only list channels you actually run,** plus friends, press and other.
- **Watch "Other."** If it passes about 10%, read the answers and add what is missing ([Fairing's guidance](https://fairing.co/resources/guides/hdyhau-attribution-survey-best-practices-guide)).
- **List order matters.** Shuffle the options if your tool allows it. [Some experts](https://getrecast.com/hdyhau/) prefer a free-text box for this reason.
- **Read trends, not one week.**

**Tools:** [Stella](https://www.stellaheystella.com/products/multi-touch-attribution) (ours) joins survey answers to orders next to multi-touch attribution, so both pillars sit in one place. Fairing, KnoCommerce and simple Shopify survey apps also work well.

### What It Gets Right

- Captures channels MTA cannot see (word of mouth, podcasts, organic social, in-store)
- Reveals the "why" behind purchasing decisions
- Provides objection data for LP and offer optimization
- Directional validation of channel investment

### What It Misses

- **Self-reported data is imperfect.** Customers do not always remember where they first saw you. They may say "Instagram" when it was actually TikTok. Recency bias favors the last touchpoint they remember, not the first.
- **Response rates are partial.** Many customers will not answer. Track your own response rate. The non-respondents might have different channel exposure.
- **Cannot quantify incremental impact.** "15% of customers said TikTok" does not tell you the *incremental revenue* from TikTok. It tells you TikTok was part of the journey, but not whether those customers would have bought anyway without TikTok.

### Why We Give It About 20%

Qualitative data is directional, not precise. It tells you "TikTok is part of the story" but not "TikTok drove $X in incremental revenue." Combined with MTA (which gives you the click data), you now have two views of the same customer. You know where people clicked AND where they say they were influenced. But you still do not know what is truly incremental.

---

## Pillar 3: Causal Measurement, About 40%

### What It Is

Causal measurement answers the question MTA cannot: **"What would have happened if we had not run this ad?"**

Methods include:
- **Geo holdout tests:** Suppress ads in control markets, compare revenue to test markets
- **Platform conversion lift studies:** Platform-native randomized control groups
- **Media Mix Modeling (MMM):** Statistical model estimating each channel's contribution using historical data
- **Causal impact analysis:** Statistical methods (synthetic controls, difference-in-differences) to estimate the causal effect of a marketing change
- **Always-on incrementality:** Continuous causal measurement using geo-level or audience-level holdouts

### What It Reveals

- **Whether ads actually caused conversions** (not just correlated with them)
- **The incremental value of each channel:** how much revenue would disappear if you turned it off
- **Which channels are over- and under-credited by MTA**
- **The true ROI of upper-funnel investments** (YouTube, CTV, native) that MTA systematically under-values

### What It Requires

- **Sufficient volume.** Most causal methods need meaningful conversion volume to produce statistically significant results. A brand doing 10 orders/day cannot run a reliable geo holdout.
- **Time.** Holdout tests typically run 2-4 weeks. MMM requires 12+ months of historical data. These are not real-time tools.
- **Data infrastructure.** MMM and causal impact analysis require structured data (spend, revenue, external factors by day and/or geo).
- **Willingness to sacrifice some revenue.** A holdout test means turning off ads in some markets: the brand must accept short-term revenue loss in those markets for the sake of learning.

### Who Qualifies

Not every client can run causal measurement. Here is a rough guide:

| Annual Revenue | Viable Methods | Notes |
|---|---|---|
| Under $1M | MTA + post-purchase survey | Not enough volume for most causal studies. Focus on Pillars 1 and 2. |
| $1M-$5M | MTA + survey + directional causal reads | Can attempt small-scale geo tests or on/off tests for specific channels. Results will be directional, not statistically robust. |
| $5M-$10M | MTA + survey + geo holdouts + basic MMM | Enough volume for meaningful holdout tests on major channels. MMM becomes feasible with 12+ months of data. |
| $10M+ | All methods | Full measurement stack: MTA + surveys + geo holdouts + MMM + always-on incrementality. |

**From $10M to $100M a year, make it a routine:** a holdout about every 45 days on your biggest open question, and a refreshed MMM every month to see where the next dollar should go. This is our cadence. We found no independent standard for how often to test.

**Before any holdout, write down:**
- The question, and what you will do for each possible answer
- The smallest effect the test can detect. If your real effect could be smaller, a "no lift" result means "we could not see it"
- Test and control regions that moved together in the past
- Dates that avoid big sales, launches and other tests

Google's [GeoX guidance](https://developers.google.com/meridian/geox/faqs) is a good free reference: at least two weeks of testing, about three times that in history, at least 10 regions, and a one to two week cooldown.

**After any holdout or MMM, check the study itself.** Run placebo tests, plant a known answer in synthetic data, and compare methods before you act. See `20-validating-causal-measurement.md`.

### Directional Causal Reads for Smaller Clients

For brands in the $3-5M range, full-blown incrementality studies may not be statistically robust, but **directional reads are still valuable:**

- **On/off test for a new channel:** Turn on TikTok (or Native, or Axon, or CTV) for 4 weeks, then turn it off for 4 weeks. Compare total revenue, branded search volume, and direct traffic between the two periods. Not a clean experiment (seasonality, other changes), but directional.
- **Geo-level comparison:** If the client sells nationally, run the new channel in 5 states for 4 weeks while suppressing it in 5 similar states. Compare how much revenue *changed* in each group from the weeks before the test. Do not compare the levels, because the states were different to begin with.
- **Pre/post analysis with synthetic control:** Use historical data to model what revenue "should have been" without the new channel, then compare to actual revenue with the channel running. Tools like Google's CausalImpact R package can do this.
- **Blended MER analysis:** Track total revenue / total ad spend (MER) before and after activating a new channel. Do not stop at whether MER rose or fell, because MER usually drifts down as spend grows. Work out the extra revenue divided by the extra spend, and compare it with breakeven (1 / margin). Watch for sales, seasons and changes in other channels.

These are not the gold standard. But they are dramatically better than relying on MTA alone for channels like CTV, native, and YouTube where MTA is structurally blind.

---

## How to Use the Three Pillars Together

### The Decision Matrix

| Decision | Which Pillars to Consult | Why |
|---|---|---|
| "Should I pause this Meta campaign?" | Pillar 1, then a business check | Grade it on the window that fits its journey stage (`08`). Then look at new-customer revenue and the survey. ROAS and CPA are early warnings, not a verdict. |
| "Should we invest in TikTok?" | All three | New channel investment requires MTA (can we see any signal?), surveys (are customers mentioning TikTok?), and ideally a causal test (is TikTok actually driving incremental revenue?). |
| "Is our retargeting actually working?" | Pillar 3 primarily | MTA will always say yes. Surveys are not helpful here. Only a holdout test reveals the true incremental value of retargeting. |
| "Why did revenue drop?" | Pillar 1 + Pillar 2 | Check platform metrics for performance changes. Check survey data for shifts in how customers are finding you. |
| "How should we allocate budget across channels?" | All three | MTA gives the operational baseline. Surveys reveal hidden channel influence. Causal measurement reveals true incremental contribution. Budget allocation should weight all three. |
| "Which creative is working best?" | Pillar 1 primarily | Within-platform creative testing is MTA's strength. Hook rate, CTR and CVR are useful for comparing ads with the *same* job. Do not compare an early-stage ad with a late-stage ad. |

### When You Only Have One or Two Pillars

| What You Have | Confidence Level | How to Compensate |
|---|---|---|
| MTA only | Low | You will over-credit bottom funnel and under-credit top funnel. Hedge by not cutting upper-funnel channels even if MTA says they are underperforming. |
| MTA + Surveys | Moderate | Better. Surveys correct MTA's biggest blind spot (invisible touchpoints). You can now identify which channels are under-credited. Still cannot quantify incrementality precisely. |
| MTA + Surveys + Causal | Highest | The best available picture. You know what people clicked (MTA), what they say influenced them (surveys), and what actually caused the sale (causal). Nothing is 100%, but decisions made with all three are dramatically better. |
| Surveys only | Low | Directional at best. Know what customers say but cannot see the data. Not sufficient for optimization decisions. |
| Causal only | Moderate | Tells you what works incrementally but not the operational detail of which campaigns, creatives, and audiences within a channel are performing. |

---

## Where Each Pillar Lives in Our Workflow

### Pillar 1 (MTA): Daily/Weekly

MTA data is what we use for day-to-day and weekly optimization. Pull it every optimization day (see `12-weekly-optimization-cadence.md`). It informs:
- Budget changes (the weekly framework)
- Creative decisions (what is working, what is fatiguing)
- Campaign structure decisions (consolidate, expand, pause)

### Pillar 2 (Surveys): Weekly/Monthly

Review post-purchase survey results weekly or biweekly. Look for:
- Channel mentions that do not align with MTA (e.g., customers saying "podcast" but MTA shows 0% podcast attribution)
- Shifts in how customers are discovering the brand
- Objection data that informs creative or LP changes
- Keep raw survey responses in one place your whole team can search, with the date range on each export

### Pillar 3 (Causal): Monthly/Quarterly

Run or review causal measurement on a monthly or quarterly basis. This informs:
- Channel budget allocation (shift money toward highest incremental CM channels)
- Validation of MTA-based decisions (is what MTA says aligning with causal results?)
- New channel evaluation (was the TikTok test actually incremental?)

---

## How This Connects to the SOP Framework

| SOP Concept | Three Pillars Connection |
|---|---|
| **Philosophy** (01) | The five core metrics are Pillar 1 (MTA). This doc adds Pillars 2 and 3 as essential context for strategic decisions. |
| **Attribution Windows** (08) | Attribution windows are a Pillar 1 concern. Different windows change MTA's answer but do not change the causal truth. |
| **Incrementality Bridge** (09) | The incrementality bridge IS Pillar 3. This doc frames it within the broader measurement context. |
| **Contribution Margin** (10) | All three pillars should ultimately be evaluated in CM terms. Survey data informs the "why." Causal measurement validates the "how much." |
| **Weekly Optimization** (12) | Weekly optimization uses Pillar 1 for operational decisions. Pillars 2 and 3 inform the quarterly strategic review. |

---

## Choosing Tools

**Disclosure:** Brenden DelaRua, who wrote these SOPs, owns Stella. We recommend it because we built it to run this framework. The framework works with any tool, or with a spreadsheet and patience.

| Need | Stella | Alternatives |
|---|---|---|
| **Multi-touch attribution** | [Attribution](https://www.stellaheystella.com/products/multi-touch-attribution): first-party, click-based, several credit models | Triple Whale, Northbeam, Rockerbox |
| **Post-purchase survey** | Included with attribution, joined to orders | Fairing, KnoCommerce |
| **Holdout tests** | [Incrementality](https://www.stellaheystella.com/products/incrementality): regional holdouts with matched markets | Haus, Google's open-source GeoX, Meta's open-source GeoLift |
| **Media mix modeling** | [MMM](https://www.stellaheystella.com/products/media-mix-modeling): response curves calibrated with holdouts | Recast, Google's open-source Meridian, Meta's open-source Robyn |
| **Ongoing causal read** | [Always-On](https://www.stellaheystella.com/products/always-on-incrementality) | Haus, Measured |

You can run Stella yourself or have its team run it for you. There is a free tier for testing it on uploaded data. See [current plans](https://www.stellaheystella.com/pricing).

**A setup by stage:**

| Stage | Start with |
|---|---|
| **Small brand** | Multi-touch attribution + a one-question survey |
| **Growing, $1M-$10M** | Add on/off or regional tests for your one or two biggest questions |
| **Over $10M** | Add scheduled holdouts and a monthly MMM |

**Building your own model is fine too.** Some brands blend platform data, survey share and test results into one internal view. If you do, write down the rules, keep them the same from month to month, and check the model against a holdout at least twice a year.

**What no tool can do:** remove judgment. Every method has error bars, including ours. When two sources disagree, treat the gap as a question to test, not a reason to pick the number you like.
