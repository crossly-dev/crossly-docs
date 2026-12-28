<!-- Synced from https://crossly.net/docs/api-app-directory.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Listing your app in the Crossly app directory

> Read this page on crossly.net: **[crossly.net/docs/api-app-directory](https://crossly.net/docs/api-app-directory)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

Crossly has two public app directories: [Seller apps](https://crossly.net/seller-apps) for people who sell on Crossly, and [Buyer apps](https://crossly.net/buyer-apps) for people who shop it. [crossly.net/apps](https://crossly.net/apps) shows both. Every OAuth app you register has a profile page you design yourself. The app is in a directory only when you switch on **Listed publicly** and Crossly has approved its listing.

Listing is optional. An unlisted app still works for anyone you send to your install link. Listing is how sellers and shoppers find it.

## Where to manage it

Register an app under **Settings → API & developers → Your OAuth apps → New app** (`/settings/api/apps/new`). The create page starts with the **owning store**, then five sections: Basics, Access, Redirects & credentials, Profile & listing, and Review & create. Your draft saves in your browser as you type. To submit the app for review as soon as it is created, switch on **List it in the directory** in the Profile & listing section.

**A store owns the app.** Every app belongs to one of your stores, and what it earns (its share of take-home on Crossly Shop sales) pays out to that store: its own Stripe payout account once the store has connected one, otherwise the account of the business owner, and its store wallet for CBX. You can register apps for any store you own, or for a teammate's store where your role has the `apps:write` permission. The store is shown on the app's page and in the Owning store card on its Earnings tab, where you can move the app to another store of the same business. Unpaid earnings move with it; the client id, secret, connected sellers and webhooks do not change. An app made before stores owned apps, by an account with no store, keeps working and keeps earning, but its payouts are held until you choose the store that owns it. The API has the same controls: `GET /v1/developer/apps?storefrontId=`, `POST /v1/developer/apps` with `storefrontId`, and `PUT /v1/developer/apps/{id}/store`.

After you create the app, open it from the same list (`/settings/api/apps/:id`). The **Profile & listing** tab holds the profile editor and the **Listed publicly** switch. On a wide screen the editor shows a live preview next to the form. On a narrow one you switch between **Edit** and **Preview**. The preview uses the same component as the public page, so what you see is what gets published.

Credentials, redirect URIs, scopes and revenue-share terms are not part of the profile. They live on the **Credentials** and **Access** tabs. [Authentication](https://crossly.net/docs/api-authentication#oauth-apps) covers registration and the OAuth flow.

## Which directory your app lists in

Each app has an **audience**: `seller`, `buyer` or `both`. By default Crossly works it out from the scopes your app requests, because those scopes already say whose account it acts on:

| Your app's scopes | Inferred audience | Lists in |
| --- | --- | --- |
| Only `buyer:*` scopes | `buyer` | `/buyer-apps` |
| Only seller scopes (`inventory:read`, `orders:write`, …) | `seller` | `/seller-apps` |
| Both buyer and seller scopes | `both` | both directories |
| Only identity scopes (`openid`, `email`, `profile`, `offline_access`) | `seller` | `/seller-apps` |

Identity scopes describe the person, not a store or a shopping account, so they never affect the result. For example, a sign-in-only app for shoppers is inferred as `seller` until you override it.

**Overriding it.** In the profile editor, set **Audience** to Seller, Buyer or Both. **Automatic** shows what your scopes imply. Through the API, send `audience: "seller" | "buyer" | "both"`, or `"auto"` to clear the override. The override is stored on its own. While you have no override, a later scope change re-infers the audience. Once you set one, it stays until you set it back to Automatic.

**Profile URLs.** Your app's address is `/seller-apps/<slug>` or `/buyer-apps/<slug>`. An app for `both` appears in both directories, but its canonical page is `/seller-apps/<slug>`. The `/buyer-apps/<slug>` page shows the same profile and points search engines to the seller URL. A slug is 3–48 lowercase letters, numbers and single dashes, and starts and ends with a letter or number. Some words are reserved (`crossly`, `official`, `admin`, `api`, `apps`, `seller`, `buyer`, `docs`, `support`, …). Crossly suggests a slug from the app name when you create the app, and you can change it before you list. You need a slug before you can switch the listing on.

## The profile

Every field is optional except the name. The more you fill in, the better the app looks next to the others in the directory.

| Field | Shown | Limits and recommended size |
| --- | --- | --- |
| Name | The profile header, the directory card and the consent screen | Up to 80 characters |
| Slug | The profile URL | 3–48 characters (see above) |
| Tagline | The directory card and under the name | Up to 140 characters |
| Description | The consent screen, under your name. Also used as the About text when there is no long description | Up to 500 characters |
| Icon (`logoUrl`) | The card, the profile header and the consent screen | Square. **512 × 512** recommended; it looks soft below 256 px wide |
| Banner (`bannerUrl`) | The profile hero, behind the icon | 4:1. **1600 × 400** recommended; it looks soft below 1000 px wide. With no banner, a gradient is shown |
| Screenshots | A carousel under "What it can access" | Up to 6, in order. 16:10, **1600 × 1000** recommended; they look soft below 960 px wide |
| Demo video (`demoVideoUrl`) | With the screenshots | An `https://` link |
| Long description | The **About** section | Markdown, up to 8,000 characters. Raw HTML is not rendered |
| Category | A chip on the profile and the directory filters | One of: Automation, Analytics, Crossposting, Inventory, Marketing, Pricing, Shipping, Sourcing, Fulfillment, Accounting, AI, Shopping, Deals & alerts, Collecting, Other |
| Pricing note | The **Pricing** section, and a "Paid plans" chip on the card | Up to 200 characters, e.g. "Free up to 50 orders a month" |
| Docs links (`docsLinks`) | **Setup & docs**, as cards | Up to 6 `{ label, url }`. Labels up to 40 characters, `https://` only |
| Install URL (`installUrl`) | The **Install** button (**Connect** for a buyer app) | `https://` |
| Homepage, support URL, support email, privacy policy, terms | The install card | `https://` links |

Images can be JPEG, PNG, WebP or AVIF, up to 10 MB each. In the editor you can upload a file, which is cropped to the right shape, or paste a link. Crossly copies any image that is not already on its CDN onto the CDN when you save. If Crossly's server cannot fetch the image, the save fails with a message naming the field.

**The Install button.** Only your app can start its own authorization, because the request needs your `redirect_uri`, `state` and PKCE verifier. So the button sends people to your **install URL**, and you should point that at the page that starts your OAuth flow. If you leave it blank, the button uses your homepage when it is `https://`. If there is neither, the profile says the app installs from its developer's site and has not published an install link yet.

## Listing it: instant or review

The **Listed publicly** switch follows one rule, and the dashboard, the API, the SDK and the MCP tools all apply it the same way.

| What you do | What happens |
| --- | --- |
| Switch it **on** for the first time | `pending_review`. Crossly reviews the app and lists it or declines it. |
| Switch it **on** for an app Crossly approved before, with the name, scopes and audience unchanged since approval | `listed` straight away, with no new review |
| Switch it **on** after one of those three has changed | `pending_review` again |
| Switch it **off**, from any state | `unlisted` straight away. Existing connections keep working. |
| Edit a **listed** app's name or audience (on the profile) or its scopes (on the Access tab) | It leaves the directory and goes to `pending_review` until Crossly approves the change |
| Edit anything else on a listed app: tagline, description, long description, images, screenshots, docs links, pricing note, links, category | It stays live, and the change shows immediately |

The name, scopes and audience are the **material profile**. They are what a person trusts when they install: the name the consent screen headlines, what the app can access, and whose account it acts on. When Crossly approves a listing, it saves a snapshot of those three fields, and later changes are compared with that snapshot. Reordering scopes or changing only the case or spacing of the name does not count as a change. Adding or removing a scope does.

The tab shows the current status as one of these:

| `listingStatus` | Meaning |
| --- | --- |
| `unlisted` | Not in the directory. Only people you send to your install link can find it. |
| `pending_review` | In review. Crossly lists it once approved. |
| `listed` | Live in the directory. The tab links to the public page. |
| `rejected` | Not approved. Update the profile, then switch it on again to resubmit. |

If you have changed a material field since approval, the tab also shows which ones (`pendingReviewChanges` in the API). Save unsaved edits before you flip the switch. The switch is disabled while the form has changes.

An app that is not `listed` returns the same 404 from every public surface, whether it is unlisted, in review, rejected or doesn't exist.

## What sellers and shoppers see

The public profile has:

- **The header:** your banner and icon, the name with a **Verified** badge and a **Featured** badge if Crossly has given you them, "by" your developer name, the tagline, and chips for the category, the audience ("For sellers", "For buyers", "For sellers & buyers") and the price ("Free", "Paid plans" or "N% rev share"). Once the app has 10 or more live installs, the install count is shown too.
- **What it can access:** one chip for each scope your app requests, worded the way the consent screen words it, so the profile and the consent screen always match. An app with only identity scopes shows "It only signs you in. It gets no access to your account." The profile also says people confirm exactly this on the consent screen and can disconnect at any time.
- Your screenshots and demo video, the **About** section, **Pricing**, and **Setup & docs**.
- **The install card,** sticky on desktop: the Install button and the host it opens, then the developer, category, listing date and your support and legal links.

**Connected state.** When someone who is signed in already has your app connected (a live, unrevoked grant), the install card shows **Connected since `<date>`** instead of the Install button. It also shows a **Manage in connected apps** link, which goes to Settings → API & developers for a seller, or to `/shop/settings/connected-apps` from the buyer directory.

The directories have search (by name, tagline, category or developer), category filters, a featured shelf, and three sorts: `popular` (live installs, the default), `newest` and `verified`.

## Revenue share disclosure

If your app takes a cut of sales (only Crossly Shop sales of listings it manages or creates; sales on eBay or any other marketplace never carry an app fee), set the terms on the **Access** tab under "What it costs sellers": a percentage of the seller's take-home after fees (up to 50%), an optional cap per sale, and an optional minimum order value. The profile and the consent screen both show the same generated sentence, for example:

> This app takes 2.5% of your take-home after fees, only on Crossly Shop sales of listings it manages or creates, up to $5.00 per sale. Only on orders of $20.00 or more.

On the profile, that sentence appears in a highlighted **Revenue share** box under Pricing, with the note that the seller agrees to those exact terms at install. The directory card shows the percentage as a chip. A free app shows "This app takes no cut of your sales." Your pricing note appears above the box. Use it for anything you charge outside Crossly, such as a subscription. The note is free text, and only the revenue share sentence is enforced by Crossly.

Changing the terms affects **new installs only**. Each seller's terms are saved on their grant when they consent, so you can never raise what an existing seller pays. They move to the new terms only if they reconnect.

## From code: v1, SDK and MCP

The profile and the switch have API equivalents. They need a **personal access token you mint for yourself**: `apps:read` to read, `apps:write` to edit or list. Third-party apps can never be granted either scope. `:appId` is the app's id, the one in `/settings/api/apps/:id`, not its `client_id`. As in the dashboard, these calls cannot create an app or change its credentials, redirect URIs, scopes or revenue-share terms.

| Call | Scope | Does |
| --- | --- | --- |
| `GET /api/v1/developer/apps/:appId/profile` | `apps:read` | Every editable field, `listingStatus`, `pendingReviewChanges`, `audience`, `audienceOverride`, `inferredAudience`, and `preview`: the profile exactly as the public page will show it |
| `PATCH /api/v1/developer/apps/:appId/profile` | `apps:write` | A partial update. Absent keys are kept, `null` (or `""`) clears. Pasted image links are copied onto Crossly's CDN. |
| `PUT /api/v1/developer/apps/:appId/listing` | `apps:write` | `{ "listed": true \| false }`, following the rule above |
| `GET /api/v1/apps?directory=seller\|buyer\|all` | any token | The public directory: `sort`, `featured`, `category`, `q`, `limit` (up to 60), `cursor` |
| `GET /api/v1/apps/:clientId` | any token | One listed app, by `client_id` or slug. 404 if it is not listed. |

### Edit the profile

Replace the id in these examples with your app’s id.

```bash
curl -X PATCH https://crossly.net/api/v1/developer/apps/3f6c1e2a-8b4d-4c1e-9a7f-2d5e6b8c9a01/profile \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -d '{
    "slug": "labelbot",
    "tagline": "Shipping labels in one click",
    "category": "Shipping",
    "audience": "auto",
    "bannerUrl": "https://labelbot.example/banner-1600x400.png",
    "screenshots": ["https://labelbot.example/shot-1.png", "https://labelbot.example/shot-2.png"],
    "longDescription": "## What it does\nBuys and prints labels for every Crossly order.",
    "docsLinks": [{ "label": "Setup guide", "url": "https://labelbot.example/docs/setup" }],
    "pricingNote": "Free up to 50 labels a month",
    "installUrl": "https://labelbot.example/connect/crossly"
  }'
```

The response is the full profile under `data`. If the edit changed the listing status, `decision` is set too:

```json
{
  "data": {
    "appId": "3f6c1e2a-8b4d-4c1e-9a7f-2d5e6b8c9a01",
    "listingStatus": "listed",
    "pendingReviewChanges": [],
    "audience": "seller",
    "audienceOverride": null,
    "inferredAudience": "seller",
    "preview": { "slug": "labelbot", "name": "LabelBot", "profilePath": "/seller-apps/labelbot", "capabilities": [ … ], "revShareSummary": null, "installUrl": "https://labelbot.example/connect/crossly", … },
    "decision": null
  }
}
```

A rename of a listed app comes back as `"decision": { "status": "pending_review", "needsReview": true, "changed": ["name"] }`. A taken slug is a `409`. A bad slug, a non-`https` link or an image Crossly cannot fetch is a `400` with the reason in the message.

### List it

```bash
curl -X PUT https://crossly.net/api/v1/developer/apps/3f6c1e2a-8b4d-4c1e-9a7f-2d5e6b8c9a01/listing \
  -H "Authorization: Bearer $CROSSLY_PAT" \
  -H "Content-Type: application/json" \
  -d '{ "listed": true }'
# data.decision: { "status": "pending_review", "needsReview": true, "changed": ["name", "scopes", "audience"] }
```

On an app that was never approved, `changed` lists all three material fields. On an approved app with no material changes, the response is `{ "status": "listed", "needsReview": false, "changed": [] }`.

### TypeScript SDK

```ts
import { createClient } from '@crossly/sdk';

const crossly = createClient({ pat: process.env.CROSSLY_PAT! }); // apps:read + apps:write

const { data: profile } = await crossly.apps.getProfile(appId);
console.log(profile.listingStatus, profile.preview.profilePath);

await crossly.apps.updateProfile(appId, {
  tagline: 'Shipping labels in one click',
  audience: 'both',   // or 'auto' to infer from scopes again
  bannerUrl: null,    // null clears
});

const { data } = await crossly.apps.setListed(appId, true);
if (data.decision?.needsReview) console.log('In review:', data.decision.changed);

// The public directory
const { data: shippingApps } = await crossly.apps.list({ directory: 'seller', category: 'Shipping', sort: 'popular' });
```

### MCP

The seller MCP server (`@crossly/mcp`, see [MCP servers](https://crossly.net/docs/mcp-agent)) has the same three tools for your own app. Give it a token with `apps:read` and `apps:write`:

| Tool | Calls |
| --- | --- |
| `get_my_app_profile` | `GET /api/v1/developer/apps/:appId/profile` |
| `update_app_profile` | `PATCH /api/v1/developer/apps/:appId/profile` (the same fields, plus `appId`) |
| `set_app_listed` | `PUT /api/v1/developer/apps/:appId/listing` |

For example, you could ask an agent: "Set my LabelBot app's tagline to 'Shipping labels in one click', add a Setup guide docs link, then list it." The agent calls `update_app_profile` and then `set_app_listed`, and reports whether the listing went live or went to review.

## Checklist before you list

- A square icon and a 1600 × 400 banner
- A tagline, a long description that says what the app does and who it is for, and at least one screenshot
- An install URL that starts your OAuth flow, and a working redirect URI ([Authentication](https://crossly.net/docs/api-authentication#oauth-apps))
- Only the scopes the app needs. Every scope shows on the profile, and adding one later sends the listing back to review.
- Support, privacy and terms links
- Tested end to end against the [sandbox](https://crossly.net/docs/api-app-sandbox) first

## Related

- [Authentication](https://crossly.net/docs/api-authentication): registering an OAuth app and the authorization flow
- [Scopes](https://crossly.net/docs/api-scopes): what each scope chip on your profile means
- [App review](https://crossly.net/docs/app-review): verification and the review-gated scopes
- [Sandbox](https://crossly.net/docs/api-app-sandbox)

---

<sub>Source: [https://crossly.net/docs/api-app-directory](https://crossly.net/docs/api-app-directory). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
