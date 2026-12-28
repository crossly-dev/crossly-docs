<!-- Synced from https://crossly.net/docs/ref-getvaultmarkettaxshare.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your Vault Shares tax lots for a calendar year (`year`): disposals (share-book sales, exit payouts) with holding periods, proceeds, cost and gain in cents, the open lots and the totals. The broker-dealer issues the 1099-B; not tax advice.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarkettaxshare](https://crossly.net/docs/ref-getvaultmarkettaxshare)**, the always-current version.

## Your Vault Shares tax lots for a calendar year (`year`): disposals (share-book sales, exit payouts) with holding periods, proceeds, cost and gain in cents, the open lots and the totals. The broker-dealer issues the 1099-B; not tax advice.

**`GET https://crossly.net/api/v1/vault-markets/tax/shares`** — Your Vault Shares tax lots for a calendar year (`year`): disposals (share-book sales, exit payouts) with holding periods, proceeds, cost and gain in cents, the open lots and the totals. The broker-dealer issues the 1099-B; not tax advice.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `totals` | object | yes |  |
| `totals.proceedsCents` | number | yes |  |
| `totals.knownGainCents` | number | yes |  |
| `totals.shortGainCents` | number | yes |  |
| `totals.longGainCents` | number | yes |  |
| `totals.unknownBasisCount` | number | yes |  |
| `sales` | GetVaultMarketTaxResponseSharesSales[] | yes |  |
| `sales.acquiredAt` | string | no |  |
| `sales.disposedAt` | string | yes |  |
| `sales.seriesId` | string | yes |  |
| `sales.code` | string | yes |  |
| `sales.how` | string | yes | One of: `buy` \| `sell` \| `gift_in` \| `gift_out` \| `subscribe` \| `retained` \| `tod_in` \| `exit` \| `tod_out`. |
| `sales.shares` | number | yes |  |
| `sales.proceedsCents` | number | yes |  |
| `sales.basisCents` | number | no |  |
| `sales.gainCents` | number | no |  |
| `sales.term` | string | no | One of: `short` \| `long`. |
| `open` | GetVaultMarketTaxResponseSharesOpen[] | yes |  |
| `open.acquiredAt` | string | no |  |
| `open.seriesId` | string | yes |  |
| `open.code` | string | yes |  |
| `open.shares` | number | yes |  |
| `open.basisCents` | number | no |  |
| `open.how` | string | yes | One of: `buy` \| `sell` \| `gift_in` \| `gift_out` \| `subscribe` \| `retained` \| `tod_in` \| `exit` \| `tod_out`. |
| `note` | string | yes |  |
| `year` | number | yes |  |
| `product` | string | yes |  |

```json
{
  "totals": {
    "proceedsCents": 0,
    "knownGainCents": 0,
    "shortGainCents": 0,
    "longGainCents": 0,
    "unknownBasisCount": 0
  },
  "sales": [
    {
      "acquiredAt": "string",
      "disposedAt": "string",
      "seriesId": "string",
      "code": "string",
      "how": "buy",
      "shares": 0,
      "proceedsCents": 0,
      "basisCents": 0,
      "gainCents": 0,
      "term": "short"
    }
  ],
  "open": [
    {
      "acquiredAt": "string",
      "seriesId": "string",
      "code": "string",
      "shares": 0,
      "basisCents": 0,
      "how": "buy"
    }
  ],
  "note": "string",
  "year": 0,
  "product": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/tax/shares" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/tax/shares', {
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
    "https://crossly.net/api/v1/vault-markets/tax/shares",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/tax/shares", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/tax/shares');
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

uri = URI('https://crossly.net/api/v1/vault-markets/tax/shares')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/tax/shares"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarkettaxshare](https://crossly.net/docs/ref-getvaultmarkettaxshare). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
