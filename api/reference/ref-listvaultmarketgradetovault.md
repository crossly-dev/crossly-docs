<!-- Synced from https://crossly.net/docs/ref-listvaultmarketgradetovault.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your Grade to Vault flows, newest first, each brought up to date: its step, the grading submission, the unit, the grade, the market for it, and the ask once listed. `live=1` for those still going.

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketgradetovault](https://crossly.net/docs/ref-listvaultmarketgradetovault)**, the always-current version.

## Your Grade to Vault flows, newest first, each brought up to date: its step, the grading submission, the unit, the grade, the market for it, and the ask once listed. `live=1` for those still going.

**`GET https://crossly.net/api/v1/vault-markets/grade-to-vault`** — Your Grade to Vault flows, newest first, each brought up to date: its step, the grading submission, the unit, the grade, the market for it, and the ask once listed. `live=1` for those still going.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `live` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketGradeToVaultItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.source` | string | yes | One of: `inventory` \| `vault_unit`. |
| `data.step` | string | yes | One of: `grading` \| `listed` \| `ended` \| `picked` \| `in_vault`. |
| `data.stepLabel` | string | yes |  |
| `data.nextAction` | string | yes | One of: `none` \| `book` \| `ship_to_hub` \| `wait_for_grade` \| `confirm_price`. |
| `data.title` | string | no |  |
| `data.imageUrl` | string | no |  |
| `data.inventoryItemId` | string | no |  |
| `data.vaultItemId` | string | no |  |
| `data.submissionId` | string | no |  |
| `data.runId` | string | no |  |
| `data.declaredValueCents` | number | no |  |
| `data.targetPriceCents` | number | no |  |
| `data.prescreen` | boolean | yes |  |
| `data.missMode` | string | yes |  |
| `data.submission` | object | no |  |
| `data.submission.status` | string | yes |  |
| `data.submission.graderSlug` | string | yes |  |
| `data.submission.graderName` | string | yes |  |
| `data.submission.tierSlug` | string | no |  |
| `data.submission.inboundLabelUrl` | string | no |  |
| `data.submission.inboundTracking` | string | no |  |
| `data.submission.chargedCents` | number | yes |  |
| `data.submission.runCutoffAt` | string | no |  |
| `data.unit` | object | no |  |
| `data.unit.id` | string | yes |  |
| `data.unit.status` | string | yes |  |
| `data.unit.gradeKey` | string | no |  |
| `data.unit.bookKey` | string | no |  |
| `data.gradeKey` | string | no |  |
| `data.market` | object | no | From the book only: the mark and the best bid for the unit's grade. |
| `data.market.markCents` | number | no |  |
| `data.market.bestBidCents` | number | no |  |
| `data.market.notes` | string[] | yes |  |
| `data.ask` | object | no |  |
| `data.ask.id` | string | yes |  |
| `data.ask.priceCents` | number | yes |  |
| `data.ask.status` | string | yes |  |
| `data.listedPriceCents` | number | no |  |
| `data.priceConfirmedAt` | string | no |  |
| `data.endReason` | string | no |  |
| `data.endReasonText` | string | no |  |
| `data.lastError` | string | no |  |
| `data.evidence` | object | no |  |
| `data.evidence.scans` | number | yes |  |
| `data.evidence.grades` | number | yes |  |
| `data.evidence.verifiedGrade` | boolean | yes |  |
| `data.gates` | object | yes |  |
| `data.gates.gradingRuns` | object | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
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
curl -X GET "https://crossly.net/api/v1/vault-markets/grade-to-vault" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/grade-to-vault', {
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
    "https://crossly.net/api/v1/vault-markets/grade-to-vault",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/grade-to-vault", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/grade-to-vault');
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

uri = URI('https://crossly.net/api/v1/vault-markets/grade-to-vault')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/grade-to-vault"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketgradetovault](https://crossly.net/docs/ref-listvaultmarketgradetovault). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
