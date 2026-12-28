<!-- Synced from https://crossly.net/docs/ref-createhubagentchangeapply.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Run an APPROVED agent change: its /v1 route runs now with this token (only the token that staged it). `statusCode` and `response` are that route’s answer; a 4xx marks the change failed, a 5xx leaves it approved to try again. 409 agent_change_state while it is not approved.

> Read this page on crossly.net: **[crossly.net/docs/ref-createhubagentchangeapply](https://crossly.net/docs/ref-createhubagentchangeapply)**, the always-current version.

## Run an APPROVED agent change: its /v1 route runs now with this token (only the token that staged it). `statusCode` and `response` are that route’s answer; a 4xx marks the change failed, a 5xx leaves it approved to try again. 409 agent_change_state while it is not approved.

**`POST https://crossly.net/api/v1/hub/agent-changes/{id}/apply`** — Run an APPROVED agent change: its /v1 route runs now with this token (only the token that staged it). `statusCode` and `response` are that route’s answer; a 4xx marks the change failed, a 5xx leaves it approved to try again. 409 agent_change_state while it is not approved.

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
| `data` | object | yes |  |
| `data.change` | object | yes |  |
| `data.change.id` | string | yes |  |
| `data.change.storefrontId` | string | no |  |
| `data.change.tool` | string | yes | One of: `discount_code_create` \| `discount_code_update` \| `discount_code_archive` \| `promo_rule_create` \| `sale_create` \| `sale_end` \| `drop_create` \| `drop_schedule` \| `live_show_create` \| `campaign_send` \| `gift_card_issue` \| `review_reply` \| `brand_kit_update` \| `wholesale_lot_create` \| `campaigns_create` \| `campaigns_send`. |
| `data.change.toolLabel` | string | yes |  |
| `data.change.summary` | string | yes | What the agent says it does, one line ("20% off winter coats for the weekend"). |
| `data.change.reason` | string | no | Why, in the agent's words (optional). |
| `data.change.target` | string | yes | The /v1 call it runs when applied: `POST /api/v1/discount-codes`. |
| `data.change.diff` | ListHubAgentChangesItemDiff[] | yes |  |
| `data.change.agent` | object | yes |  |
| `data.change.status` | string | yes | One of: `expired` \| `pending` \| `cancelled` \| `failed` \| `approved` \| `rejected` \| `applied`. |
| `data.change.decidedAt` | string | no |  |
| `data.change.decidedVia` | string | no |  |
| `data.change.note` | string | no |  |
| `data.change.appliedAt` | string | no |  |
| `data.change.error` | string | no |  |
| `data.change.expiresAt` | string | yes |  |
| `data.change.createdAt` | string | yes |  |
| `data.statusCode` | number | yes |  |

```json
{
  "data": {
    "change": {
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
    },
    "statusCode": 0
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
curl -X POST "https://crossly.net/api/v1/hub/agent-changes/{id}/apply" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/hub/agent-changes/{id}/apply', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/hub/agent-changes/{id}/apply",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/hub/agent-changes/{id}/apply", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/hub/agent-changes/{id}/apply');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/hub/agent-changes/{id}/apply')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/hub/agent-changes/{id}/apply"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createhubagentchangeapply](https://crossly.net/docs/ref-createhubagentchangeapply). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
