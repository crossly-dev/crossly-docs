<!-- Synced from https://crossly.net/docs/ref-createapprovaldecide.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Approve or reject one item of the Waiting-for-you queue (GET /v1/approvals): a workflow approval resumes its run, a reprice proposal applies or is skipped, a detected-event ask is confirmed or dismissed. 409 when it was already decided.

> Read this page on crossly.net: **[crossly.net/docs/ref-createapprovaldecide](https://crossly.net/docs/ref-createapprovaldecide)**, the always-current version.

## Approve or reject one item of the Waiting-for-you queue (GET /v1/approvals): a workflow approval resumes its run, a reprice proposal applies or is skipped, a detected-event ask is confirmed or dismissed. 409 when it was already decided.

**`POST https://crossly.net/api/v1/approvals/{kind}/{id}/decide`** — Approve or reject one item of the Waiting-for-you queue (GET /v1/approvals): a workflow approval resumes its run, a reprice proposal applies or is skipped, a detected-event ask is confirmed or dismissed. 409 when it was already decided.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `kind` | path | string | yes | The item kind from GET /v1/approvals. |
| `id` | path | string | yes | The item id from GET /v1/approvals. |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `decision` | string | yes | approved (or approve) goes ahead; rejected (or reject) does not. One of: `approved` \| `rejected` \| `approve` \| `reject`. |
| `note` | string | no | Optional note: kept with a workflow decision, the reason of a dismissed detected event. |
| `itemId` | string | no | detected_event + approved only: the inventory item the ask is about. |

```json
{
  "decision": "approved",
  "note": "string",
  "itemId": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.title` | string | yes |  |
| `data.body` | string | no |  |
| `data.subject` | object | yes |  |
| `data.subject.listingId` | string | no |  |
| `data.subject.orderId` | string | no |  |
| `data.subject.itemId` | string | no |  |
| `data.subject.platform` | string | no |  |
| `data.proposed` | object | no |  |
| `data.proposed.summary` | string | yes | One plain line: "$18.00 → $16.50 on ebay", "Delist on depop · Mark sold". |
| `data.proposed.fromCents` | number | no |  |
| `data.proposed.toCents` | number | no |  |
| `data.state` | string | yes | One of: `pending` \| `decided`. |
| `data.outcome` | string | no | Null while pending. One of: `expired` \| `approved` \| `rejected`. |
| `data.sourceStatus` | string | yes | The source's own status word (pending, approved, skipped, asked, dismissed, …). |
| `data.createdAt` | string | yes |  |
| `data.decidedAt` | string | no |  |
| `data.expiresAt` | string | no | When it stops being decidable (a workflow timeout, a reprice proposal's 3-day TTL); null = never on its own. |
| `data.href` | string | yes | The web path that opens it in the queue (the push / email deep link). |
| `data.kind` | string | yes |  |
| `data.workflow` | object | no |  |
| `data.workflow.id` | string | yes |  |
| `data.workflow.runId` | string | yes |  |
| `data.workflow.workflowId` | string | yes |  |
| `data.workflow.workflowName` | string | no |  |
| `data.workflow.nodeId` | string | yes |  |
| `data.workflow.title` | string | yes |  |
| `data.workflow.body` | string | no |  |
| `data.workflow.items` | ListWorkflowApprovalsItemItems[] | yes |  |
| `data.workflow.status` | string | yes | One of: `expired` \| `pending` \| `approved` \| `rejected`. |
| `data.workflow.decidedAt` | string | no |  |
| `data.workflow.decidedVia` | string | no |  |
| `data.workflow.note` | string | no |  |
| `data.workflow.timeoutAt` | string | no |  |
| `data.workflow.createdAt` | string | yes |  |
| `data.reprice` | object | no |  |
| `data.reprice.platform` | string | no |  |
| `data.reprice.strategy` | string | yes |  |
| `data.reprice.reason` | string | yes |  |
| `data.reprice.oldPriceCents` | number | no |  |
| `data.reprice.newPriceCents` | number | no |  |
| `data.reprice.floorCents` | number | no |  |
| `data.reprice.ruleId` | string | no |  |
| `data.detectedEvent` | object | no |  |
| `data.detectedEvent.eventKind` | string | yes |  |
| `data.detectedEvent.platform` | string | no |  |
| `data.detectedEvent.ruleId` | string | no |  |
| `data.detectedEvent.ruleName` | string | no |  |
| `data.detectedEvent.steps` | CreateApprovalDecideResponseDataOneOf2DetectedEventSteps[] | yes |  |
| `data.detectedEvent.canConfirm` | boolean | yes |  |

```json
{
  "data": {
    "id": "string",
    "title": "string",
    "body": "string",
    "subject": {
      "listingId": "string",
      "orderId": "string",
      "itemId": "string",
      "platform": "string"
    },
    "proposed": {
      "summary": "string",
      "fromCents": 0,
      "toCents": 0
    },
    "state": "pending",
    "outcome": "expired",
    "sourceStatus": "string",
    "createdAt": "string",
    "decidedAt": "string",
    "expiresAt": "string",
    "href": "string",
    "kind": "string",
    "workflow": {
      "id": "string",
      "runId": "string",
      "workflowId": "string",
      "workflowName": "string",
      "nodeId": "string",
      "title": "string",
      "body": "string",
      "items": [
        {
          "json": {},
          "pairedItem": 0
        }
      ],
      "status": "expired",
      "decidedAt": "string",
      "decidedVia": "string",
      "note": "string",
      "timeoutAt": "string",
      "createdAt": "string"
    },
    "reprice": {
      "platform": "string",
      "strategy": "string",
      "reason": "string",
      "oldPriceCents": 0,
      "newPriceCents": 0,
      "floorCents": 0,
      "ruleId": "string"
    },
    "detectedEvent": {
      "eventKind": "string",
      "platform": "string",
      "ruleId": "string",
      "ruleName": "string",
      "steps": [
        {
          "action": "string",
          "targetLabel": "string"
        }
      ],
      "canConfirm": true
    }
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
curl -X POST "https://crossly.net/api/v1/approvals/{kind}/{id}/decide" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"decision":"approved","note":"string","itemId":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/approvals/{kind}/{id}/decide', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"decision":"approved","note":"string","itemId":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/approvals/{kind}/{id}/decide",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"decision": "approved", "note": "string", "itemId": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/approvals/{kind}/{id}/decide", strings.NewReader(`{"decision":"approved","note":"string","itemId":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/approvals/{kind}/{id}/decide');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"decision":"approved","note":"string","itemId":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/approvals/{kind}/{id}/decide')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"decision":"approved","note":"string","itemId":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/approvals/{kind}/{id}/decide"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"decision\":\"approved\",\"note\":\"string\",\"itemId\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createapprovaldecide](https://crossly.net/docs/ref-createapprovaldecide). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
