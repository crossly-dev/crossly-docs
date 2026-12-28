<!-- Synced from https://crossly.net/docs/ref-getvaultmarketpartnerme.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your Vault Drop-off Partnership (null when you never applied): status, partner code, fee share and cap, finder profile, totals and batches; and whether your one-time ID check is done.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketpartnerme](https://crossly.net/docs/ref-getvaultmarketpartnerme)**, the always-current version.

## Your Vault Drop-off Partnership (null when you never applied): status, partner code, fee share and cap, finder profile, totals and batches; and whether your one-time ID check is done.

**`GET https://crossly.net/api/v1/vault-markets/partners/me`** — Your Vault Drop-off Partnership (null when you never applied): status, partner code, fee share and cap, finder profile, totals and batches; and whether your one-time ID check is done.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `partnership` | object | no |  |
| `partnership.partner` | object | yes |  |
| `partnership.partner.id` | string | yes |  |
| `partnership.partner.userId` | string | yes |  |
| `partnership.partner.status` | string | yes | One of: `approved` \| `rejected` \| `applied` \| `suspended`. |
| `partnership.partner.shopName` | string | yes |  |
| `partnership.partner.address` | object | no |  |
| `partnership.partner.website` | string | no |  |
| `partnership.partner.note` | string | no |  |
| `partnership.partner.code` | string | no |  |
| `partnership.partner.shareBps` | number | yes |  |
| `partnership.partner.capCents` | number | yes |  |
| `partnership.partner.appliedAt` | string | yes |  |
| `partnership.partner.decidedAt` | string | no |  |
| `partnership.partner.decisionNote` | string | no |  |
| `partnership.partner.postalCode` | string | no |  |
| `partnership.partner.hours` | object | no |  |
| `partnership.partner.services` | string[] | yes |  |
| `partnership.partner.listed` | boolean | yes |  |
| `partnership.totals` | object | yes |  |
| `partnership.totals.unitsBroughtIn` | number | yes |  |
| `partnership.totals.firstSales` | number | yes |  |
| `partnership.totals.accruedCents` | number | yes |  |
| `partnership.totals.paidCents` | number | yes |  |
| `partnership.batches` | GetVaultMarketPartnerMeResponsePartnershipBatches[] | yes |  |
| `partnership.batches.id` | string | yes |  |
| `partnership.batches.units` | number | yes |  |
| `partnership.batches.labelUrl` | string | no |  |
| `partnership.batches.trackingCode` | string | no |  |
| `partnership.batches.labelError` | string | no |  |
| `partnership.batches.createdAt` | string | yes |  |
| `identity` | object | yes |  |
| `identity.verified` | boolean | yes |  |
| `identity.status` | string | no |  |

```json
{
  "partnership": {
    "partner": {
      "id": "string",
      "userId": "string",
      "status": "approved",
      "shopName": "string",
      "address": {},
      "website": "string",
      "note": "string",
      "code": "string",
      "shareBps": 0,
      "capCents": 0,
      "appliedAt": "string",
      "decidedAt": "string",
      "decisionNote": "string",
      "postalCode": "string",
      "hours": {},
      "services": [
        "string"
      ],
      "listed": true
    },
    "totals": {
      "unitsBroughtIn": 0,
      "firstSales": 0,
      "accruedCents": 0,
      "paidCents": 0
    },
    "batches": [
      {
        "id": "string",
        "units": 0,
        "labelUrl": "string",
        "trackingCode": "string",
        "labelError": "string",
        "createdAt": "string"
      }
    ]
  },
  "identity": {
    "verified": true,
    "status": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/partners/me" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/partners/me', {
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
    "https://crossly.net/api/v1/vault-markets/partners/me",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/partners/me", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/partners/me');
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

uri = URI('https://crossly.net/api/v1/vault-markets/partners/me')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/partners/me"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketpartnerme](https://crossly.net/docs/ref-getvaultmarketpartnerme). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
