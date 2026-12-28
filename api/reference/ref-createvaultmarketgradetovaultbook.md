<!-- Synced from https://crossly.net/docs/ref-createvaultmarketgradetovaultbook.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Book (or re-book) the grading slot of a flow still at "picked". Answers 503 naming GRADING_HUB_ADDRESS when runs are not open.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketgradetovaultbook](https://crossly.net/docs/ref-createvaultmarketgradetovaultbook)**, the always-current version.

## Book (or re-book) the grading slot of a flow still at "picked". Answers 503 naming GRADING_HUB_ADDRESS when runs are not open.

**`POST https://crossly.net/api/v1/vault-markets/grade-to-vault/{id}/book`** — Book (or re-book) the grading slot of a flow still at "picked". Answers 503 naming GRADING_HUB_ADDRESS when runs are not open.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `runId` | string | yes |  |
| `declaredValueCents` | number | no |  |
| `prescreen` | boolean | no |  |
| `missMode` | string | no | One of: `release` \| `roll_over`. |

```json
{
  "runId": "string",
  "declaredValueCents": 0,
  "prescreen": true,
  "missMode": "release"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/vault-markets/grade-to-vault`.

```json
{
  "id": "string",
  "source": "inventory",
  "step": "grading",
  "stepLabel": "string",
  "nextAction": "none",
  "title": "string",
  "imageUrl": "string",
  "inventoryItemId": "string",
  "vaultItemId": "string",
  "submissionId": "string",
  "runId": "string",
  "declaredValueCents": 0,
  "targetPriceCents": 0,
  "prescreen": true,
  "missMode": "string",
  "submission": {
    "status": "string",
    "graderSlug": "string",
    "graderName": "string",
    "tierSlug": "string",
    "inboundLabelUrl": "string",
    "inboundTracking": "string",
    "chargedCents": 0,
    "runCutoffAt": "string"
  },
  "unit": {
    "id": "string",
    "status": "string",
    "gradeKey": "string",
    "bookKey": "string"
  },
  "gradeKey": "string",
  "market": {
    "markCents": 0,
    "bestBidCents": 0,
    "notes": [
      "string"
    ]
  },
  "ask": {
    "id": "string",
    "priceCents": 0,
    "status": "string"
  },
  "listedPriceCents": 0,
  "priceConfirmedAt": "string",
  "endReason": "string",
  "endReasonText": "string",
  "lastError": "string",
  "evidence": {
    "scans": 0,
    "grades": 0,
    "verifiedGrade": true
  },
  "gates": {
    "gradingRuns": {
      "open": true,
      "missing": [
        "string"
      ]
    }
  },
  "createdAt": "string",
  "updatedAt": "string"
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
curl -X POST "https://crossly.net/api/v1/vault-markets/grade-to-vault/{id}/book" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"runId":"string","declaredValueCents":0,"prescreen":true,"missMode":"release"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/grade-to-vault/{id}/book', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"runId":"string","declaredValueCents":0,"prescreen":true,"missMode":"release"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/grade-to-vault/{id}/book",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"runId": "string", "declaredValueCents": 0, "prescreen": True, "missMode": "release"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/grade-to-vault/{id}/book", strings.NewReader(`{"runId":"string","declaredValueCents":0,"prescreen":true,"missMode":"release"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/grade-to-vault/{id}/book');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"runId":"string","declaredValueCents":0,"prescreen":true,"missMode":"release"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/grade-to-vault/{id}/book')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"runId":"string","declaredValueCents":0,"prescreen":true,"missMode":"release"}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/grade-to-vault/{id}/book"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"runId\":\"string\",\"declaredValueCents\":0,\"prescreen\":true,\"missMode\":\"release\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketgradetovaultbook](https://crossly.net/docs/ref-createvaultmarketgradetovaultbook). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
