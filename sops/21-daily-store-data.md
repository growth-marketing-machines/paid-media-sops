# 21: Daily Store Data

## The Spreadsheet Behind Every Good Recommendation

Ad platforms tell you what they think they sold. The store tells you what was sold, to whom, and whether it made money.

This SOP covers the store data we pull for ecommerce brands, how to line it up with ad spend, and what each view is for. The examples use Shopify. The same idea works on any store.

**Look at daily data. Make decisions weekly.** Daily rows show you *when* something changed. They are far too noisy to act on one at a time. See `12-weekly-optimization-cadence.md`.

---

## The Core Table: One Row Per Day

| Line | What it is | Where it comes from |
|---|---|---|
| **Gross sales** | Price x quantity, before anything is taken off | Shopify |
| **Discounts** | Discounts taken off the order. A crossed-out "compare at" price does not count | Shopify |
| **Returns** | Refunds, cancellations and edits. Shopify now calls these "sales reversals" | Shopify |
| **Net sales** | Gross sales - discounts - returns | Shopify |
| **Cost of goods sold** | What the products cost you | Shopify, if cost per item is filled in |
| **Shipping charged** | What the customer paid for shipping | Shopify |
| **Shipping and fulfillment cost** | Postage, pick and pack, packaging | Your carrier or warehouse invoices |
| **Payment fees** | Card and platform fees | Payment processor |
| **Taxes** | Sales tax you collect and hand over | Shopify. Keep it visible, and never count it as revenue |
| **Ad spend by channel** | One column each for Meta, Google and the rest | Ad platforms |
| **Orders, sessions, conversion rate** | Sitewide, not from an ad platform | Shopify |

```
Contribution margin = Net sales + shipping charged
                      - COGS - shipping and fulfillment - payment fees
                      - ad spend
```

**Use net sales, not "total sales."** Shopify's [total sales](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report) includes taxes and shipping charges. Build MER on it and you will look better than you are.

---

## Split It Three Ways

The total hides most of what you need. Split the same table by customer, by product and by cohort.

### 1. New vs. Returning Customers

One day at an example store:

| | New | Returning | Total |
|---|---|---|---|
| Gross sales | $7,000 | $5,000 | $12,000 |
| Discounts | -$900 | -$300 | -$1,200 |
| Returns | -$300 | -$300 | -$600 |
| **Net sales** | **$5,800** | **$4,400** | **$10,200** |
| COGS | -$1,900 | -$1,500 | -$3,400 |
| Shipping charged | $300 | $150 | $450 |
| Shipping and fulfillment | -$900 | -$500 | -$1,400 |
| Payment fees | -$180 | -$135 | -$315 |
| **Margin before ads** | **$3,120** | **$2,415** | **$5,535** |
| Ad spend | | | -$2,600 |
| **Contribution margin** | | | **$2,935** |

The day made $2,935. But if the ads are there to win new customers, compare the $2,600 with the $3,120 those customers brought in. **Winning new customers made $520.** The other $2,415 came from people you already had.

- MER: $10,200 / $2,600 = **3.9x**
- aMER: $5,800 / $2,600 = **2.2x**

If returning-customer sales are growing and new-customer sales are flat, the business is living off past work. Total revenue will not warn you.

### 2. By Product (SKU)

| SKU | Units | Net sales | Return rate | Margin before ads, per unit | Total margin before ads | Share bought by new customers |
|---|---|---|---|---|---|---|
| Hero kit | 400 | **$32,000** | 18% | $22 | $8,800 | 60% |
| Starter | 900 | $27,000 | 4% | $11 | **$9,900** | 80% |
| Refill | 700 | $17,500 | 2% | $14 | $9,800 | 10% |

The hero kit has the most sales and makes the *least* money. Its returns are more than four times the starter's. Before you scale it, find out why people send it back.

**What this view decides:**
- **What to advertise.** Lead with products that bring in new customers at a healthy margin
- **What to fix.** A high return rate is often a promise the ad or page made and the product did not keep
- **What to bundle.** Look at which products sell together
- **What to stop pushing.** Low stock, thin margin or rising returns
- **Feed and PMax choices.** See `/platforms/google/best-practices.md`

### 3. By Cohort

A cohort is everyone who first bought in the same month. Follow each one and add up what they are worth over time.

| First order | CAC | Margin per customer, first order | After 30 days | After 60 days | After 90 days |
|---|---|---|---|---|---|
| June | $40 | $28 | $34 | $39 | **$43** |
| July | $41 | $27 | $33 | $38 | **$42** |
| November (sale) | $30 | $15 | $17 | $19 | Too early |

*Margin is after product, shipping and fees, and before ads. It adds up over time.*

June and July customers paid back their CAC between day 60 and day 90. November looked like a win because CAC was lower. Those customers are worth half as much and are not on pace to pay back.

**Rules for reading cohorts:**
- **Compare at the same age.** Day 60 against day 60. A new cohort always looks worse than an old one
- **Use margin, not revenue.** Shopify's [cohort report](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/customers-reports) shows sales, orders and retention, so apply your own margin
- **Split by first product.** Customers who start with one product are often worth far more than those who start with another. That should change what you advertise
- **Keep sale customers separate.** See "Pricing a Sale" in `10-contribution-margin.md`

