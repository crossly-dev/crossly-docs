<!-- Synced from https://crossly.net/docs/ref-listhubagentchanges.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The store’s agent changes, newest first: `status` open (pending + approved, default) | all | pending | approved | rejected | applied | failed | cancelled | expired; `page`, `pageSize` (≤ 100). This is the Hub’s attention queue for agents.

> Read this page on crossly.net: **[crossly.net/docs/ref-listhubagentchanges](https://crossly.net/docs/ref-listhubagentchanges)**, the always-current version.

## The store’s agent changes, newest first: `status` open (pending + approved, default) | all | pending | approved | rejected | applied | failed | cancelled | expired; `page`, `pageSize` (≤ 100). This is the Hub’s attention queue for agents.

**`GET https://crossly.net/api/v1/hub/agent-changes`** — The store’s agent changes, newest first: `status` open (pending + approved, default) | all | pending | approved | rejected | applied | failed | cancelled | expired; `page`, `pageSize` (≤ 100). This is the Hub’s attention queue for agents.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `status` | query | string | no | open = pending + approved (default), all, or one status. |
| `page` | query | number | no |  |
| `pageSize` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListHubAgentChangesItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.storefrontId` | string | no |  |
| `data.tool` | string | yes | One of: `discount_code_create` \| `discount_code_update` \| `discount_code_archive` \| `promo_rule_create` \| `sale_create` \| `sale_end` \| `drop_create` \| `drop_schedule` \| `live_show_create` \| `campaign_send` \| `gift_card_issue` \| `review_reply` \| `brand_kit_update` \| `wholesale_lot_create` \| `campaigns_create` \| `campaigns_send`. |
| `data.toolLabel` | string | yes |  |
| `data.summary` | string | yes | What the agent says it does, one line ("20% off winter coats for the weekend"). |
| `data.reason` | string | no | Why, in the agent's words (optional). |
| `data.target` | string | yes | The /v1 call it runs when applied: `POST /api/v1/discount-codes`. |
| `data.diff` | ListHubAgentChangesItemDiff[] | yes |  |
| `data.diff.field` | string | yes |  |
| `data.diff.to` | string | yes |  |
| `data.agent` | object | yes |  |
| `data.agent.label` | string | yes | The token's public prefix ("crossly_pat_a3b1…"), or the OAuth app id for an app token. |
| `data.agent.patId` | string | no |  |
| `data.agent.oauthAppId` | string | no |  |
| `data.agent.actorUserId` | string | no | A teammate's token acting in the owner's account: the teammate. |
| `data.status` | string | yes | One of: `expired` \| `pending` \| `cancelled` \| `failed` \| `approved` \| `rejected` \| `applied`. |
| `data.decidedAt` | string | no |  |
| `data.decidedVia` | string | no |  |
| `data.note` | string | no |  |
| `data.appliedAt` | string | no |  |
| `data.error` | string | no |  |
| `data.expiresAt` | string | yes |  |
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
      "storefrontId": "string",
      "tool": "discount_code_create",
      "toolLabel": "string",
      "summary": "string",
      "reason": "string",
      "target": "string",
      "diff": [
        {
          "field": "string",
          "to": "string"
        }
      ],
      "agent": {
        "label": "string",
        "patId": "string",
        "oauthAppId": "string",
        "actorUserId": "string"
      },
      "status": "expired",
      "decidedAt": "string",
      "decidedVia": "string",
      "note": "string",
      "appliedAt": "string",
      "error": "string",
      "expiresAt": "string",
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
curl -X GET "https://crossly.net/api/v1/hub/agent-changes" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/hub/agent-changes', {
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
    "https://crossly.net/api/v1/hub/agent-changes",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/hub/agent-changes", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/hub/agent-changes');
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

uri = URI('https://crossly.net/api/v1/hub/agent-changes')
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
    .uri(URI.create("https://crossly.net/api/v1/hub/agent-changes"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listhubagentchanges](https://crossly.net/docs/ref-listhubagentchanges). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
