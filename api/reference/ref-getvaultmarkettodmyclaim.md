<!-- Synced from https://crossly.net/docs/ref-getvaultmarkettodmyclaim.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Claims you filed as a beneficiary: status in words, documents sent (names only), the waiting period, and units moved or held. A TodMyClaims object, not a collection.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarkettodmyclaim](https://crossly.net/docs/ref-getvaultmarkettodmyclaim)**, the always-current version.

## Claims you filed as a beneficiary: status in words, documents sent (names only), the waiting period, and units moved or held. A TodMyClaims object, not a collection.

**`GET https://crossly.net/api/v1/vault-markets/tod/my-claims`** — Claims you filed as a beneficiary: status in words, documents sent (names only), the waiting period, and units moved or held. A TodMyClaims object, not a collection.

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
| `docKinds` | ListNeighbourhoodsItemAnchor[] | yes |  |
| `docKinds.kind` | string | yes |  |
| `docKinds.label` | string | yes |  |
| `claims` | GetVaultMarketTodMyClaimResponseClaims[] | yes |  |
| `claims.id` | string | yes |  |
| `claims.status` | string | yes | One of: `draft` \| `rejected` \| `submitted` \| `withdrawn` \| `released` \| `waiting` \| `needs_info` \| `partly_released` \| `objected`. |
| `claims.label` | string | yes |  |
| `claims.holderName` | string | yes |  |
| `claims.editable` | boolean | yes |  |
| `claims.opsNote` | string | no |  |
| `claims.rejectReason` | string | no |  |
| `claims.createdAt` | string | yes |  |
| `claims.submittedAt` | string | no |  |
| `claims.waitEndsAt` | string | no |  |
| `claims.releasedAt` | string | no |  |
| `claims.documents` | object[] | yes |  |
| `claims.moved` | number | yes |  |
| `claims.held` | number | yes |  |
| `claims.planned` | object | no |  |
| `claims.planned.units` | number | yes |  |
| `claims.planned.valueCents` | number | yes |  |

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
  "docKinds": [
    {
      "kind": "string",
      "label": "string"
    }
  ],
  "claims": [
    {
      "id": "string",
      "status": "draft",
      "label": "string",
      "holderName": "string",
      "editable": true,
      "opsNote": "string",
      "rejectReason": "string",
      "createdAt": "string",
      "submittedAt": "string",
      "waitEndsAt": "string",
      "releasedAt": "string",
      "documents": [
        {}
      ],
      "moved": 0,
      "held": 0,
      "planned": {
        "units": 0,
        "valueCents": 0
      }
    }
  ]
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
curl -X GET "https://crossly.net/api/v1/vault-markets/tod/my-claims" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/tod/my-claims', {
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
    "https://crossly.net/api/v1/vault-markets/tod/my-claims",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/tod/my-claims", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/tod/my-claims');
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

uri = URI('https://crossly.net/api/v1/vault-markets/tod/my-claims')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/tod/my-claims"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarkettodmyclaim](https://crossly.net/docs/ref-getvaultmarkettodmyclaim). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
