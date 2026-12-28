<!-- Synced from https://crossly.net/docs/ref-createvaultmarketgradetovault.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Start Grade to Vault on one item (`source` inventory or vault_unit). With `runId` the grading slot is booked at once (free; your saved card is charged only if the run locks). Nothing is listed until you confirm a price after the grade.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketgradetovault](https://crossly.net/docs/ref-createvaultmarketgradetovault)**, the always-current version.

## Start Grade to Vault on one item (`source` inventory or vault_unit). With `runId` the grading slot is booked at once (free; your saved card is charged only if the run locks). Nothing is listed until you confirm a price after the grade.

**`POST https://crossly.net/api/v1/vault-markets/grade-to-vault`** — Start Grade to Vault on one item (`source` inventory or vault_unit). With `runId` the grading slot is booked at once (free; your saved card is charged only if the run locks). Nothing is listed until you confirm a price after the grade.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `source` | string | yes | One of: `inventory` \| `vault_unit`. |
| `inventoryItemId` | string | no |  |
| `vaultItemId` | string | no |  |
| `runId` | string | no |  |
| `declaredValueCents` | number | no | What it is worth, for the grader's tier limit and insurance (a raw vault unit defaults to its mark). |
| `targetPriceCents` | number | no | The price in mind. Shown again after the grade; never placed without a confirmation. |
| `prescreen` | boolean | no |  |
| `missMode` | string | no | One of: `release` \| `roll_over`. |

```json
{
  "source": "inventory",
  "inventoryItemId": "string",
  "vaultItemId": "string",
  "runId": "string",
  "declaredValueCents": 0,
  "targetPriceCents": 0,
  "prescreen": true,
  "missMode": "release"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `source` | string | yes | One of: `inventory` \| `vault_unit`. |
| `step` | string | yes | One of: `grading` \| `listed` \| `ended` \| `picked` \| `in_vault`. |
| `stepLabel` | string | yes |  |
| `nextAction` | string | yes | One of: `none` \| `book` \| `ship_to_hub` \| `wait_for_grade` \| `confirm_price`. |
| `title` | string | no |  |
| `imageUrl` | string | no |  |
| `inventoryItemId` | string | no |  |
| `vaultItemId` | string | no |  |
| `submissionId` | string | no |  |
| `runId` | string | no |  |
| `declaredValueCents` | number | no |  |
| `targetPriceCents` | number | no |  |
| `prescreen` | boolean | yes |  |
| `missMode` | string | yes |  |
| `submission` | object | no |  |
| `submission.status` | string | yes |  |
| `submission.graderSlug` | string | yes |  |
| `submission.graderName` | string | yes |  |
| `submission.tierSlug` | string | no |  |
| `submission.inboundLabelUrl` | string | no |  |
| `submission.inboundTracking` | string | no |  |
| `submission.chargedCents` | number | yes |  |
| `submission.runCutoffAt` | string | no |  |
| `unit` | object | no |  |
| `unit.id` | string | yes |  |
| `unit.status` | string | yes |  |
| `unit.gradeKey` | string | no |  |
| `unit.bookKey` | string | no |  |
| `gradeKey` | string | no |  |
| `market` | object | no | From the book only: the mark and the best bid for the unit's grade. |
| `market.markCents` | number | no |  |
| `market.bestBidCents` | number | no |  |
| `market.notes` | string[] | yes |  |
| `ask` | object | no |  |
| `ask.id` | string | yes |  |
| `ask.priceCents` | number | yes |  |
| `ask.status` | string | yes |  |
| `listedPriceCents` | number | no |  |
| `priceConfirmedAt` | string | no |  |
| `endReason` | string | no |  |
| `endReasonText` | string | no |  |
| `lastError` | string | no |  |
| `evidence` | object | no |  |
| `evidence.scans` | number | yes |  |
| `evidence.grades` | number | yes |  |
| `evidence.verifiedGrade` | boolean | yes |  |
| `gates` | object | yes |  |
| `gates.gradingRuns` | object | yes |  |
| `gates.gradingRuns.open` | boolean | yes |  |
| `gates.gradingRuns.missing` | string[] | yes |  |
| `createdAt` | string | yes |  |
| `updatedAt` | string | yes |  |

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
curl -X POST "https://crossly.net/api/v1/vault-markets/grade-to-vault" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"source":"inventory","inventoryItemId":"string","vaultItemId":"string","runId":"string","declaredValueCents":0,"targetPriceCents":0,"prescreen":true,"missMode":"release"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/grade-to-vault', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"source":"inventory","inventoryItemId":"string","vaultItemId":"string","runId":"string","declaredValueCents":0,"targetPriceCents":0,"prescreen":true,"missMode":"release"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/grade-to-vault",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"source": "inventory", "inventoryItemId": "string", "vaultItemId": "string", "runId": "string", "declaredValueCents": 0, "targetPriceCents": 0, "prescreen": True, "missMode": "release"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/grade-to-vault", strings.NewReader(`{"source":"inventory","inventoryItemId":"string","vaultItemId":"string","runId":"string","declaredValueCents":0,"targetPriceCents":0,"prescreen":true,"missMode":"release"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/grade-to-vault');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"source":"inventory","inventoryItemId":"string","vaultItemId":"string","runId":"string","declaredValueCents":0,"targetPriceCents":0,"prescreen":true,"missMode":"release"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/grade-to-vault')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"source":"inventory","inventoryItemId":"string","vaultItemId":"string","runId":"string","declaredValueCents":0,"targetPriceCents":0,"prescreen":true,"missMode":"release"}'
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
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"source\":\"inventory\",\"inventoryItemId\":\"string\",\"vaultItemId\":\"string\",\"runId\":\"string\",\"declaredValueCents\":0,\"targetPriceCents\":0,\"prescreen\":true,\"missMode\":\"release\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketgradetovault](https://crossly.net/docs/ref-createvaultmarketgradetovault). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
