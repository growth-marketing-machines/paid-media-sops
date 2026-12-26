# 24: Running a Sale Hour by Hour

## How to Manage Budgets on Black Friday and Other Big Sale Days

Weekly management asks, "Did last week hit the goal?" A big sale asks the same question about the last hour. The method is the same. Only the clock changes.

**A sale is a time to push, not to optimize.** The strategy, the ads and the offer should be done before it starts. On the day, the job is to put a good offer in front of as many new people as the demand supports, and to pull back when demand fades.

Use this for the few days a year when sales move by the hour: Black Friday, Cyber Monday, a launch, a flash sale. Go back to the weekly rhythm (`12-weekly-optimization-cadence.md`) when it ends.

---

## Before the Sale

- [ ] **Price it from margin,** and reset your target to match (`10-contribution-margin.md`)
- [ ] **Write one target.** Blended MER, blended new-customer CAC, or blended cost per lead
- [ ] **Set the most you will spend today,** and the most you are willing to lose
- [ ] **Raise budgets in the days before,** so the first morning is not a cold start
- [ ] **Launch sale ads early enough** to clear review and collect some data
- [ ] **Book a person for every hour.** This is the biggest revenue day of the year. Someone has to be in the account
- [ ] **Put every account and the store in one time zone,** or write down the difference. A one-hour mismatch ruins this method
- [ ] **Pull last year's sales by hour.** It shows when your buyers slow down
- [ ] **Know when emails and texts go out.** They lift the hour whatever the ads do

---

## The Hourly Loop

Early each hour, look at the **last completed hour**.

1. **Sales:** pull revenue, new customers or leads from the store or CRM
2. **Spend:** pull spend from every ad platform, and add it up
3. **Divide,** and compare with the target
4. **Change total budget** using the table
5. **Write it down:** hour, sales, spend, result, change

```
Score = blended MER / target MER
   or = target CAC / blended CAC      (lower CAC is better, so it flips)
   or = target cost per lead / blended cost per lead
```

| Last completed hour | Score | Total budget |
|---|---|---|
| More than 10% better than target | Above 1.10 | **Up 20%** |
| Within 10% of target, either side | 0.90 to 1.10 | **Up 10%** |
| More than 10% worse | 0.80 to just under 0.90 | **Down 10%** |
| More than 20% worse | Below 0.80 | **Down 20%** |

**Example.** Target MER 4.0x. From 10 to 11 a.m. the store took $18,000 and all platforms spent $4,000.

```
$18,000 / $4,000 = 4.5x      4.5 / 4.0 = 1.125      Raise total budget 20%
```

### Why Sales Over Spend, and Not ROAS

Conversions show up late in ad accounts. An order shows up in the store right away, and spend is the most current number the platforms have. So use store sales over platform spend, across every channel at once.

