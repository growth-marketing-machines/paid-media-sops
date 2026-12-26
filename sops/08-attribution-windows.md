# 08: Attribution Windows

## Understanding What the Numbers Actually Mean

Every metric in your ad account is filtered through an attribution model. If you do not understand the attribution settings, you do not understand your data. This document explains attribution windows, why they matter, and how to use them for better decision-making.

---

## What Is an Attribution Window?

An attribution window defines the period of time after a user interacts with your ad during which a conversion can be credited to that ad.

**Example:** If your attribution window is "7-day click," and someone clicks your ad on Monday and purchases on Thursday (3 days later), the conversion is attributed to the ad. If they purchase the following Tuesday (8 days later), it is not.

---

## Attribution Window Types

### Click-Through Attribution

A conversion is credited to the ad if the user **clicked** the ad within the specified window and then converted.

| Window | Notation | Meaning |
|---|---|---|
| 1-Day Click | 1dc | User clicked the ad and converted within 24 hours |
| 7-Day Click | 7dc | User clicked the ad and converted within 7 days |
| 28-Day Click | 28dc | User clicked the ad and converted within 28 days (on Meta, a reporting comparison only, not an optimization setting) |

### View-Through Attribution

A conversion is credited to the ad if the user **saw** (but did not click) the ad within the specified window and then converted.

| Window | Notation | Meaning |
|---|---|---|
| 1-Day View | 1dv | User saw the ad (no click) and converted within 24 hours |
| 7-Day View | 7dv | User saw the ad (no click) and converted within 7 days (TikTok still offers it. Meta removed it from its reporting API in January 2026.) |

### Engage-Through Attribution (Meta) and Engaged View (Google)

These sit between a click and a passive view. The person did something, but did not click through to your site.

| Platform | Name | What counts |
|---|---|---|
| **Meta** | 1-day **engage-through** (called "engaged view" until 2026) | A like, share, save or other non-link click, or a video play of 5+ seconds (or 97% of a shorter video), followed by a conversion within 1 day |
| **Google / YouTube** | Engaged view | A longer video watch without a click, followed by a conversion inside the window |

