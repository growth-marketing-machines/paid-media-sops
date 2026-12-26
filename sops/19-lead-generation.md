# 19: Lead Generation

## How to Run This System When the Sale Happens Off the Website

Most of this library uses ecommerce examples. The same system works for lead generation: home services, B2B, agencies, clinics, software with a sales team, schools, real estate.

One thing changes. In ecommerce the platform sees the sale. In lead generation it sees a form fill, and the money shows up days or months later in a CRM the platform cannot see. **Most of the work is closing that gap.**

---

## The Core Idea: Not All Leads Are Equal

Ask Meta for leads and it finds people who fill out forms. Some of them have no budget, no authority or no idea why they filled it out.

| | Campaign A | Campaign B |
|---|---|---|
| Spend | $5,000 | $5,000 |
| Leads | 100 | 50 |
| **Cost per lead** | **$50** | **$100** |
| Qualified | 10 (10%) | 20 (40%) |
| Cost per qualified lead | $500 | $250 |
| Customers (30% of qualified) | 3 | 6 |
| **Cost per customer** | **$1,667** | **$833** |

Ads Manager says A is twice as good. The bank account says B is. If you only track leads, you will scale A.

**Cost per lead is an early indicator. It is never the goal.**

---

## The Chain, With More Links

```
Spend → Impressions → Clicks → Leads → Qualified → Customers → Revenue
        CPM           CTR      CVR     Qual rate   Close rate   Deal value
```

CPM and CTR work exactly as they do in `02-metric-definitions.md`. CVR splits into three, and AOV becomes deal value or lifetime value.

| What moved | Where to look first |
|---|---|
| CVR (click to lead) fell | Form length, page speed, offer |
| Qualification rate fell | The ad's promise, the form questions, the event you optimize for |
| Close rate fell | Speed of follow-up, the sales team, price, no-shows |
| Deal value fell | Service mix, customer size, discounting |

**Half of this chain sits outside the ad account.** A lead called back in five minutes and one called back in two days are not the same lead. Check follow-up speed before you blame the ads.

---

## Unit Economics Still Apply

It is easy to skip this in lead generation because the profit is further away. That is the reason to do it. Work backwards from a customer:

```
Value of a lead = Close rate (lead to customer) × Gross profit per customer
```

**Example:** a customer is worth $3,000 in gross profit, and 5% of leads become customers.

- Value of a lead: 5% × $3,000 = **$150**
- At a 3:1 target, the most you should pay per lead: $150 / 3 = **$50**
- Cost per customer at that price: $50 / 5% = **$1,000**

Use gross profit, not revenue. Calculate it per service if they differ a lot. A drain repair and a full repipe should not share a target.

---

## Choose the Event: Go as Deep as Your Volume Allows

The best event is the one closest to money that still happens often enough, and soon enough, for the platform to learn from.

```
Lead → Qualified lead → Booked call → Customer → Customer value
More volume, weaker signal ────────────► Less volume, stronger signal
```

| Your situation | Optimize for | Also do |
|---|---|---|
| **Fewer than about 200 leads a month** | Lead (form or call) | Add qualifying questions. Send customer outcomes back anyway. Compare ads on cost per qualified lead by hand |
| **200+ leads a month, CRM kept up to date** | Qualified lead | Upload stages every day |
| **Enough volume, and leads differ a lot in worth** | Lead or conversion *value* | Send a value with every lead |
| **100+ conversions a week and a tested model** | Predicted lifetime value | Run it as a test against your current setup |

**Do not optimize for engagement, traffic or landing page views** to make the numbers look better. See "Which Event to Optimize For" in `/platforms/meta/best-practices.md`.

**Small and local businesses:** a plumber may never leave the learning phase, and that is fine. Use one ad per ad set, test two to four very different ads, and move budget to the ones that produce booked jobs. The steps are in the same Meta page. For urgent services, start with Google Search, because people search when the pipe bursts.

