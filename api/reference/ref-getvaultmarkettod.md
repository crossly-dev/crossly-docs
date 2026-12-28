<!-- Synced from https://crossly.net/docs/ref-getvaultmarkettod.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your transfer-on-death setup: the gate and terms, whether you accepted them, your beneficiaries and shares, units with their designations and who the plan gives them to today, and open claims on your account (which you can stop). A TodOverview object, not a collection.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarkettod](https://crossly.net/docs/ref-getvaultmarkettod)**, the always-current version.

## Your transfer-on-death setup: the gate and terms, whether you accepted them, your beneficiaries and shares, units with their designations and who the plan gives them to today, and open claims on your account (which you can stop). A TodOverview object, not a collection.

**`GET https://crossly.net/api/v1/vault-markets/tod`** — Your transfer-on-death setup: the gate and terms, whether you accepted them, your beneficiaries and shares, units with their designations and who the plan gives them to today, and open claims on your account (which you can stop). A TodOverview object, not a collection.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `gate` | object | yes |  |
| `gate.open` | boolean | yes |  |
| `gate.missing` | string[] | yes |  |
| `gate.termsVersion` | string | no |  |
| `gate.terms` | string[] | yes |  |
| `gate.waitDays` | number | yes |  |
| `gate.maxBeneficiaries` | number | yes |  |
| `accepted` | boolean | yes |  |
| `acceptedVersion` | string | yes |  |
| `acceptedAt` | string | no |  |
| `locked` | boolean | yes |  |
| `beneficiaries` | GetVaultMarketTodResponseBeneficiaries[] | yes |  |
| `beneficiaries.units` | number | yes |  |
| `beneficiaries.valueCents` | number | yes |  |
| `beneficiaries.id` | string | yes |  |
| `beneficiaries.fullName` | string | yes |  |
| `beneficiaries.email` | string | yes |  |
| `beneficiaries.relationship` | string | no |  |
| `beneficiaries.shareBps` | number | yes |  |
| `beneficiaries.hasAccount` | boolean | yes |  |
| `sharesProblem` | string | no |  |
| `units` | GetVaultMarketTodResponseUnits[] | yes |  |
| `units.designatedTo` | string | no |  |
| `units.plannedFor` | string | no |  |
| `units.vaultItemId` | string | yes |  |
| `units.name` | string | yes |  |
| `units.imageUrl` | string | no |  |
| `units.grade` | string | no |  |
| `units.status` | string | yes |  |
| `units.markCents` | number | no |  |
| `units.valueCents` | number | yes |  |
| `claims` | GetVaultMarketTodResponseClaims[] | yes |  |
| `claims.id` | string | yes |  |
| `claims.status` | string | yes | One of: `draft` \| `rejected` \| `submitted` \| `withdrawn` \| `released` \| `waiting` \| `needs_info` \| `partly_released` \| `objected`. |
| `claims.label` | string | yes |  |
| `claims.beneficiaryName` | string | yes |  |
| `claims.createdAt` | string | yes |  |
| `claims.submittedAt` | string | no |  |
| `claims.waitEndsAt` | string | no |  |
| `vaultShares` | object | no |  |
| `vaultShares.passing` | string | yes |  |
| `vaultShares.lines` | GetVaultMarketTodResponseVaultSharesLines[] | yes |  |
| `vaultShares.lines.seriesId` | string | yes |  |
| `vaultShares.lines.code` | string | yes |  |
| `vaultShares.lines.title` | string | no |  |
| `vaultShares.lines.status` | string | yes |  |
| `vaultShares.lines.shares` | number | yes |  |
| `vaultShares.lines.totalShares` | number | yes |  |
| `vaultShares.lines.bps` | number | yes |  |
| `vaultShares.lines.pctText` | string | yes |  |
| `vaultShares.lines.costCents` | number | yes |  |
| `vaultShares.lines.priceCents` | number | yes |  |
| `vaultShares.lines.impliedValueCents` | number | yes |  |
| `vaultShares.lines.quality` | string | yes |  |
| `vaultShares.impliedValueCents` | number | yes |  |
| `vaultShares.costCents` | number | yes |  |
| `vaultShares.note` | string | yes |  |

```json
{
  "gate": {
    "open": true,
    "missing": [
      "string"
    ],
    "termsVersion": "string",
    "terms": [
      "string"
    ],
    "waitDays": 0,
    "maxBeneficiaries": 0
  },
  "accepted": true,
  "acceptedVersion": "string",
  "acceptedAt": "string",
  "locked": true,
  "beneficiaries": [
    {
      "units": 0,
      "valueCents": 0,
      "id": "string",
      "fullName": "string",
      "email": "string",
      "relationship": "string",
      "shareBps": 0,
      "hasAccount": true
    }
  ],
  "sharesProblem": "string",
  "units": [
    {
      "designatedTo": "string",
      "plannedFor": "string",
      "vaultItemId": "string",
      "name": "string",
      "imageUrl": "string",
      "grade": "string",
      "status": "string",
      "markCents": 0,
      "valueCents": 0
    }
  ],
  "claims": [
    {
      "id": "string",
      "status": "draft",
      "label": "string",
      "beneficiaryName": "string",
      "createdAt": "string",
      "submittedAt": "string",
      "waitEndsAt": "string"
    }
  ],
  "vaultShares": {
    "passing": "string",
    "lines": [
      {
        "seriesId": "string",
        "code": "string",
        "title": "string",
        "status": "string",
        "shares": 0,
        "totalShares": 0,
        "bps": 0,
        "pctText": "string",
        "costCents": 0,
        "priceCents": 0,
        "impliedValueCents": 0,
        "quality": "string"
      }
    ],
    "impliedValueCents": 0,
    "costCents": 0,
    "note": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/tod" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/tod', {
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
    "https://crossly.net/api/v1/vault-markets/tod",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/tod", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/tod');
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

uri = URI('https://crossly.net/api/v1/vault-markets/tod')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/tod"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarkettod](https://crossly.net/docs/ref-getvaultmarkettod). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
