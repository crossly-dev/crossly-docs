<!-- Synced from https://crossly.net/docs/ref-listapprovals.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Everything waiting on the seller in one queue, newest first: workflow approval steps, reprice proposals from rules that ask first, and detected events whose rule asked before acting. Each item has a `kind`. Decide one with POST /v1/approvals/{kind}/{id}/decide.

> Read this page on crossly.net: **[crossly.net/docs/ref-listapprovals](https://crossly.net/docs/ref-listapprovals)**, the always-current version.

## Everything waiting on the seller in one queue, newest first: workflow approval steps, reprice proposals from rules that ask first, and detected events whose rule asked before acting. Each item has a `kind`. Decide one with POST /v1/approvals/{kind}/{id}/decide.

**`GET https://crossly.net/api/v1/approvals`** — Everything waiting on the seller in one queue, newest first: workflow approval steps, reprice proposals from rules that ask first, and detected events whose rule asked before acting. Each item has a `kind`. Decide one with POST /v1/approvals/{kind}/{id}/decide.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `kinds` | query | string | no | Comma-separated: workflow, reprice, detected_event. Default all. |
| `state` | query | string | no | Waiting or decided. |
| `page` | query | integer | no | 1-indexed page. |
| `limit` | query | integer | no | Rows per page (1-100). |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListApprovalsItem[] | yes | The rows. |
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
curl -X GET "https://crossly.net/api/v1/approvals" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/approvals', {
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
    "https://crossly.net/api/v1/approvals",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/approvals", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/approvals');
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

uri = URI('https://crossly.net/api/v1/approvals')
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
    .uri(URI.create("https://crossly.net/api/v1/approvals"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listapprovals](https://crossly.net/docs/ref-listapprovals). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
