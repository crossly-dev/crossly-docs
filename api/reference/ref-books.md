<!-- Synced from https://crossly.net/docs/ref-books.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Books

> Read this page on crossly.net: **[crossly.net/docs/ref-books](https://crossly.net/docs/ref-books)**, the always-current version.

Endpoints in Books.

- [Profit and loss for a year and period on the Schedule C lines: income, COGS, gross profit, expenses (marketplace fees, postage, mileage, your categories), net profit, monthly table, per-marketplace table with 1099-K expectations, Part III COGS, estimated tax and sales tax collected by marketplaces. Money in cents.](https://crossly.net/docs/ref-getbook) — GET /v1/books
- [The sale rows behind any P&L line, newest first: gross, refunded, fee and fee source, shipping, COGS, tax collected and net, in cents.](https://crossly.net/docs/ref-getbooktransaction) — GET /v1/books/transactions
- [Your logged business expenses in a year and period (recurring ones expanded), with their Schedule C category. Amounts in cents.](https://crossly.net/docs/ref-getbookexpense) — GET /v1/books/expenses
- [Log a business expense: date, amountCents, a Schedule C category, vendor, description, receipt link, optionally recurring monthly or yearly.](https://crossly.net/docs/ref-createbookexpense) — POST /v1/books/expenses
- [Per marketplace for a year: the 1099-K gross you recorded beside the gross Crossly computed, the difference, and whether a form is expected (federal: over $20,000 and over 200 transactions).](https://crossly.net/docs/ref-getbook1099k) — GET /v1/books/1099k
- [Record what a marketplace reported on its 1099-K for a year (gross in cents, transactions, notes). Answers the year's reconciliation, as GET /v1/books/1099k does.](https://crossly.net/docs/ref-updatebook1099k) — PUT /v1/books/1099k
- [Sales-tax economic nexus for your direct channels (Crossly storefront, wholesale, POS, live, your own web stores): taxable sales and transactions per ship-to state over the trailing 12 months and the calendar year to date, against the state threshold (as of 2026), with progress and status (below, approaching at 80%, over). Marketplace-facilitated sales, exempt (resale certificate) sales and sales outside the US are reported beside the totals, not in them. Money in cents. Not tax advice.](https://crossly.net/docs/ref-getbooknexus) — GET /v1/books/nexus
- [Your tax profile: time zone for books boundaries, filing status, state, set-aside and rate assumptions, accounting method, and business name, EIN and address.](https://crossly.net/docs/ref-getbooktaxprofile) — GET /v1/books/tax-profile
- [Update your tax profile: time zone, filing status, state, set-aside and rate assumptions (basis points), accounting method, business name, EIN and address. Fields left out are unchanged.](https://crossly.net/docs/ref-updatebooktaxprofile) — PUT /v1/books/tax-profile
- [Delete a logged expense. It leaves the P&L and the exports.](https://crossly.net/docs/ref-deletebookexpense) — DELETE /v1/books/expenses/{id}
- [Change a logged expense.](https://crossly.net/docs/ref-updatebookexpense) — PATCH /v1/books/expenses/{id}
- [Import expenses from CSV text (`csv`; headers date, amount, category, vendor, note). With commit false (default) answers a preview: each row with its errors and whether it repeats an expense already in the books (same date, amount and vendor) or an earlier row; commit true imports the valid new rows as source csv.](https://crossly.net/docs/ref-createbookexpenseimport) — POST /v1/books/expenses/import
- [Your receipt inbox: the receipts+<token>@email.crossly.net address to email or forward receipts to, whether it is on, how many receipts wait, and when the last one arrived.](https://crossly.net/docs/ref-getbookreceiptinbox) — GET /v1/books/receipt-inbox
- [Receipts emailed to your receipt inbox, newest first, with the pre-filled vendor, amount (cents), date, suggested Schedule C category and the attachment link. status pending (default), accepted or dismissed. Paged.](https://crossly.net/docs/ref-getbookreceiptinboxreceipt) — GET /v1/books/receipt-inbox/receipts
- [Book a pending receipt as one expense (source email, the attachment as its receipt). Fields given (date, amountCents, category, vendor, description) replace the pre-fill. Accepting twice answers the same expense.](https://crossly.net/docs/ref-createbookreceiptinboxreceiptaccept) — POST /v1/books/receipt-inbox/receipts/{id}/accept
- [Dismiss a pending receipt: it never reaches the books.](https://crossly.net/docs/ref-createbookreceiptinboxreceiptdismiss) — POST /v1/books/receipt-inbox/receipts/{id}/dismiss

---

<sub>Source: [https://crossly.net/docs/ref-books](https://crossly.net/docs/ref-books). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
