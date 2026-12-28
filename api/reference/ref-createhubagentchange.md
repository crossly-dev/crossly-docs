<!-- Synced from https://crossly.net/docs/ref-createhubagentchange.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Stage a Hub write for the seller to approve instead of running it: `tool` (discount_code_create, discount_code_update, discount_code_archive, promo_rule_create, sale_create, sale_end, drop_create, drop_schedule, live_show_create, campaign_send, gift_card_issue, review_reply, brand_kit_update, wholesale_lot_create, campaigns_create, campaigns_send), `params` (path ids the tool needs), `fields` (the body its own /v1 route takes), `summary` (one line the seller reads) and `reason`. Refused (400 agent_guardrail) past the store’s agent guardrails. The seller is asked on their phone; apply it once approved.

> Read this page on crossly.net: **[crossly.net/docs/ref-createhubagentchange](https://crossly.net/docs/ref-createhubagentchange)**, the always-current version.

## Stage a Hub write for the seller to approve instead of running it: `tool` (discount_code_create, discount_code_update, discount_code_archive, promo_rule_create, sale_create, sale_end, drop_create, drop_schedule, live_show_create, campaign_send, gift_card_issue, review_reply, brand_kit_update, wholesale_lot_create, campaigns_create, campaigns_send), `params` (path ids the tool needs), `fields` (the body its own /v1 route takes), `summary` (one line the seller reads) and `reason`. Refused (400 agent_guardrail) past the store’s agent guardrails. The seller is asked on their phone; apply it once approved.

**`POST https://crossly.net/api/v1/hub/agent-changes`** — Stage a Hub write for the seller to approve instead of running it: `tool` (discount_code_create, discount_code_update, discount_code_archive, promo_rule_create, sale_create, sale_end, drop_create, drop_schedule, live_show_create, campaign_send, gift_card_issue, review_reply, brand_kit_update, wholesale_lot_create, campaigns_create, campaigns_send), `params` (path ids the tool needs), `fields` (the body its own /v1 route takes), `summary` (one line the seller reads) and `reason`. Refused (400 agent_guardrail) past the store’s agent guardrails. The seller is asked on their phone; apply it once approved.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `tool` | string | yes | One of: `discount_code_create` \| `discount_code_update` \| `discount_code_archive` \| `promo_rule_create` \| `sale_create` \| `sale_end` \| `drop_create` \| `drop_schedule` \| `live_show_create` \| `campaign_send` \| `gift_card_issue` \| `review_reply` \| `brand_kit_update` \| `wholesale_lot_create` \| `campaigns_create` \| `campaigns_send`. |
| `summary` | string | yes |  |
| `params` | object | no | Path parameters the tool needs (id, templateId, saleEventId). |
| `fields` | object | no | The body of the change: the same fields the tool's direct /v1 route takes. |
| `reason` | string | no |  |

```json
{
  "tool": "discount_code_create",
  "summary": "string",
  "params": {},
  "fields": {},
  "reason": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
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

```json
{
  "data": {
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
curl -X POST "https://crossly.net/api/v1/hub/agent-changes" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"tool":"discount_code_create","summary":"string","params":{},"fields":{},"reason":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/hub/agent-changes', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"tool":"discount_code_create","summary":"string","params":{},"fields":{},"reason":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/hub/agent-changes",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"tool": "discount_code_create", "summary": "string", "params": {}, "fields": {}, "reason": "string"},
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
	"strings"
)

func main() {
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/hub/agent-changes", strings.NewReader(`{"tool":"discount_code_create","summary":"string","params":{},"fields":{},"reason":"string"}`))
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
	req.Header.Set("Content-Type", "application/json")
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
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"tool":"discount_code_create","summary":"string","params":{},"fields":{},"reason":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/hub/agent-changes')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"tool":"discount_code_create","summary":"string","params":{},"fields":{},"reason":"string"}'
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
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"tool\":\"discount_code_create\",\"summary\":\"string\",\"params\":{},\"fields\":{},\"reason\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createhubagentchange](https://crossly.net/docs/ref-createhubagentchange). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
