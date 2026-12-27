---
name: account-audit
description: Audit an ad account against the store's own daily numbers over 420 days. Asks what the business uses (Shopify, WooCommerce, HubSpot, which ad channels), says exactly what to export, lines up every day, and reports at most five findings with the case against each. Use when someone asks for an account audit, a performance review, why sales changed, or how their weekdays, months or seasons behave.
argument-hint: "[folder of CSV exports] (optional)"
---

# Account audit

Match every day of ad spend to every day of sales, then look for what repeats and what changed. It looks a little like a media mix model, but it is not one. It cannot prove what ads caused.

420 days is the last year plus the eight weeks before it, so recent weeks can be compared with the same weeks last year.

**Read `sops/17-ai-assisted-audits.md` first and follow it.** Read only. Never change the account.

## 1. Ask what is missing

Check `my-brand/brand.md`, `my-brand/audit/` and any folder the user named. Then ask for the rest in one message, and wait:

1. What do you sell, and does the sale happen on a website or through leads?
2. Where do orders or leads live: Shopify, WooCommerce, HubSpot, something else?
3. Which ad channels ran in the last 420 days? Include old ad accounts, agencies and anything now paused.
4. What is left from $100 of net sales after product, shipping, fulfillment and payment fees, before ads? A rough answer is fine if they say it is rough.
5. How do you measure ads today: platform numbers, a survey, a holdout test, a model? Which attribution setting does each platform use?
6. What happened, with dates: sales, launches, stockouts, price changes, site or tracking changes?
7. What decision will this audit help you make?

Save the answers in `my-brand/audit/context.md`. That folder is ignored by git, so it stays off GitHub.

## 2. Tell them what to export

Skip this if the files are already there. Otherwise send only the parts of [`exports.md`](./exports.md) that match their answers. If a read-only connector is available, offer to pull the same columns yourself. Never ask for customer names, emails or addresses. If a file has them, ask for a new export without them.

Put the files in `my-brand/audit/`, with the channel in each ad file's name (`meta.csv`, `google.csv`). Add two of your own:

- `settings.json`: `{"margin_before_ads": 0.55, "currency": "$"}`. Leave the margin out if they do not know it. If ad data is missing before some date, such as when an old agency ran the ads, add `"ads_complete_from": "2026-04-01"`.
- `events.csv`: `start,end,what`. Short events, such as a sale, get their real dates. For a lasting change, such as a new price, put the first day in both columns. Leave out anything you cannot date.

## 3. Run the numbers

```bash
node tools/audit.js my-brand/audit
```

It writes `results.md`, which you should read in full, and `daily.csv`, one row per day. Use its numbers and do not redo the arithmetic in your head. Without Node, build the same daily table with whatever code tool you have, and say so.

**Then ask one more round of questions,** in one message:

- Anything in section 1 that looks missing or broken, and whether each file's total matches the screen
- What happened on the days in "Which day did it shift?" and section 5

Add the answers to `events.csv` and `settings.json`, and run it again. If they do not know, carry on and list it as unknown. If ad spend is missing and nobody can get it, set `ads_complete_from`, so you never compare against it.

## 4. Look into what stands out

Take the few things that matter most to their decision. For each one:

- **What moved first?** Start with "Which day did it shift?" Then follow `sops/04-diagnostic-engine.md`: spend, CPM, CTR, conversion rate, then order value.
- **What was sold, and to whom?** Check products, margin, and new against returning customers. Those are the business; the ad platform is a claim.
- **Which ads were running?** Read their names, and look at the ads if you can. Say whether you saw them or only the names.
- **What else would explain it?** A sale, stock, price, season, tracking or another channel. Use the calendar and last year.
- **What would have to be true for this to be wrong?** Check it in the data, and keep the finding only if it survives.

For a budget question, work out the break-even too: daily spend ÷ margin before ads = the extra sales a day it has to bring. Say whether anyone has measured that.

Watch for these:

- **A sale hides things.** Read the "normal days" column before you say sales went up or down.
- **One year is one example.** Never call a strong month a season unless both years show it, or the owner confirms it.
- **Weekday patterns show when people buy.** They are not a reason to turn ads up and down by day.
- **Spend and sales rise together** because people spend more when they expect sales. That is a clue at most.
- **An unusual number is a question.** About 1 in 10 is luck.

## 5. Write it up

Save to `my-brand/audit/<date>-audit.md`, and show it. Aim for 900 words. Write it for a busy owner, not an analyst.

```
THE SHORT ANSWER   Three sentences on their decision, in plain words.
THE DATA           Dates, files, attribution settings, and anything missing or broken.
THE BUSINESS       Net sales, new-customer sales, MER, aMER and contribution margin: now, before, and last year if that data is complete.
THE RHYTHM         Only patterns marked clear, plus the months, with what we cannot tell yet.
FINDINGS           Five at most, in the SOP 17 table. Most useful to their decision first.
WHAT IS FINE       What to leave alone.
WHAT WE DO NOT KNOW  Each gap, and the cheapest way to close it.
NEXT               One to three steps, each with an owner, a date and what would change our mind.
```

Every finding needs a label (Observed, Attributed, Inferred or Tested), both numbers, the dates and the formula. Store numbers and spend are Observed. Anything the platform claims is Attributed. Contribution margin rests on the owner's own estimate, so say so. Any reason why is Inferred, and only an experiment is Tested. Fewer findings is better. If the account looks fine, say so.

Before you show it, check each number against `results.md` or `daily.csv`, show the sum for anything you worked out yourself, and cut anything that would not change what they do.