---

## Sitewide Conversion Rate by Day

Chart it as a 7-day average with the daily line behind it, and mark every change: new page, new offer, price change, sale, big budget move.

**A falling conversion rate is not always bad news:**

| | Before | After more prospecting |
|---|---|---|
| Sessions | 2,000 | 3,000 |
| Conversion rate | 3.0% | 2.5% |
| **Orders** | **60** | **75** |

Colder traffic lowered the rate and raised orders by 25%. Before you blame the site, split the rate by new and returning visitors, by device, by landing page and by traffic source. If every group fell, look at the site. If only the mix changed, look at the traffic.

**Shopify changed how it counts sessions in September 2026.** Conversion rate can move even when orders do not, and Shopify says data from before and after is [not directly comparable](https://help.shopify.com/en/manual/reports-and-analytics/discrepancies/session-measurement-update). Start a new baseline from September 24, 2026. Use the same bot and browser-activity filters on every pull.

---

## Line It Up With Ad Spend

Put daily spend for each channel next to new-customer net sales and margin. Then look for what moves together.

1. **Use a 7-day average.** Weekends and paydays make daily lines jumpy
2. **Allow for delay.** People may buy days after they see an ad. Compare this week's sales with last week's spend too
3. **Mark the calendar.** Sales, emails, launches, stock-outs and press all move revenue
4. **Ask what happened when spend changed.** A big step up or down teaches you more than a month of steady spend
5. **Treat it as a clue.** Two lines moving together is not proof. When the decision is big, test it (`09-incrementality-bridge.md`)

### Four Things That Break the Comparison

| Problem | What to do |
|---|---|
| **Different dates.** Google's main conversion columns use the day of the [click, not the purchase](https://support.google.com/google-ads/answer/6270625). Meta's data can be reported [either way](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights) | For Google, use the "by conv. time" columns. For Meta, check which date your export uses |
| **Different time zones.** The store and ad accounts may start the day at different hours | Write down each one. If they differ, trust weekly totals over daily ones |
| **Returns land later.** Shopify records a return on the day it is processed, not the day of the order | Do not judge a day by its returns. For a SKU's return rate, match returns to the original orders |
| **Missing costs.** Shopify's [profit reports](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/profit-reports) skip products that had no cost entered when they sold | Compare net sales in the profit report with the sales report. A gap means missing costs |

---

## Getting the Data When You Cannot Connect

You do not need a live connection. Exports are enough.

**Ask for:**

> "Could you send these as CSV exports, by day, for the last 13 months?
> 1. Gross sales, discounts, returns, net sales, taxes, shipping and orders, split by new and returning customers
> 2. The same by product variant SKU, with units sold and units returned
> 3. Cost per item for each SKU
> 4. Average shipping and fulfillment cost per order, from your carrier or warehouse
> 5. Sessions and conversion rate by day
> 6. The customer cohort report
>
> Please leave out customer names, emails and addresses. I only need totals."

- **Thirteen months** lets you compare with the same month last year. The [`/account-audit` skill](../.claude/skills/account-audit/SKILL.md) uses 420 days, which is 52 weeks plus eight, and has [ready-made Shopify queries](../.claude/skills/account-audit/exports.md)
- **Leave out personal details.** You do not need them, and you should not paste them into an AI tool
- **Refresh weekly,** and pull the last 30 days again each time. Late edits and late conversions change recent days
- **Check the total** against the client's own dashboard before you use it
- **Fulfillment cost is usually missing.** We did not find warehouse fees in Shopify's sales or profit reports. An average per order is a fine start

**If you use saved reports:** Shopify is renaming its "returns" fields to "sales reversals," and says the old ones stop working at the end of 2026. Check any custom query or export that relies on them.

---

## Which View Answers Which Question

| Question | View |
|---|---|
| Did we make money this week? | Core table |
| Are the ads bringing in new customers? | New vs. returning |
| Which product should the next ads feature? | SKU, then cohort by first product |
| How much can we afford to pay for a customer? | Cohort |
| Is the site the problem, or the traffic? | Conversion rate by segment |
| Did extra spend move the business? | Spend against new-customer margin |
| When did the problem start? | Daily rows |

---

## The Weekly Routine (20 Minutes)

- [ ] Refresh the data and check it against the store's total
- [ ] Compare the last 7 days with the 7 before, and with the same week last year
- [ ] Read new-customer net sales and margin before you open Ads Manager
- [ ] Scan SKUs for changes in sales, returns and stock
- [ ] Check sitewide conversion rate against your marked changes
- [ ] Write one sentence: what changed, and what you think caused it
- [ ] Ask what would need to be true for that to be wrong (`01-philosophy.md`)

**Once a month:** update the cohort table and your CAC ceiling.

---

## How This Connects to the SOP Framework

| SOP | Connection |
|---|---|
| **Time Windows** (03) | Daily rows are for spotting when something changed, not for making decisions |
| **Contribution Margin** (10) | This is where the inputs come from |
| **Weekly Optimization** (12) | This table feeds the business check that comes before any budget change |
| **AI-Assisted Audits** (17) | Give the AI this file next to the ad data. Without it, the AI only sees what the platforms claim |
| **Validating Causal Measurement** (20) | Clean daily data is what a holdout or MMM is built on |
