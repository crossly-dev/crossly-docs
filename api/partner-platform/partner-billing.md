<!-- Synced from https://crossly.net/docs/partner-billing.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Partner billing

> Read this page on crossly.net: **[crossly.net/docs/partner-billing](https://crossly.net/docs/partner-billing)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

## Pricing

Pricing is set in your partner agreement. [Contact us](https://crossly.net/partners#contact) to talk about it. This page explains how billing works; your invoice shows what you pay.

What an invoice can carry:

- a one-time **setup** line, on your first invoice;
- **monthly active sellers (MAS)**, counted once per seller per month;
- **extra account slots**, **Crossly AI calls** and **relay traffic**, metered;
- a **monthly minimum**, if your agreement has one. It is a floor, not a fee on top: a month bills the greater of the minimum and your usage. When usage falls short, the invoice adds one "Monthly minimum top-up" line for the difference; when usage reaches the minimum, there is no extra line. A partial first or last month uses its share of the minimum.

## How each line is counted

- **Monthly active seller (MAS):** a seller who, on any day of the calendar month (UTC), held a leased proxy or had at least one successful marketplace call. Each seller counts **once per month**, however many days they were active.
- **Extra account slots:** marketplace accounts beyond one per seller, at the month's busiest day.
- **Crossly AI calls:** AI calls your sellers made on Crossly's AI key. Calls on your own key (partner console, **AI key**) are not billed.
- **Relay traffic:** bytes through the relay for your sellers, rounded up to whole GB for the month.

The partner console's **Usage** page shows the daily figures and **Billing** shows this month's counts and what has been metered so far.

## Invoices

Billing runs on calendar months (UTC). The subscription starts when Crossly starts it for you; the first invoice carries the setup fee, and each month's usage (with any minimum top-up) is invoiced after the month closes. Invoices are emailed with 14 days to pay by default (or charged to a card on file, by agreement).

Invoices, receipts and the payment method are in the Stripe customer portal: partner console, **Billing**, then **Invoices and payment method**.

## Past due

When an invoice is not paid on time your partner is **past due** and the console shows a warning. After a **7-day grace**, the partner is suspended: every partner key and seller token answers `401 partner_suspended` until the invoice is paid. Paying it lifts the suspension automatically.

## Ending

Billing ends at the end of the current month by default. Usage up to the end is invoiced.

---

<sub>Source: [https://crossly.net/docs/partner-billing](https://crossly.net/docs/partner-billing). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