**Spend is not instant either.** Google aims to refresh cost [within about an hour](https://support.google.com/google-ads/answer/2544985?hl=en), and any platform can lag on a busy day. Check a few minutes into the new hour, then look at the hour before it again. If spend was revised, use the new number.

This tells you **how much** to spend in total. It does not tell you which ad caused it. Spread raises across the campaigns that were already proven, and leave the rest alone.

---

## Four Things That Catch People Out

### 1. A 20% Raise Is Bigger Than It Looks

A daily budget is for the whole day. When you change it in the afternoon, the whole change lands on the hours that are left.

| At 2 p.m., $6,000 of $10,000 spent, 10 hours left | Left to spend | Per hour | Change in pace |
|---|---|---|---|
| Leave it at $10,000 | $4,000 | $400 | |
| **Raise 20%** to $12,000 | $6,000 | $600 | **+50%** |
| **Cut 20%** to $8,000 | $2,000 | $200 | **-50%** |

Platforms do not spread money evenly, so this is a rough guide. Late in the day, work out the hourly pace you want and set the budget from that.

Raises also stack up. Eight 20% raises in a row is 1.2 × 1.2 × ... = **4.3 times** the starting budget. That is why you set a ceiling before the day starts.

### 2. One Hour Can Be Noise

| Orders in the hour | Normal swing, up or down |
|---|---|
| 25 | About 20% |
| 100 | About 10% |
| 400 | About 5% |

*(Roughly 1 divided by the square root of the order count. Order sizes add more.)*

With 25 orders, a "20% miss" may mean nothing. **If you get fewer than about 100 orders an hour, use the last three hours added together.** Still check every hour. If you get only a handful of orders an hour, decide two to four times a day.

### 3. The Afternoon Can Eat the Morning

Picture this. Demand is strong from 5 a.m., so you raise, and raise again. By 2 p.m. you are spending more per hour than ever, on top of a budget you had already lifted for the sale. Then from 3 to 6 p.m. orders drop while spend keeps climbing. Three hours can wipe out the profit from the whole morning.

So watch **orders per hour**, not only the ratio:

- **Orders flat or down for two hours in a row:** no more raises, even if you are still on target
- **Orders falling while spend rises:** cut now. Do not wait for the ratio to turn bad
- **Track profit for the day so far** beside the last hour. Know what you have to lose

### 4. Demand Goes to Sleep

You might expect a rush at 11 p.m., an hour before the sale ends. We have not seen one. People are asleep. Check your own hours from last year, but do not budget for a spike you have never had.

If the media buyer logs off at 6 p.m. and leaves the day's budget running, the money keeps going out after buyers have gone.

- **Lower budgets for the night,** and lift them again in the morning
- **Remember midnight.** A daily budget starts over at midnight in the ad account's time zone. A budget you raised to $12,000 at 2 p.m. becomes a full $12,000 for tomorrow, starting at midnight
- **Check at about 1 a.m. and 5 a.m.** on the biggest nights, or schedule it. Meta can [schedule budget increases](https://developers.facebook.com/documentation/ads-commerce/marketing-api/bidding/overview/pacing-and-scheduling) for set hours, so you can keep a low base budget and add to it in the daytime
- **Do not lean on the daily number as a hard cap.** Meta says it may spend [up to 75% over a daily budget](https://www.facebook.com/business/ads/pricing) on a good day. Use an account spending limit as your backstop

---

## A Day on the Clock

| Time | Do this |
|---|---|
| 1 a.m. | Is anyone buying? If not, make sure night budgets are on |
| 5 a.m. | First real read. Lift from night to day budgets if orders are coming in |
| 6 a.m. to noon | Hourly loop. This is where most raises happen |
| Noon to 6 p.m. | Hourly loop. Watch orders per hour. Expect to stop raising |
| 6 to 10 p.m. | Hourly loop, with smaller changes, because few hours are left |
| 10 p.m. | Set night budgets. Reset anything that would start tomorrow too high |

---

## Should I Worry About the Learning Phase?

Not on these days, if you have the volume. People are already shopping, the offer does much of the work, and conversion rates usually rise. Reaching more new people while they are ready to buy is worth more than a tidy learning status.

**Two exceptions.** Do not rebuild campaigns or swap out proven ads mid-sale. And if you only get a few sales a day, big hourly swings give you chaos without the upside.

---

## After the Sale

1. **Put budgets and targets back the same day**
2. **Judge the whole period,** including the slow week after. Some of those orders were only moved forward
3. **Save the hourly log.** It is next year's plan
4. **Look at new customers, not only revenue.** A sale to people who would have bought anyway costs you margin (`09-incrementality-bridge.md`)

---

## What Would Need to Be True for This to Be Wrong?

- **Email or a text drove the hour.** Then the ratio says "raise" and the ads had little to do with it. Check the send times
- **People clicked yesterday and bought today.** Early hours look better than they are, especially after a teaser campaign
- **Returning customers made up the jump.** Use new-customer CAC if your store can show it by the hour
- **Something ran out of stock or broke.** Check the site before you blame the ads