---

## Send the Truth Back to the Platforms

When a lead becomes qualified, or becomes a customer, tell the platform that sent it. This is the highest-value setup work in lead generation.

| Platform | What to use | What to know |
|---|---|---|
| **Meta** | [Conversions API for CRM](https://developers.facebook.com/docs/marketing-api/conversions-api/conversion-leads-integration) with the "qualified leads" goal | Meta looks for 200+ leads a month, daily uploads, and a stage reached within 28 days by 1-40% of leads |
| **Meta (value)** | ["Maximize value of conversions"](https://www.facebook.com/business/help/782657799338685) for lead ads | Needs 5+ different values and 100+ conversions in 14 days |
| **Google** | [Enhanced conversions for leads](https://support.google.com/google-ads/answer/15713840?hl=en), then value-based bidding | Google suggests [15+ conversions a month](https://support.google.com/google-ads/answer/14792795?hl=en) in the account and daily uploads. Do not send zero values. Since June 15, 2026, uploads run through the Data Manager API |
| **LinkedIn** | [Conversions API](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api) or CRM sync | Qualified lead can be an optimization target, and events can carry a value |
| **Pinterest** | [Conversions API](https://help.pinterest.com/en/business/article/the-pinterest-api-for-conversions) | Accepts lead, custom and offline events. We found no documented "qualified lead" goal |

**Meta's own pages disagree** on whether the qualified leads goal works with website forms or only instant forms. Check what your account offers.

### Setup Checklist

- [ ] Every lead is stored with its click ID or Meta lead ID, plus email and phone
- [ ] The CRM has clear stages, and "qualified" has a **written definition** sales agrees with
- [ ] Sales updates stages within a day or two. The platform learns from whatever they enter
- [ ] Rejected leads have a reason (budget, location, wrong service, no answer)
- [ ] Uploads run daily and automatically
- [ ] Test leads, duplicates and existing customers are removed
- [ ] Someone checks each month that platform counts match the CRM

---

## Predicted Value: Tell the Platform What a Lead Is Worth

A customer may take months to pay off. The platform wants an answer in days. A predicted value model fills that gap: score each lead when it arrives, and send the score back as its value.

### Step 1: Start With a Table, Not a Model

Pull 6-12 months of closed leads. Group them by something you know on day one, then calculate what each group was really worth.

| Company size (example) | Close rate | Gross profit per customer | **Value to send** |
|---|---|---|---|
| 200+ employees | 12% | $15,000 | **$1,800** |
| 50-199 | 10% | $8,000 | **$800** |
| 10-49 | 6% | $4,000 | **$240** |
| 2-9 | 4% | $2,500 | **$100** |
| Solo | 2% | $1,500 | **$30** |

That table is already a predicted value model. For many companies it is enough.

### Step 2: Enrich What the Form Does Not Ask

For B2B, tools such as Clay or Apollo can add company size, industry and job title from a work email. This lets you keep the form short and still score the lead. For local services, use the service requested, the postcode served and the urgency.

### Step 3: Check That It Predicts

Build the table on older leads. Then score a newer group you left out, and see what happened. The top-scored group should close at a clearly higher value than the bottom one. If it does not, do not send it. A wrong value teaches the platform to find the wrong people faster.

### Step 4: Send It

For Meta's [predicted lifetime value option](https://www.facebook.com/business/help/2519794055122336), the requirements are strict:

- 100+ conversion events a week attributed to Meta, for each of the last 4 weeks
- At least 5 different values, all above zero, with the highest at least 3x the lowest
- The predicted value sent within 7 days of the conversion
- About 2 weeks for the model to train before you launch

It is built around website sales, subscription and trial events, and custom events. If you run lead ads, look at "maximize value of conversions" first.

### Step 5: Test It

Expect a **higher cost per lead**. You are asking for better leads, not more of them. Run it beside your current setup for at least 3 weeks, plus your usual sales cycle, and compare **gross profit per ad dollar**.

**How good is the evidence?** Promising, and mostly from people who sell it. One vendor reports that 15 advertisers in Meta's early test saw a [median 9% higher return](https://www.paddle.com/blog/meta-pltv-optimization) on predicted value. We found no independent study. Test it on your own account.

### Privacy: Read This Before You Send Anything

- **Send the score, not the reasons.** The platform needs "$240." It does not need job title, income or notes from the call
- **Do not score on sensitive information.** Meta [bans sharing health and financial information](https://www.facebook.com/business/help/361948878201809), including credit, income and debt, and that covers event names and anything built from it. Clinics, lenders, insurers and debt services need legal advice first
- **Housing, jobs and credit have extra rules.** Never score on age, gender, race, religion, or a stand-in such as postcode, in those categories
- **Tell people.** Your privacy policy should cover enrichment and sharing with ad platforms, and you need consent where the law requires it

---

## Creative and Forms That Filter

**Let the ad do some of the qualifying.** Name the price range, the area you serve, or who it is *not* for. CTR may fall. Cost per customer often improves.

**Use the same five variables** from `14-creative-strategy-briefing-copywriting.md`. Circumstance matters most here:

| Business | Persona | Circumstance |
|---|---|---|
| Plumber | Homeowner with an older house | The water heater just failed |
| Accountant | Owner of a 10-person company | First letter from the tax office |
| B2B software | Operations manager | A new boss wants a report by Friday |

**Form friction is a dial.** Short forms bring more leads and weaker ones. If quality is poor, add one or two questions that matter to sales, such as budget range, timing or location. If quality is high and volume is low, remove some.

---

## Measuring It

**Grade leads by the date they came in, not the date they closed.** This month's customers came from earlier months' ads. If your sales cycle is 45 days, last week's leads cannot be judged on revenue yet.

| When | Judge on |
|---|---|
| First week | Cost per lead, qualification rate so far |
| 2-4 weeks | Cost per qualified lead, booked-call rate |
| After one full sales cycle | Cost per customer, gross profit per ad dollar |

**Use at least two forms of measurement here too** (`13-three-pillars-of-measurement.md`):

1. **CRM outcomes by ad and campaign.** This is your attribution
2. **"How did you first hear about us?"** Ask on the form *and* on the sales call. The two answers often differ
3. **A holdout by area,** once spend is large enough. Service businesses with several locations suit this well

**The branded search trap applies.** Someone sees your video ad, Googles your name and fills out the form. Google gets the credit. See `17-ai-assisted-audits.md`.

### Weekly Scorecard

| Channel | Spend | Leads | Cost per lead | Qualified | Cost per qualified lead | Customers | Cost per customer | Gross profit |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

---

## Common Mistakes

| Mistake | Fix |
|---|---|
| Scaling the campaign with the cheapest leads | Rank by cost per qualified lead or per customer |
| Optimizing for leads forever | Move to qualified leads or value when you reach the volume |
| "Qualified" means something different to every rep | Write the definition down |
| Sending every lead with the same value | Send at least five different values, based on real close rates |
| Judging this month's ads on this month's sales | Group by the date the lead came in |
| Blaming ads for slow follow-up | Track time to first contact next to close rate |
| Sending raw CRM fields to ad platforms | Send an ID and a score |

---

## How This Connects to the SOP Framework

| SOP | Connection |
|---|---|
| **Diagnostic Engine** (04) | Find which link in the longer chain moved before you change anything |
| **Contribution Margin** (10) | Gross profit per customer sets the most you can pay for a lead |
| **Creative Volume** (11) | The same budget math. Use cost per lead, or per qualified lead, as the CPA |
| **AI-Assisted Audits** (17) | An AI connected to Ads Manager sees leads, not customers. Give it CRM data or it will praise the wrong campaign |
| **Channel Expansion** (18) | Compare channels on gross profit from the next dollar, not on cost per lead |
