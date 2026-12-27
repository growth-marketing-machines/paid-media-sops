# What to Export

*Last reviewed: December 2026. Menus move, so trust the column names over the clicks.*

**Every file:** CSV, one row per day, the last 420 days ending yesterday, one currency, and the same time zone as the store. If a file only covers part of that, send it anyway and say so.

## The store

### Shopify

Go to **Analytics > Reports**, start a new exploration, and paste each query into the [ShopifyQL editor](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/shopifyql-editor). Export each result as CSV.

`store.csv`

```
FROM sales
  SHOW orders, gross_sales, discounts, sales_reversals, net_sales, cost_of_goods_sold, shipping_charges
  TIMESERIES day
  SINCE -420d UNTIL yesterday
  LIMIT 1000
```

`new-and-returning.csv`

```
FROM sales
  SHOW orders, net_sales
  GROUP BY new_or_returning_customer
  TIMESERIES day
  SINCE -420d UNTIL yesterday
  LIMIT 5000
```

`sessions.csv`

```
FROM sessions
  SHOW sessions
  TIMESERIES day
  SINCE -420d UNTIL yesterday
  LIMIT 1000
```

`products.csv`. Swap `product_title` for `product_variant_sku` if sizes or packs have different margins.

```
FROM sales
  SHOW net_items_sold, net_sales, cost_of_goods_sold
  GROUP BY product_title
  TIMESERIES day
  SINCE -420d UNTIL yesterday
  LIMIT 100000
```

`places.csv`, only if they sell in more than one place. It is the products query with `GROUP BY sales_channel`.

- [Without a `LIMIT`, Shopify stops at 1,000 rows.](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/shopifyql-editor/shopifyql-syntax) If a file is cut off, export it in shorter date ranges.
- Cost of goods sold is only right if each product has a cost saved in Shopify.

### WooCommerce

**Analytics > Revenue**, custom dates, by day, then [Download](https://woocommerce.com/document/woocommerce-analytics/revenue-report/). Large files arrive by email. Check **Analytics > Settings > Date type**, because it decides which day an order counts on.

### HubSpot or another CRM

Export contacts or deals from a view that has only **Create date**, **Lifecycle stage** (or **Deal stage**) and **Original source**. Remove names, emails and phone numbers from the view first. [How to export](https://knowledge.hubspot.com/import-and-export/export-records). Then read `sops/19-lead-generation.md`.

### Anything else

One row per day: `date, orders, net_sales`. Add any of these you have: `new_customers, new_customer_net_sales, gross_sales, discounts, cogs, sessions`. For leads: `date, leads, qualified_leads`.

## The ads

One file per ad account. Columns: **day, campaign name, spend, impressions, clicks, conversions, conversion value.** Write down the attribution setting. Include paused and deleted campaigns.

| Channel | Where |
|---|---|
| Meta | **Ads Reporting**, a custom report by **Campaign name** and **Day**, then [export](https://www.facebook.com/business/help/276601619787641). Use **Link clicks** and **Purchases** (or your lead event) |
| Google | **Campaigns > Insights & reports > Report editor**, a table with **Day** and **Campaign** as rows ([how](https://support.google.com/google-ads/answer/7489070)). The normal campaign table [only splits by day for 16 days or less](https://support.google.com/google-ads/answer/2454072). Use the [**by conv. time**](https://support.google.com/google-ads/answer/6270625) conversion columns, so conversions land on the day they happened |
| TikTok | A [custom report](https://ads.tiktok.com/help/article/create-manage-reports) with **Campaign name** and **By Day**. If the download fails, use shorter date ranges |
| Others | The same columns, by day and campaign |

**Before you send a file,** check that its total spend matches the total on screen for the same dates. Exports can be cut off without warning.
