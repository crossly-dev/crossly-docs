<!-- Synced from https://crossly.net/docs/ref-getactionlog.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One Activity Log event by id, with `view` including its steps and, for bulk jobs, its children.

> Read this page on crossly.net: **[crossly.net/docs/ref-getactionlog](https://crossly.net/docs/ref-getactionlog)**, the always-current version.

## One Activity Log event by id, with `view` including its steps and, for bulk jobs, its children.

**`GET https://crossly.net/api/v1/action-log/{id}`** — One Activity Log event by id, with `view` including its steps and, for bulk jobs, its children.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes | The Crossly event id (Watchtower `idempotency_key` / `metadata.crossly_event_id`). |
| `correlationId` | string | yes |  |
| `userId` | string | no | The account (seller or team owner) whose log holds the event. |
| `actorUserId` | string | no | Who acted when it was a person; null for rules, jobs and the system. |
| `actorDisplayName` | string | no |  |
| `actorType` | string | no | The cause class (D4): person, rule, sale, bulk, schedule, app, system; or Watchtower's own type word. |
| `oauthAppId` | string | no |  |
| `source` | string | yes |  |
| `category` | string | yes |  |
| `action` | string | yes |  |
| `platform` | string | no |  |
| `track` | string | no |  |
| `accountSlot` | number | no |  |
| `targetType` | string | no | The event's subject (Watchtower `targets[0]`), when it has one. |
| `targetId` | string | no |  |
| `status` | string | yes |  |
| `httpStatus` | number | no |  |
| `errorClass` | string | no |  |
| `errorMessage` | string | no |  |
| `latencyMs` | number | no |  |
| `visibility` | string | yes | One of: `seller` \| `internal`. |
| `parentEventId` | string | no | The bulk job or rule run this event is part of (D10). |
| `detail` | object | no | The typed per-action detail (ActivityDetailV1), native fields mapped back in. Null on events written before it. |
| `detail.detail_v` | number | yes |  |
| `detail.subject` | object | no |  |
| `detail.subject.title` | string | yes |  |
| `detail.subject.thumbUrl` | string | no |  |
| `detail.subject.listingId` | string | no |  |
| `detail.subject.inventoryItemId` | string | no |  |
| `detail.subject.orderId` | string | no |  |
| `detail.subject.saleId` | string | no |  |
| `detail.initiatedBy` | object | no |  |
| `detail.initiatedBy.kind` | string | yes | One of: `app` \| `person` \| `rule` \| `sale` \| `bulk` \| `schedule` \| `system`. |
| `detail.initiatedBy.id` | string | no | person: user id; rule: automation rule id; sale: sale id; bulk: bulk job id; app: OAuth app id. |
| `detail.initiatedBy.name` | string | no | Display name: the person's name, the rule's name ("Weekly drop"), the app's name. |
| `detail.parentEventId` | string | no | The bulk job / rule run event this one is part of (D10). |
| `detail.visibility` | string | no | One of: `seller` \| `internal`. |
| `detail.changes` | ListActionLogItemDetailChanges[] | no | Old → new values (≤ 20 in detail; Watchtower allows 50). |
| `detail.changes.field` | string | yes |  |
| `detail.currency` | string | no | Currency for money-like change values (price, cost) and bare-number money fields. Default USD. |
| `debug` | object | no | Free-form summaries for support (`metadata.debug`; request/result summaries on older events). Not for display. |
| `metadata` | object | no | Legacy free-form metadata of events written before `detail` existed. |
| `coalescedCount` | number | no | Watchtower `coalesced.count` on a coalesced summary event (D10). |
| `createdAt` | string | yes |  |
| `finishedAt` | string | no |  |
| `view` | object | yes | The rendered event: what every client shows. |
| `view.key` | string | yes | Canonical registry key (`listing.delist`), or `unknown.<category>.<action>` for an unregistered action. |
| `view.area` | string | yes | One of: `settings` \| `listings` \| `automations` \| `billing` \| `business` \| `internal` \| `inventory` \| `orders` \| `shipping` \| `messages` \| `connections` \| `account` \| `emails` \| `shopping` \| `trading` \| `worlds` \| `wallet`. |
| `view.areaLabel` | string | yes |  |
| `view.title` | string | yes | Status-aware, without the item ("Delisted from Mercari", "Couldn't list on eBay"). |
| `view.subtitle` | string | no | The item title, when the event has one. |
| `view.thumbUrl` | string | no |  |
| `view.subjectLink` | object | no | Where the item lives in the app (listing editor, order page, ...). |
| `view.subjectLink.href` | string | yes |  |
| `view.subjectLink.label` | string | yes |  |
| `view.subjectLink.external` | boolean | yes |  |
| `view.sentence` | string | yes | One full sentence with the item ("Delisted Nike Air Max 90 from Mercari because it sold on eBay"). |
| `view.status` | string | yes | One of: `partial` \| `pending` \| `success` \| `failure` \| `skipped`. |
| `view.statusLabel` | string | yes | One of: `Done` \| `Running` \| `Partly done` \| `Failed` \| `Skipped`. |
| `view.tone` | string | yes | One of: `warning` \| `info` \| `success` \| `neutral` \| `danger`. |
| `view.icon` | string | yes | Watchtower/lucide-style icon name (`[a-z0-9-]`, ≤ 32). |
| `view.platform` | object | no |  |
| `view.platform.id` | string | yes |  |
| `view.platform.name` | string | yes |  |
| `view.platform.account` | string | no |  |
| `view.by` | object | yes | "You", "Sam (team member)", "Rule “Weekly drop”", "Crossly, automatically". |
| `view.by.label` | string | yes |  |
| `view.by.kind` | string | yes | One of: `unknown` \| `app` \| `person` \| `rule` \| `sale` \| `bulk` \| `schedule` \| `system`. |
| `view.at` | string | yes | ISO time the action happened (clients format it in the viewer's zone). |
| `view.fields` | ListActionLogItemViewFields[] | yes |  |
| `view.fields.label` | string | yes |  |
| `view.failure` | object | no |  |
| `view.failure.headline` | string | yes |  |
| `view.failure.advice` | string | no |  |
| `view.failure.cta` | object | no |  |
| `view.steps` | ListActionLogItemViewSteps[] | no |  |
| `view.steps.label` | string | yes |  |
| `view.steps.ok` | boolean | yes |  |
| `view.steps.reason` | string | no |  |
| `view.children` | object | no |  |
| `view.children.count` | number | yes |  |
| `view.children.sample` | object[] | yes |  |
| `view.children.href` | string | no |  |
| `view.notes` | string[] | no | Muted notes under the details ("Some details for this action weren't kept."). |
| `view.technical` | ListActionLogItemViewTechnical[] | yes | Behind "Technical details (for support)": ids, codes, hosts, latency. |
| `view.technical.label` | string | yes |  |
| `view.technical.value` | string | yes |  |
| `view.internal` | boolean | yes | Support-only event (D9): clients hide it; the viewer session pre-filter keeps it out of seller reads. |

```json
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
curl -X GET "https://crossly.net/api/v1/action-log/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/action-log/{id}', {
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
    "https://crossly.net/api/v1/action-log/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/action-log/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/action-log/{id}');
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

uri = URI('https://crossly.net/api/v1/action-log/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/action-log/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getactionlog](https://crossly.net/docs/ref-getactionlog). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
