<!-- Synced from https://crossly.net/docs/ref-createmarketplaceadrule.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create an auto-enrol rule: platform, campaignId, filters (minDaysListed, category, priceMinCents, priceMaxCents, labels), ratePct, maxRateByMargin. It runs daily: matching live listings join the campaign behind the margin guard, and ones it enrolled that stop matching leave. Idempotency-Key supported.

> Read this page on crossly.net: **[crossly.net/docs/ref-createmarketplaceadrule](https://crossly.net/docs/ref-createmarketplaceadrule)**, the always-current version.

## Create an auto-enrol rule: platform, campaignId, filters (minDaysListed, category, priceMinCents, priceMaxCents, labels), ratePct, maxRateByMargin. It runs daily: matching live listings join the campaign behind the margin guard, and ones it enrolled that stop matching leave. Idempotency-Key supported.

**`POST https://crossly.net/api/v1/marketplace-ads/rules`** — Create an auto-enrol rule: platform, campaignId, filters (minDaysListed, category, priceMinCents, priceMaxCents, labels), ratePct, maxRateByMargin. It runs daily: matching live listings join the campaign behind the margin guard, and ones it enrolled that stop matching leave. Idempotency-Key supported.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `platform` | string | yes |  |
| `campaignId` | string | yes |  |
| `filters` | object | no |  |
| `filters.minDaysListed` | number | no |  |
| `filters.category` | string | no |  |
| `filters.priceMinCents` | number | no |  |
| `filters.priceMaxCents` | number | no |  |
| `filters.labels` | string[] | no |  |
| `ratePct` | number | no |  |
| `maxRateByMargin` | boolean | no |  |
| `enabled` | boolean | no |  |

```json
{
  "name": "string",
  "platform": "string",
  "campaignId": "string",
  "filters": {
    "minDaysListed": 0,
    "category": "string",
    "priceMinCents": 0,
    "priceMaxCents": 0,
    "labels": [
      "string"
    ]
  },
  "ratePct": 0,
  "maxRateByMargin": true,
  "enabled": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.platform` | string | yes |  |
| `data.campaignId` | string | yes |  |
| `data.campaignName` | string | no |  |
| `data.filters` | object | yes |  |
| `data.filters.minDaysListed` | number | no | Listed on the marketplace at least this many days. |
| `data.filters.category` | string | no | The master listing's category contains this text (case-insensitive). |
| `data.filters.priceMinCents` | number | no |  |
| `data.filters.priceMaxCents` | number | no |  |
| `data.filters.labels` | string[] | no | The listing carries at least one of these labels (its tags). |
| `data.ratePct` | number | no |  |
| `data.maxRateByMargin` | boolean | yes |  |
| `data.enabled` | boolean | yes |  |
| `data.lastRunAt` | string | no |  |
| `data.lastRunSummary` | object | no |  |
| `data.lastRunSummary.matched` | number | yes |  |
| `data.lastRunSummary.enrolled` | number | yes |  |
| `data.lastRunSummary.removed` | number | yes |  |
| `data.lastRunSummary.skippedMargin` | number | yes |  |
| `data.lastRunSummary.failed` | number | yes |  |
| `data.lastRunSummary.error` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "name": "string",
    "platform": "string",
    "campaignId": "string",
    "campaignName": "string",
    "filters": {
      "minDaysListed": 0,
      "category": "string",
      "priceMinCents": 0,
      "priceMaxCents": 0,
      "labels": [
        "string"
      ]
    },
    "ratePct": 0,
    "maxRateByMargin": true,
    "enabled": true,
    "lastRunAt": "string",
    "lastRunSummary": {
      "matched": 0,
      "enrolled": 0,
      "removed": 0,
      "skippedMargin": 0,
      "failed": 0,
      "error": "string"
    },
    "createdAt": "string",
    "updatedAt": "string"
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
curl -X POST "https://crossly.net/api/v1/marketplace-ads/rules" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","platform":"string","campaignId":"string","filters":{"minDaysListed":0,"category":"string","priceMinCents":0,"priceMaxCents":0,"labels":["string"]},"ratePct":0,"maxRateByMargin":true,"enabled":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/marketplace-ads/rules', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","platform":"string","campaignId":"string","filters":{"minDaysListed":0,"category":"string","priceMinCents":0,"priceMaxCents":0,"labels":["string"]},"ratePct":0,"maxRateByMargin":true,"enabled":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/marketplace-ads/rules",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "platform": "string", "campaignId": "string", "filters": {"minDaysListed": 0, "category": "string", "priceMinCents": 0, "priceMaxCents": 0, "labels": ["string"]}, "ratePct": 0, "maxRateByMargin": True, "enabled": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/marketplace-ads/rules", strings.NewReader(`{"name":"string","platform":"string","campaignId":"string","filters":{"minDaysListed":0,"category":"string","priceMinCents":0,"priceMaxCents":0,"labels":["string"]},"ratePct":0,"maxRateByMargin":true,"enabled":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/marketplace-ads/rules');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","platform":"string","campaignId":"string","filters":{"minDaysListed":0,"category":"string","priceMinCents":0,"priceMaxCents":0,"labels":["string"]},"ratePct":0,"maxRateByMargin":true,"enabled":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/marketplace-ads/rules')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","platform":"string","campaignId":"string","filters":{"minDaysListed":0,"category":"string","priceMinCents":0,"priceMaxCents":0,"labels":["string"]},"ratePct":0,"maxRateByMargin":true,"enabled":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/marketplace-ads/rules"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"platform\":\"string\",\"campaignId\":\"string\",\"filters\":{\"minDaysListed\":0,\"category\":\"string\",\"priceMinCents\":0,\"priceMaxCents\":0,\"labels\":[\"string\"]},\"ratePct\":0,\"maxRateByMargin\":true,\"enabled\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createmarketplaceadrule](https://crossly.net/docs/ref-createmarketplaceadrule). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
