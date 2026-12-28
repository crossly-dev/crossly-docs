<!-- Synced from https://crossly.net/docs/ref-getproductionearning.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your CBX earnings from physical production (royalties + balance + lines).

> Read this page on crossly.net: **[crossly.net/docs/ref-getproductionearning](https://crossly.net/docs/ref-getproductionearning)**, the always-current version.

## Your CBX earnings from physical production (royalties + balance + lines).

**`GET https://crossly.net/api/v1/production/earnings`** — Your CBX earnings from physical production (royalties + balance + lines).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `earnings` | object | yes |  |
| `earnings.decimals` | number | yes | CBX token decimals — the web layer formats base units against this. |
| `earnings.balanceBaseUnits` | string | yes | Current total CBX balance (earned + granted), base units as a string. |
| `earnings.royaltyTotalBaseUnits` | string | yes | Lifetime production royalties paid to this designer, base units as a string. |
| `earnings.royaltyCount` | number | yes | How many royalty credits have been paid. |
| `earnings.recent` | GetProductionEarningResponseEarningsRecent[] | yes | Most recent production royalty credits. |
| `earnings.recent.id` | string | yes |  |
| `earnings.recent.deltaBaseUnits` | string | yes |  |
| `earnings.recent.memo` | string | no |  |
| `earnings.recent.unitId` | string | no |  |
| `earnings.recent.createdAt` | string | yes |  |
| `earnings.lines` | GetProductionEarningResponseEarningsLines[] | yes | The production lines these royalties came from (candidate + run + inventory). |
| `earnings.lines.inventory` | object | yes |  |
| `earnings.lines.id` | string | yes |  |
| `earnings.lines.cosmeticId` | string | yes |  |
| `earnings.lines.cosmeticName` | string | yes |  |
| `earnings.lines.previewImageUrl` | string | no |  |
| `earnings.lines.status` | string | yes |  |
| `earnings.lines.editionSize` | number | no |  |
| `earnings.lines.unitCostCents` | number | no |  |
| `earnings.lines.runCostCents` | number | no |  |
| `earnings.lines.retailPriceCents` | number | no |  |
| `earnings.lines.designerRoyaltyBps` | number | yes |  |
| `earnings.lines.holderPriority` | boolean | yes |  |
| `earnings.lines.holderPriceCents` | number | no |  |
| `earnings.lines.designBrief` | object | no |  |
| `earnings.lines.fundingAtEligibleCents` | number | yes |  |
| `earnings.lines.greenlitAt` | string | no |  |
| `earnings.lines.completedAt` | string | no |  |
| `earnings.lines.createdAt` | string | yes |  |

```json
{
  "earnings": {
    "decimals": 0,
    "balanceBaseUnits": "string",
    "royaltyTotalBaseUnits": "string",
    "royaltyCount": 0,
    "recent": [
      {
        "id": "string",
        "deltaBaseUnits": "string",
        "memo": "string",
        "unitId": "string",
        "createdAt": "string"
      }
    ],
    "lines": [
      {
        "inventory": {},
        "id": "string",
        "cosmeticId": "string",
        "cosmeticName": "string",
        "previewImageUrl": "string",
        "status": "string",
        "editionSize": 0,
        "unitCostCents": 0,
        "runCostCents": 0,
        "retailPriceCents": 0,
        "designerRoyaltyBps": 0,
        "holderPriority": true,
        "holderPriceCents": 0,
        "designBrief": {},
        "fundingAtEligibleCents": 0,
        "greenlitAt": "2024-01-01T00:00:00Z",
        "completedAt": "2024-01-01T00:00:00Z",
        "createdAt": "2024-01-01T00:00:00Z"
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/production/earnings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/production/earnings', {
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
    "https://crossly.net/api/v1/production/earnings",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/production/earnings", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/production/earnings');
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

uri = URI('https://crossly.net/api/v1/production/earnings')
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
    .uri(URI.create("https://crossly.net/api/v1/production/earnings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getproductionearning](https://crossly.net/docs/ref-getproductionearning). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