**What changed on Meta in 2026.** Meta [announced the change on March 3, 2026](https://business.meta.com/news/click-attribution/?locale=en_US):
- **Click-through now counts link clicks only** for website and in-store conversions. Likes, shares and saves used to count as clicks.
- Those other clicks moved into **engage-through**.
- The video threshold dropped from 10 seconds to 5.

**Why it matters:** 7-day click results can fall with no change in sales, because some credit moved to another column. The rollout was staged, and Meta says [some accounts may still be on the old definitions](https://www.facebook.com/business/help/460276478298895). Find the date it reached your account and mark it on every trend chart. Do not compare 7-day click across that line.

---

## Common Attribution Configurations

### Meta (Facebook/Instagram)

Typical default: **7-day click, 1-day view, 1-day engage-through.** Check yours at the ad set level.

This means:
- Someone clicks the link in your ad and buys within 7 days → attributed
- Someone saves or shares the ad, or watches 5+ seconds, and buys within 1 day → attributed
- Someone sees the ad, does nothing, and buys within 1 day → attributed
- Someone sees the ad and buys 2 days later without clicking or engaging → NOT attributed

**Two different things share the word "attribution":**
1. **The setting** on the ad set tells Meta which conversions to optimize for.
2. **The comparison columns** in reporting show the same results under other windows. Changing columns changes nothing about delivery.

You can grade on a stricter window than the one you optimize for. That is the basis of the grading table below.

**Incremental attribution** is a separate Meta setting. It uses a model to predict which conversions the ad caused, then optimizes for those. See `/platforms/meta/best-practices.md` for when to use it. It is a model, not a holdout.

### Google Ads

Default varies by campaign type. Google uses model-based attribution (data-driven attribution as default) which distributes credit across multiple touchpoints.

Key windows:
- **Search/Shopping:** 30-day click, 1-day view for YouTube
- **PMax:** 30-day click, multiple model options
- **YouTube and Demand Gen:** also count engaged views, and can count plain views. New Demand Gen campaigns have [view-through conversion optimization on by default](https://support.google.com/google-ads/answer/16399666). Decide whether you want that

### TikTok

Default: **7-Day Click, 1-Day View (7dc/1dv)**

[Available](https://ads.tiktok.com/resources/help/article/about-attribution-windows-at-the-ad-group-level): click at 1, 7, 14 or 28 days, and view off, 1 or 7 days. GMV Max is different again: it credits all paid *and organic* orders for the promoted products, so its ROI is a shop-level ratio and not ad ROAS.

---

## Why Attribution Windows Matter for Decision-Making

### The Same Campaign Looks Different Under Different Windows

Consider a campaign that spent $5,000 last week, with a $100 AOV:

- 400,000 impressions and 5,000 link clicks
- 60 clickers bought within 1 day, and 40 more bought on days 2-7
- 20 people engaged without a link click and bought within 1 day
- 40 people only saw the ad and bought within 1 day

| Attribution Window | Attributed Conversions | CPA | ROAS |
|---|---|---|---|
| 1-day click only | 60 | $83.33 | 1.2x |
| 7-day click only | 100 | $50.00 | 2.0x |
| 7-day click + 1-day engage-through | 120 | $41.67 | 2.4x |
| 7-day click + 1-day engage-through + 1-day view | 160 | $31.25 | 3.2x |

**The campaign did not change. The measurement lens changed.** One buyer calls this a 3.2x winner. Another calls it a 1.2x loser. Same spend, same customers.

---

## The Incrementality Spectrum

Attribution windows exist on a rough spectrum of *how strong the evidence is* that the ad mattered:

```
Stronger evidence ◄──────────────────────────────────► Weaker evidence

1-Day Click    7-Day Click    1-Day Engage-Through    1-Day View    7-Day View
```

This is a rule of thumb, not a law. A 1-day click on a branded search ad can be worth nothing, and a view of a strong YouTube ad can start the whole purchase.

**Why this spectrum exists:**

- **1-Day Click** conversions happened within 24 hours of a deliberate action (clicking the ad). The ad very likely played a causal role. But this window misses legitimate delayed conversions (someone who clicked, researched, and bought 3 days later).

- **7-Day Click** captures delayed conversions from clickers. Many of these are real. People research before buying. But as the window extends, the risk increases that the conversion would have happened without the ad (especially for branded search).

- **1-Day Engage-Through** captures people who reacted to the ad or watched part of it, then converted within a day without clicking the link. Some of these are genuinely influenced. Others were already planning to buy and happened to see the ad in their feed.

- **1-Day View** captures anyone who saw an impression and converted within a day. This is where incrementality gets questionable. The ad may have been a 0.5-second flash in a scroll session that the user did not consciously process.

- **7-Day View** is the loosest window. Anyone who saw an impression in the last 7 days and converted gets attributed. At scale, this will capture a significant number of conversions that would have happened anyway, especially for well-known brands with organic demand.

---

## How to Use Attribution Windows Operationally

### Rule 1: Set a consistent default and do not change it

Pick one attribution window as your default reporting view and stick with it. Changing attribution settings mid-campaign makes period-over-period comparison impossible.

**Recommended default:** the platform default on Meta and TikTok. It gives the system plenty of signal to learn from. Then *grade* on the window that fits the ad's job:

### The Grading Table: Judge Each Ad by the Job You Gave It

| Journey stage | What the ad is for | Grade it on | Ignore |
|---|---|---|---|
| **Early** (problem-aware) | Get noticed by people who do not know you | 7-day click + 1-day engage-through + 1-day view | Nothing, but treat views as weak evidence |
| **Middle** (solution-aware) | Win the comparison | 7-day click + 1-day engage-through | 1-day view |
| **Late** (brand-aware) | Close the sale | 7-day click only | 1-day view and engage-through |

**The logic:** the closer someone is to buying, the more likely they would have bought anyway, so the stricter the proof should be. Someone who already knows you and buys a day after scrolling past an ad proves very little.

**Example.** Two ads, $1,000 each:

| | 7-day click revenue | 1-day engage | 1-day view | Total ROAS | 7-day click ROAS |
|---|---|---|---|---|---|
| Ad A | $900 | $400 | $1,700 | **3.0x** | 0.9x |
| Ad B | $1,900 | $200 | $300 | 2.4x | **1.9x** |

Ads Manager ranks A first. If these are late-stage ads, B is better by a wide margin, because more than half of A's credit comes from people who only saw it. If they are early-stage ads, A may be doing its job, and a lift test is the way to find out.

**The campaign can still optimize on everything.** Let Meta learn from clicks, engagement and views. This table only changes how *you* read the result.

**A late-stage ad that lives on view credit is a warning sign, not a verdict.** It may be showing up just before people buy, without causing the sale. It may also be doing real work you cannot see. That is a good assumption to test with a holdout (`09-incrementality-bridge.md`).

**This is our operating rule, not a platform standard.** You can build your own version. Write it down before launch, and keep the same rule for ads doing the same job.

### Rule 2: Always check multiple windows for context

Even though you report on 7dc/1dv by default, periodically pull results under 1dc only. The gap between 7dc/1dv and 1dc tells you how much of your reported performance depends on delayed attribution and view-throughs.

| Scenario | 7dc/1dv CPA | 1dc CPA | Gap | Interpretation |
|---|---|---|---|---|
| A | $30 | $35 | 17% | Small gap. Most conversions happen within 1 day of a click. Attribution is relatively tight. |
| B | $30 | $60 | 100% | Large gap. Half the reported conversions come from delayed clicks and view-throughs. Incrementality risk is higher. |
| C | $30 | $150 | 400% | Extreme gap. Four in five reported conversions come from delayed clicks, engagement or views. Pull 7-day click alone to see which. If it is mostly views, the campaign may be taking credit for organic demand. |

**When the gap is large (Scenario B or C):**
- Do not assume the campaign is underperforming (the 1dc view may be too narrow)
- Do not assume the campaign is a hero (the 7dc/1dv view may be too generous)
- This is a signal to run an incrementality test to understand the campaign's true contribution

### Rule 3: Compare like-for-like across campaigns

When comparing two campaigns *that do the same job*, use the same attribution window. A prospecting campaign on 1dc will always look worse than a retargeting campaign on 7dc/1dv. That comparison is meaningless.

### Rule 4: Be especially skeptical of view-through heavy campaigns

If more than 40-50% of a campaign's total attributed conversions come from view-through (not click-through), treat the reported CPA/ROAS with caution. These campaigns are the most likely to be claiming credit for organic conversions.

**Common offenders:**
- Brand awareness campaigns with broad targeting
- Video campaigns optimized for views rather than clicks
- Retargeting campaigns with large audience pools
- Display/Audience Network placements

This does not mean these campaigns are valueless. It means their *platform-reported value* is likely overstated. The only way to know the true value is through incrementality measurement.

---

## Attribution and Retargeting: A Special Case

Retargeting campaigns deserve extra scrutiny on attribution:

**The retargeting attribution trap:**
1. A user visits your site organically (saw a friend's recommendation, searched on Google, typed in the URL)
2. They browse but do not buy
3. They are now in your retargeting audience
4. They see a retargeting ad the next day
5. They return to the site and purchase
6. The retargeting ad takes 100% credit for the conversion

**Was the retargeting ad incremental?** Maybe. The user was already aware of the brand and had shown purchase intent. The retargeting ad may have been the nudge that closed the sale, or the user may have come back on their own regardless.

**How to evaluate:**
- Check the time-from-impression-to-conversion distribution. If most retargeting conversions happen within 1-2 hours of the ad view, the ad may be "credit-stealing" from users who were already on a purchase path.
- Run a retargeting holdout test: suppress retargeting ads to 10-20% of eligible users and measure the conversion difference. This is the gold standard for retargeting incrementality.
- Compare retargeting CPA on 1dc vs. 1dv. If the 1dv number is dramatically lower (more conversions attributed via view-through), the campaign is likely over-credited.

---

## Platform-Specific Attribution Nuances

### Meta
- **Modeled conversions:** When iOS14+ privacy changes block conversion tracking, Meta "models" (estimates) conversions it cannot directly observe. These modeled conversions are included in your reporting and can make actual performance appear better than it is.
- **Event setup:** older guides tell you to rank a fixed list of events for Aggregated Event Measurement. Check Events Manager for what your account asks for today instead of following an old checklist.
- **On-device conversion measurement:** [reported](https://ppc.land/meta-pixel-will-count-more-conversions-from-nov-12-unless-advertisers-opt-out/) to be on by default from November 12, 2026, with an opt-out in Events Manager. It can raise reported conversions with no change in sales, so mark that date too.
- **Conversion API (CAPI):** Server-side event tracking that supplements the browser pixel. CAPI data is generally more reliable than pixel-only data, especially on iOS. Ensure CAPI is implemented and deduplicated with pixel events.

### Google
- **Data-Driven Attribution (DDA):** Google's default model distributes credit across multiple touchpoints using machine learning. This makes it harder to evaluate individual campaign performance but theoretically gives a more "fair" credit distribution.
- **Last-click vs. DDA:** You can still view results under last-click attribution in reporting. Compare DDA to last-click to understand how Google is distributing credit. Large gaps between the two suggest the campaign is getting credit from earlier touchpoints, not just the final click.

### TikTok
- **View-through attribution is aggressive on TikTok.** The feed is fast: users see many ads in a session. 1dv on TikTok can capture a lot of "impressions" that were sub-second exposures. Be cautious with view-through heavy TikTok reporting.
- **Self-Attributing Network (SAN):** TikTok is a SAN, meaning it reports its own conversions independently. Third-party attribution tools (Rockerbox, Triple Whale, etc.) may show different numbers than TikTok's own reporting.

---

## Checklist: Attribution Window Review

Use this checklist when onboarding a new client or auditing an existing account:

- [ ] What attribution window is set as the default in the ad account?
- [ ] Is the same window used across all campaigns? (If not, comparisons are unreliable.)
- [ ] What percentage of total attributed conversions are view-through vs. click-through?
- [ ] How large is the gap between 1dc and 7dc/1dv CPA?
- [ ] Is Conversion API (CAPI) implemented and deduplicated with the pixel?
- [ ] Are modeled conversions a significant percentage of total reported conversions?
- [ ] When did Meta's 2026 click and engage-through definitions reach this account? Is it marked on the charts?
- [ ] Is each ad graded on the window that fits its journey stage?
- [ ] Has anyone changed the attribution settings recently? (This invalidates period-over-period comparisons.)
- [ ] Does the client understand that platform-reported ROAS is not the same as true ROAS?
