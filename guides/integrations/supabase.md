<!-- Synced from https://crossly.net/guides/supabase.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Supabase

> Read this page on crossly.net: **[crossly.net/guides/supabase](https://crossly.net/guides/supabase)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Sync Crossly to Supabase keeps a copy of your selling data in your own Supabase project, as ordinary Postgres tables. Query it in SQL, chart it in a dashboard tool, join it with your own spreadsheets or bookkeeping, or build on it with Supabase's APIs.

Crossly writes to one schema, `crossly`, and never touches anything else in the project.

## Connect Supabase

:::stepper
::step{title="Connect"}
In Crossly, go to **Settings → Integrations**, find **Supabase** under **Data platforms** and choose **Set up**. Then choose **Connect Supabase**.
::
::step{title="Authorize Crossly"}
Supabase asks you to sign in and pick the organization to authorize. It lists what Crossly may do (see [What Crossly can do](#what-crossly-can-do-in-your-supabase-account) below). Choose **Authorize**.
::
::step{title="Pick a project"}
Back in Crossly, choose the project to sync into and choose **Sync into this project**. Crossly creates the `crossly` schema there and runs the first full sync. Paused projects are listed but can't be picked; restore them in Supabase first.
::
:::

The first sync copies everything: your whole inventory, every listing, every order and sale. A large account takes a few minutes. The page shows the row count of each table when it's done.

## The tables

Every table is keyed by the **Crossly id** of the row (a uuid), so a row in Supabase always matches one thing in Crossly. Every table has an `updated_at` (when it last changed in Crossly) and a `synced_at` (when Crossly last wrote it).

| Table | One row per | Main columns |
| --- | --- | --- |
| `crossly.inventory_items` | item you own | `sku`, `title`, `brand`, `condition`, `size`, `colors`, `tags`, `status`, `quantity`, `quantity_available`, `quantity_reserved`, `quantity_sold`, `cost`, `storage_location`, `image_url`, `acquired_at` |
| `crossly.listings` | listing | `title`, `status`, `price`, `currency`, `sku`, `brand`, `condition`, `size`, `category`, `tags`, `quantity`, `quantity_available`, `image_url` |
| `crossly.platform_listings` | listing on one marketplace | `listing_id`, `inventory_item_id`, `marketplace`, `account_slot`, `marketplace_listing_id`, `status`, `url`, `price`, `currency`, `views`, `favorites`, `listed_at`, `delisted_at`, `sold_at` |
| `crossly.orders` | order | `marketplace`, `marketplace_order_id`, `order_number`, `listing_id`, `platform_listing_id`, `inventory_item_id`, `quantity`, `status`, `buyer_username`, `carrier`, `tracking_number`, `label_cost`, `refund_amount`, `ship_by_at`, `shipped_at`, `delivered_at`, `cancelled_at`, `refunded_at` |
| `crossly.sales` | sale | `order_id`, `listing_id`, `platform_listing_id`, `inventory_item_id`, `marketplace`, `sale_price`, `currency`, `platform_fee`, `shipping_cost`, `cost_of_goods`, `net_profit`, `tax_collected`, `shipping_charged`, `refunded_amount`, `details_pending`, `sold_at`, `cancelled_at` |

Money columns are `numeric` in the row's currency (`12.50`, not cents). Times are `timestamptz`. `crossly.meta` holds one row with the schema version and when the last sync finished.

Buyer names, addresses, emails and phone numbers are **not** synced. An order carries the buyer's marketplace username only.

### Security

Row level security is **on** for every table, with **no policies**, and the `anon` and `authenticated` roles have no access to the schema. Nothing in it is readable through your project's public API keys. You read it from the SQL editor, a direct database connection, or with the service role key on your own server.

If you want your own app to read it, add a policy yourself, for example `create policy "staff read" on crossly.sales for select to authenticated using (auth.jwt() ->> 'role' = 'staff');`, and grant the role usage on the schema. Crossly never changes policies or grants you add.

## Example queries

Profit by marketplace this month:

```sql
select marketplace, count(*) as sales, sum(sale_price) as revenue, sum(net_profit) as profit
from crossly.sales
where cancelled_at is null and sold_at >= date_trunc('month', now())
group by marketplace
order by profit desc;
```

Items that have sat unsold for more than 90 days:

```sql
select i.sku, i.title, i.cost, i.acquired_at
from crossly.inventory_items i
where i.quantity_available > 0 and i.acquired_at < now() - interval '90 days'
order by i.acquired_at;
```

Where each listing is live:

```sql
select l.title, array_agg(p.marketplace order by p.marketplace) as live_on
from crossly.listings l
join crossly.platform_listings p on p.listing_id = l.id and p.status = 'active'
group by l.id, l.title;
```

Orders to ship today:

```sql
select order_number, marketplace, buyer_username, ship_by_at
from crossly.orders
where shipped_at is null and cancelled_at is null and ship_by_at < now() + interval '1 day'
order by ship_by_at;
```

## How the sync works

- **Live.** A sale, an order update, a listing change or a stock change queues a sync of what changed. Changes reach Supabase within about a minute. Several changes close together go in one sync.
- **Nightly.** Once a day Crossly runs a full sync: every row is written again, and rows that no longer exist in Crossly (a deleted listing, say) are removed from the tables.
- **Sync now.** **Settings → Integrations → Supabase → Sync now** runs a full sync straight away.

Don't edit the rows in the `crossly` tables: the next sync overwrites them. Columns or tables you add yourself are left alone, and so are other schemas. Views over the `crossly` tables are a good way to shape the data for your own use.

The page shows the last sync, its kind (full, or changes only), the row count of each table, and the last error if one stopped a sync. A sync that fails is retried on its own.

### When Supabase access ends

If the authorization is revoked in Supabase, or it can no longer be renewed, syncing stops and Crossly tells you (in the dashboard, and by email). The page shows **Access revoked** with **Reconnect Supabase**. The tables already in your project are unchanged, and reconnecting picks up with a full sync.

## Switch projects or disconnect

**Switch project** on the Supabase page moves the sync to another project and runs a full sync there. The tables in the old project stay as they were.

**Disconnect** stops the sync and Crossly forgets its access to your Supabase account. **The `crossly` tables and their rows stay in your project.** To remove them, run `drop schema crossly cascade;` in the SQL editor. To revoke Crossly's authorization on Supabase's side as well, remove it from your organization's **OAuth Apps** in the Supabase dashboard.

## What Crossly can do in your Supabase account

| Permission | Why |
| --- | --- |
| Projects: Read | List your projects so you can pick the one to sync into. |
| Database: Read and write | Create the `crossly` schema and its tables, then insert, update and delete their rows. |

Crossly writes through Supabase's Management API with SQL, as your project's database owner, using the access you authorize. It does **not** ask for your project's API keys or service role key, keeps no copy of them, and doesn't change your project's API settings (the schemas your Data API exposes stay as you set them). Your data travels to the SQL as data, never pasted into the SQL text.

The connection belongs to your Crossly account: one project holds the data of every store you own. Only the account owner can connect, switch or disconnect it.

## Related

- [Inventory model](https://crossly.net/guides/inventory-model) explains items, listings and marketplace listings, the three tables at the heart of the sync.
- [Orders and shipping](https://crossly.net/guides/orders-and-shipping) covers what an order's dates and statuses mean.
- [Personal access tokens](https://crossly.net/guides/personal-access-tokens): the same controls are in the API (`/v1/integrations/supabase`), the SDK (`crossly.supabase`) and the MCP server.

---

<sub>Source: [https://crossly.net/guides/supabase](https://crossly.net/guides/supabase). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
