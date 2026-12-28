<!-- Synced from https://crossly.net/docs/ref-createvaultmarketgradetovaultlist.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Confirm the price for the grade the unit came back with (`confirm: true`, `gradeKey` must match the unit). Pre-trade risk, the price band and the ID line apply, then one shelf ask is placed on the Crossly order book.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketgradetovaultlist](https://crossly.net/docs/ref-createvaultmarketgradetovaultlist)**, the always-current version.

## Confirm the price for the grade the unit came back with (`confirm: true`, `gradeKey` must match the unit). Pre-trade risk, the price band and the ID line apply, then one shelf ask is placed on the Crossly order book.

**`POST https://crossly.net/api/v1/vault-markets/grade-to-vault/{id}/list`** — Confirm the price for the grade the unit came back with (`confirm: true`, `gradeKey` must match the unit). Pre-trade risk, the price band and the ID line apply, then one shelf ask is placed on the Crossly order book.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `priceCents` | number | yes |  |
| `gradeKey` | string | yes |  |
| `confirm` | boolean | yes |  |

```json
{
  "priceCents": 0,
  "gradeKey": "string",
  "confirm": true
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
curl -X POST "https://crossly.net/api/v1/vault-markets/grade-to-vault/{id}/list" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"priceCents":0,"gradeKey":"string","confirm":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/grade-to-vault/{id}/list', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"priceCents":0,"gradeKey":"string","confirm":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/grade-to-vault/{id}/list",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"priceCents": 0, "gradeKey": "string", "confirm": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/grade-to-vault/{id}/list", strings.NewReader(`{"priceCents":0,"gradeKey":"string","confirm":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/grade-to-vault/{id}/list');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"priceCents":0,"gradeKey":"string","confirm":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/grade-to-vault/{id}/list')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"priceCents":0,"gradeKey":"string","confirm":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/grade-to-vault/{id}/list"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"priceCents\":0,\"gradeKey\":\"string\",\"confirm\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketgradetovaultlist](https://crossly.net/docs/ref-createvaultmarketgradetovaultlist). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
