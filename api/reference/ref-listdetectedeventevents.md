<!-- Synced from https://crossly.net/docs/ref-listdetectedeventevents.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Every event Crossly detected (sales, order changes, listing changes, offers, messages, account notices), newest first: all its axes, the rule that decided it, its corroborating reports, the plan per target and how each action went, with canConfirm (an open ask) and canUndo. Cursor-paged; filter by kinds, platforms, statuses, accounts and channels (comma-separated), one item, listing, order or deciding rule, and since (ISO time). statuses=asked is what waits for you; dismissed is an ask closed without acting. Rows from before the rules update carry legacy: true and have no actions. Per store: X-Storefront-Id (omitted: the default store, which also keeps events recorded before stores existed).

> Read this page on crossly.net: **[crossly.net/docs/ref-listdetectedeventevents](https://crossly.net/docs/ref-listdetectedeventevents)**, the always-current version.

## Every event Crossly detected (sales, order changes, listing changes, offers, messages, account notices), newest first: all its axes, the rule that decided it, its corroborating reports, the plan per target and how each action went, with canConfirm (an open ask) and canUndo. Cursor-paged; filter by kinds, platforms, statuses, accounts and channels (comma-separated), one item, listing, order or deciding rule, and since (ISO time). statuses=asked is what waits for you; dismissed is an ask closed without acting. Rows from before the rules update carry legacy: true and have no actions. Per store: X-Storefront-Id (omitted: the default store, which also keeps events recorded before stores existed).

**`GET https://crossly.net/api/v1/detected-events/events`** — Every event Crossly detected (sales, order changes, listing changes, offers, messages, account notices), newest first: all its axes, the rule that decided it, its corroborating reports, the plan per target and how each action went, with canConfirm (an open ask) and canUndo. Cursor-paged; filter by kinds, platforms, statuses, accounts and channels (comma-separated), one item, listing, order or deciding rule, and since (ISO time). statuses=asked is what waits for you; dismissed is an ask closed without acting. Rows from before the rules update carry legacy: true and have no actions. Per store: X-Storefront-Id (omitted: the default store, which also keeps events recorded before stores existed).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `kinds` | query | string | no |  |
| `platforms` | query | string | no |  |
| `accounts` | query | string | no | Comma-separated platform account ids (scope.account). |
| `statuses` | query | string | no | Comma-separated: acted, held, asked, confirmed, ignored, undone, failed, received, corrected, dismissed |
| `channels` | query | string | no | Comma-separated, how it was reported: platform_webhook, platform_poll, cookie_poll, health_probe, listing_discovery, app_push, email, extension, manual |
| `itemId` | query | string | no | Only events about this inventory item. |
| `listingId` | query | string | no | Only events about this platform listing. |
| `orderId` | query | string | no | Only events about this order. |
| `ruleId` | query | string | no | Only events this rule decided (a rule id, or default:<key>). |
| `ownership` | query | string | no | Comma-separated, who manages the item (crossly, imported, app_managed, other_tool, untracked). |
| `since` | query | string | no |  |
| `cursor` | query | string | no |  |
| `limit` | query | integer | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListDetectedEventEventsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.status` | string | yes | One of: `failed` \| `acted` \| `held` \| `asked` \| `confirmed` \| `ignored` \| `undone` \| `dismissed`. |
| `data.ruleId` | string | no |  |
| `data.ruleName` | string | no |  |
| `data.reports` | ListDetectedEventEventsItemReports[] | yes |  |
| `data.reports.id` | string | yes |  |
| `data.reports.channel` | string | yes | One of: `email` \| `manual` \| `extension` \| `platform_webhook` \| `platform_poll` \| `cookie_poll` \| `health_probe` \| `listing_discovery` \| `app_push`. |
| `data.reports.receivedAt` | string | yes |  |
| `data.reports.correlation` | string | yes | One of: `exact` \| `fuzzy` \| `first`. |
| `data.reports.score` | number | no |  |
| `data.reports.enriched` | string[] | no |  |
| `data.reports.contradicts` | boolean | yes |  |
| `data.guards` | ListDetectedEventEventsItemGuards[] | yes |  |
| `data.guards.guard` | string | yes | One of: `backfill` \| `self_echo` \| `stale_catch_up` \| `weak_evidence` \| `paid_order` \| `conflict`. |
| `data.guards.message` | string | yes |  |
| `data.guards.held` | ListDetectedEventEventsItemGuardsHeldItem[] | yes | Actions the guard held back (moved into an ask, or dropped). |
| `data.guards.loosen` | string | no | The rule field that loosens it; null when it never loosens. One of: `allowWeakEvidence` \| `loosen.backfill` \| `loosen.staleCatchUp`. |
| `data.plan` | ListDetectedEventEventsItemPlan[] | yes |  |
| `data.plan.action` | string | yes | One of: `ignore` \| `share` \| `relist` \| `cancel_order` \| `notify` \| `ask` \| `record_sale` \| `void_sale` \| `record_event` \| `link_to_item` \| `unlink_item` \| `import_as_item` \| `create_stub` \| `attach_history_only` \| `decrement_stock` \| `restore_stock` \| `set_stock` \| `oversell_alert` \| `sync_sibling_qty` \| `delist_siblings` \| `end_siblings` \| `relist_siblings` \| `update_siblings` \| `end_this_listing` \| `apply_remote_change` \| `revert_remote_change` \| `mark_ended` \| `record_platform_change` \| `apply_order_event` \| `accept_cancel_request` \| `decline_cancel_request` \| `mark_shipped` \| `mark_delivered` \| `record_refund` \| `restock_on_return` \| `track_with_crossly` \| `accept_offer` \| `decline_offer` \| `counter_offer` \| `send_offer_to_likers` \| `reply` \| `auto_reply_vacation` \| `leave_feedback` \| `await_confirmation` \| `fire_automation` \| `outbound_webhook` \| `confirm_job` \| `log_only`. |
| `data.plan.target` | string | yes |  |
| `data.plan.targetLabel` | string | yes |  |
| `data.plan.verb` | string | no | One of: `relist` \| `delist` \| `update` \| `ask` \| `end` \| `sync_qty` \| `leave`. |
| `data.plan.mode` | string | no | One of: `direct` \| `ask` \| `relay` \| `skip`. |
| `data.plan.subRuleIndex` | number | no |  |
| `data.actions` | ListDetectedEventEventsItemActions[] | yes |  |
| `data.actions.id` | string | yes |  |
| `data.actions.type` | string | yes | One of: `ignore` \| `share` \| `relist` \| `cancel_order` \| `notify` \| `ask` \| `record_sale` \| `void_sale` \| `record_event` \| `link_to_item` \| `unlink_item` \| `import_as_item` \| `create_stub` \| `attach_history_only` \| `decrement_stock` \| `restore_stock` \| `set_stock` \| `oversell_alert` \| `sync_sibling_qty` \| `delist_siblings` \| `end_siblings` \| `relist_siblings` \| `update_siblings` \| `end_this_listing` \| `apply_remote_change` \| `revert_remote_change` \| `mark_ended` \| `record_platform_change` \| `apply_order_event` \| `accept_cancel_request` \| `decline_cancel_request` \| `mark_shipped` \| `mark_delivered` \| `record_refund` \| `restock_on_return` \| `track_with_crossly` \| `accept_offer` \| `decline_offer` \| `counter_offer` \| `send_offer_to_likers` \| `reply` \| `auto_reply_vacation` \| `leave_feedback` \| `await_confirmation` \| `fire_automation` \| `outbound_webhook` \| `confirm_job` \| `log_only`. |
| `data.actions.targetLabel` | string | yes |  |
| `data.actions.mode` | string | no | One of: `direct` \| `ask` \| `relay` \| `skip`. |
| `data.actions.outcome` | string | yes | One of: `pending` \| `skipped` \| `failed` \| `done` \| `asked` \| `undone`. |
| `data.actions.detail` | string | no |  |
| `data.actions.reversible` | boolean | yes |  |
| `data.canConfirm` | boolean | yes |  |
| `data.canUndo` | boolean | yes |  |
| `data.candidateTitles` | object | no |  |
| `data.title` | string | no |  |
| `data.legacy` | boolean | no | A legacy event_policy_decisions row shown in History (read-only, no actions). |
| `data.dismissedAt` | string | no | Dismiss on an ask (status dismissed). |
| `data.orderId` | string | no | orders.id the event is about (1460). |
| `data.listingId` | string | no | listings.id (the master listing, not the platform row) the event is about: the event page links to it. |
| `data.createdAt` | string | yes |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "id": "string",
      "status": "failed",
      "ruleId": "string",
      "ruleName": "string",
      "reports": [
        {
          "id": "string",
          "channel": "email",
          "receivedAt": "string",
          "correlation": "exact",
          "score": 0,
          "enriched": [
            "string"
          ],
          "contradicts": true
        }
      ],
      "guards": [
        {
          "guard": "backfill",
          "message": "string",
          "held": [
            "ignore"
          ],
          "loosen": "allowWeakEvidence"
        }
      ],
      "plan": [
        {
          "action": "ignore",
          "target": "string",
          "targetLabel": "string",
          "verb": "relist",
          "mode": "direct",
          "subRuleIndex": 0
        }
      ],
      "actions": [
        {
          "id": "string",
          "type": "ignore",
          "targetLabel": "string",
          "mode": "direct",
          "outcome": "pending",
          "detail": "string",
          "reversible": true
        }
      ],
      "canConfirm": true,
      "canUndo": true,
      "candidateTitles": {},
      "title": "string",
      "legacy": true,
      "dismissedAt": "string",
      "orderId": "string",
      "listingId": "string",
      "createdAt": "string"
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

**401** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

**403** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

**404** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

**429** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

**500** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/detected-events/events" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/events', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
  },
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "GET",
    "https://crossly.net/api/v1/detected-events/events",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    },
)
data = res.json()
```

**Go**

```go
package main

import (
	"fmt"
	"io"
	"net/http"
)

func main() {
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/detected-events/events", nil)
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
	res, _ := http.DefaultClient.Do(req)
	defer res.Body.Close()
	body, _ := io.ReadAll(res.Body)
	fmt.Println(string(body))
}
```

**PHP**

```php
<?php
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/events');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'GET');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY']);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/detected-events/events')
req = Net::HTTP::Get.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
res = Net::HTTP.start(uri.hostname, uri.port, use_ssl: uri.scheme == 'https') do |http|
  http.request(req)
end
puts res.body
```

**Java**

```java
import java.net.URI;
import java.net.http.*;
import java.net.http.HttpRequest.BodyPublishers;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://crossly.net/api/v1/detected-events/events"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listdetectedeventevents](https://crossly.net/docs/ref-listdetectedeventevents). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
