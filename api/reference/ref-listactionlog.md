<!-- Synced from https://crossly.net/docs/ref-listactionlog.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# List Activity Log events, newest first. Each event carries `view` (title, sentence, fields, failure advice, who did it) and typed `detail`. Page with `cursor`; `pagination.total` counts matches.

> Read this page on crossly.net: **[crossly.net/docs/ref-listactionlog](https://crossly.net/docs/ref-listactionlog)**, the always-current version.

## List Activity Log events, newest first. Each event carries `view` (title, sentence, fields, failure advice, who did it) and typed `detail`. Page with `cursor`; `pagination.total` counts matches.

**`GET https://crossly.net/api/v1/action-log`** — List Activity Log events, newest first. Each event carries `view` (title, sentence, fields, failure advice, who did it) and typed `detail`. Page with `cursor`; `pagination.total` counts matches.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `platform` | query | string | no | Platform id (`ebay`, `poshmark`, ...). |
| `action` | query | string | no | A canonical action key (`listing.delist`, see the public action catalog) or a legacy action word. |
| `category` | query | string | no |  |
| `area` | query | string | no | A seller area: every action of that area (the grouped filter of the dashboard). |
| `status` | query | string | no |  |
| `source` | query | string | no |  |
| `targetType` | query | string | no | With targetId: events about that object (any of their targets). |
| `targetId` | query | string | no |  |
| `actorUserId` | query | string | no | Only what one team member did. |
| `q` | query | string | no | A search in the activity query language (`action:listing.* -outcome:failure "free text"`), ANDed with the other filters. POST /api/v1/action-log/search/translate turns a question in words into one. |
| `since` | query | string | no | Inclusive lower bound on when the action happened. |
| `until` | query | string | no | Exclusive upper bound. |
| `at` | query | string | no | Jump to a time: the page starts at the newest event at or before it. |
| `cursor` | query | string | no | `pagination.nextCursor` of the previous page. |
| `limit` | query | integer | no |  |
| `offset` | query | integer | no | Deprecated: use cursor. offset + limit may reach at most 1000 events. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListActionLogItem[] | yes | The rows. |
| `data.id` | string | yes | The Crossly event id (Watchtower `idempotency_key` / `metadata.crossly_event_id`). |
| `data.correlationId` | string | yes |  |
| `data.userId` | string | no | The account (seller or team owner) whose log holds the event. |
| `data.actorUserId` | string | no | Who acted when it was a person; null for rules, jobs and the system. |
| `data.actorDisplayName` | string | no |  |
| `data.actorType` | string | no | The cause class (D4): person, rule, sale, bulk, schedule, app, system; or Watchtower's own type word. |
| `data.oauthAppId` | string | no |  |
| `data.source` | string | yes |  |
| `data.category` | string | yes |  |
| `data.action` | string | yes |  |
| `data.platform` | string | no |  |
| `data.track` | string | no |  |
| `data.accountSlot` | number | no |  |
| `data.targetType` | string | no | The event's subject (Watchtower `targets[0]`), when it has one. |
| `data.targetId` | string | no |  |
| `data.status` | string | yes |  |
| `data.httpStatus` | number | no |  |
| `data.errorClass` | string | no |  |
| `data.errorMessage` | string | no |  |
| `data.latencyMs` | number | no |  |
| `data.visibility` | string | yes | One of: `seller` \| `internal`. |
| `data.parentEventId` | string | no | The bulk job or rule run this event is part of (D10). |
| `data.detail` | object | no | The typed per-action detail (ActivityDetailV1), native fields mapped back in. Null on events written before it. |
| `data.detail.detail_v` | number | yes |  |
| `data.detail.subject` | object | no |  |
| `data.detail.initiatedBy` | object | no |  |
| `data.detail.parentEventId` | string | no | The bulk job / rule run event this one is part of (D10). |
| `data.detail.visibility` | string | no | One of: `seller` \| `internal`. |
| `data.detail.changes` | ListActionLogItemDetailChanges[] | no | Old → new values (≤ 20 in detail; Watchtower allows 50). |
| `data.detail.currency` | string | no | Currency for money-like change values (price, cost) and bare-number money fields. Default USD. |
| `data.debug` | object | no | Free-form summaries for support (`metadata.debug`; request/result summaries on older events). Not for display. |
| `data.metadata` | object | no | Legacy free-form metadata of events written before `detail` existed. |
| `data.coalescedCount` | number | no | Watchtower `coalesced.count` on a coalesced summary event (D10). |
| `data.createdAt` | string | yes |  |
| `data.finishedAt` | string | no |  |
| `data.view` | object | yes | The rendered event: what every client shows. |
| `data.view.key` | string | yes | Canonical registry key (`listing.delist`), or `unknown.<category>.<action>` for an unregistered action. |
| `data.view.area` | string | yes | One of: `settings` \| `listings` \| `automations` \| `billing` \| `business` \| `internal` \| `inventory` \| `orders` \| `shipping` \| `messages` \| `connections` \| `account` \| `emails` \| `shopping` \| `trading` \| `worlds` \| `wallet`. |
| `data.view.areaLabel` | string | yes |  |
| `data.view.title` | string | yes | Status-aware, without the item ("Delisted from Mercari", "Couldn't list on eBay"). |
| `data.view.subtitle` | string | no | The item title, when the event has one. |
| `data.view.thumbUrl` | string | no |  |
| `data.view.subjectLink` | object | no | Where the item lives in the app (listing editor, order page, ...). |
| `data.view.sentence` | string | yes | One full sentence with the item ("Delisted Nike Air Max 90 from Mercari because it sold on eBay"). |
| `data.view.status` | string | yes | One of: `partial` \| `pending` \| `success` \| `failure` \| `skipped`. |
| `data.view.statusLabel` | string | yes | One of: `Done` \| `Running` \| `Partly done` \| `Failed` \| `Skipped`. |
| `data.view.tone` | string | yes | One of: `warning` \| `info` \| `success` \| `neutral` \| `danger`. |
| `data.view.icon` | string | yes | Watchtower/lucide-style icon name (`[a-z0-9-]`, ≤ 32). |
| `data.view.platform` | object | no |  |
| `data.view.by` | object | yes | "You", "Sam (team member)", "Rule “Weekly drop”", "Crossly, automatically". |
| `data.view.at` | string | yes | ISO time the action happened (clients format it in the viewer's zone). |
| `data.view.fields` | ListActionLogItemViewFields[] | yes |  |
| `data.view.failure` | object | no |  |
| `data.view.steps` | ListActionLogItemViewSteps[] | no |  |
| `data.view.children` | object | no |  |
| `data.view.notes` | string[] | no | Muted notes under the details ("Some details for this action weren't kept."). |
| `data.view.technical` | ListActionLogItemViewTechnical[] | yes | Behind "Technical details (for support)": ids, codes, hosts, latency. |
| `data.view.internal` | boolean | yes | Support-only event (D9): clients hide it; the viewer session pre-filter keeps it out of seller reads. |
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
      "correlationId": "string",
      "userId": "string",
      "actorUserId": "string",
      "actorDisplayName": "string",
      "actorType": "string",
      "oauthAppId": "string",
      "source": "string",
      "category": "string",
      "action": "string",
      "platform": "string",
      "track": "string",
      "accountSlot": 0,
      "targetType": "string",
      "targetId": "string",
      "status": "string",
      "httpStatus": 0,
      "errorClass": "string",
      "errorMessage": "string",
      "latencyMs": 0,
      "visibility": "seller",
      "parentEventId": "string",
      "detail": {
        "detail_v": 0,
        "subject": {
          "title": "string",
          "thumbUrl": "string",
          "listingId": "string",
          "inventoryItemId": "string",
          "orderId": "string",
          "saleId": "string"
        },
        "initiatedBy": {
          "kind": "app",
          "id": "string",
          "name": "string"
        },
        "parentEventId": "string",
        "visibility": "seller",
        "changes": [
          {
            "field": "string"
          }
        ],
        "currency": "string"
      },
      "debug": {},
      "metadata": {},
      "coalescedCount": 0,
      "createdAt": "2024-01-01T00:00:00Z",
      "finishedAt": "2024-01-01T00:00:00Z",
      "view": {
        "key": "string",
        "area": "settings",
        "areaLabel": "string",
        "title": "string",
        "subtitle": "string",
        "thumbUrl": "string",
        "subjectLink": {
          "href": "string",
          "label": "string",
          "external": true
        },
        "sentence": "string",
        "status": "partial",
        "statusLabel": "Done",
        "tone": "warning",
        "icon": "string",
        "platform": {
          "id": "string",
          "name": "string",
          "account": "string"
        },
        "by": {
          "label": "string",
          "kind": "unknown"
        },
        "at": "string",
        "fields": [
          {
            "label": "string"
          }
        ],
        "failure": {
          "headline": "string",
          "advice": "string",
          "cta": {
            "kind": "upgrade",
            "label": "string",
            "href": "string"
          }
        },
        "steps": [
          {
            "label": "string",
            "ok": true,
            "reason": "string"
          }
        ],
        "children": {
          "count": 0,
          "sample": [
            {}
          ],
          "href": "string"
        },
        "notes": [
          "string"
        ],
        "technical": [
          {
            "label": "string",
            "value": "string"
          }
        ],
        "internal": true
      }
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
curl -X GET "https://crossly.net/api/v1/action-log" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/action-log', {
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
    "https://crossly.net/api/v1/action-log",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/action-log", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/action-log');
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

uri = URI('https://crossly.net/api/v1/action-log')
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
    .uri(URI.create("https://crossly.net/api/v1/action-log"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listactionlog](https://crossly.net/docs/ref-listactionlog). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
