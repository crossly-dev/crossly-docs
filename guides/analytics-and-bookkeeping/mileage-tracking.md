<!-- Synced from https://crossly.net/guides/mileage-tracking.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Mileage tracking

> Read this page on crossly.net: **[crossly.net/guides/mileage-tracking](https://crossly.net/guides/mileage-tracking)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Resellers drive a lot: thrift stores, estate sales, the post office, the storage unit. In the US, business miles are deductible at the IRS standard mileage rate, and for many resellers it's one of the biggest deductions they have. Crossly keeps a simple mileage log and adds the deduction to your [Schedule C summary](https://crossly.net/guides/schedule-c-tax) automatically.

:::hint{style="warning" title="Not tax advice"}
Which trips count as business is a question for you and your tax preparer. Crossly records the trips you enter and multiplies by the IRS rate.
:::

## Where to find it

- **On the web**: **Analytics → Tax**, below the Schedule C summary. Pick the year with the Analytics year picker.
- **On the mobile app**: **Settings → Mileage**, which is handy for logging a trip as soon as you finish it.

## Logging a trip

:::stepper
::step{title="Open the mileage log"}
Go to **Analytics → Tax** and scroll to the mileage section, **Add a mileage entry**.
::
::step{title="Enter the trip"}
Fill in **Date** and **Miles**, and a **Purpose** such as "Sourcing trip — Goodwill". **From**, **To** and **Notes** are optional, but the more you record, the better your log holds up.
::
::step{title="Save"}
You'll see **Mileage entry added.** The trip appears in the list and the totals update.
::
:::

On the mobile app, tap **+ Add trip** and fill in **Date**, **Miles**, **Purpose** ("Post office, sourcing, etc."), **Start location** and **End location**, then **Save trip**.

To change a trip, click **Edit** next to it (you'll see **Edit mileage entry**). To remove it, click **Delete** and confirm **Delete this mileage entry?**

## Your totals

At the top of the log:

| Figure | Meaning |
| --- | --- |
| **Total miles** | All the miles logged for the year. |
| **IRS rate / mile** | The standard mileage rate Crossly uses for that year. |
| **Total deduction** | Total miles × the rate. |

The same totals appear in the Schedule C summary as **Business miles driven** and **Car & truck expenses (miles × IRS rate)**, and in the **Tax pack** CSV (**Analytics → Tax → Reports & exports**).

## The rate Crossly uses

| Tax year | Rate per mile |
| --- | --- |
| 2024 | $0.67 |
| 2025 | $0.70 |
| 2026 | $0.70 |

The IRS announces each year's rate in December for the following year; check it against the figure Crossly shows before you file. For a year not in the table, Crossly uses $0.70.

## Keeping a log that holds up

The IRS expects a record made at or near the time of the trip, with the date, the miles, where you went and why. Some habits that help:

- **Log the same day.** The mobile app makes this quick.
- **Be specific about purpose**: "Sourcing — Goodwill on Main St and two estate sales" is better than "business".
- **Use From and To** for longer trips.
- **Combine errands carefully.** Only the business part of a mixed trip counts.
- **Keep it in one place.** If you also track miles elsewhere, don't log the same trip twice.

## What isn't covered

- **Parking and tolls** for business trips aren't part of the standard mileage rate and aren't recorded in Crossly. Keep the receipts for your preparer.
- **Actual vehicle expenses**: Crossly only calculates the standard mileage rate. If you deduct actual costs (fuel, repairs, depreciation) instead, your preparer will use your receipts, and the mileage log still helps show business use.

## FAQ

:::expandablegroup
:::expandable{title="Can Crossly track my miles automatically?"}
No. Trips are entered by hand, on the web or in the mobile app.
:::

:::expandable{title="I logged a trip in the wrong year"}
Edit the trip and correct its **Date**. It moves to the right year's totals.
:::
:::

## Related

- [Taxes and Schedule C](https://crossly.net/guides/schedule-c-tax)
- [Dashboard and analytics](https://crossly.net/guides/dashboard-analytics)

---

<sub>Source: [https://crossly.net/guides/mileage-tracking](https://crossly.net/guides/mileage-tracking). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
