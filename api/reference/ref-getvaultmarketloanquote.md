<!-- Synced from https://crossly.net/docs/ref-getvaultmarketloanquote.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# How much you can borrow against vault units (`vaultItemIds`, comma-separated; none = every stored unit you hold): each unit's tier, mark and limit, the pool's rate and yours.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketloanquote](https://crossly.net/docs/ref-getvaultmarketloanquote)**, the always-current version.

## How much you can borrow against vault units (`vaultItemIds`, comma-separated; none = every stored unit you hold): each unit's tier, mark and limit, the pool's rate and yours.

**`GET https://crossly.net/api/v1/vault-markets/loans/quote`** — How much you can borrow against vault units (`vaultItemIds`, comma-separated; none = every stored unit you hold): each unit's tier, mark and limit, the pool's rate and yours.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `liquidationLtvBps` | number | yes |  |
| `poolAprBps` | number | no |  |
| `member` | boolean | yes |  |
| `memberDiscountBps` | number | yes |  |
| `aprBps` | number | no |  |
| `poolRoomCents` | number | yes |  |
| `minCents` | number | yes |  |
| `gate` | object | yes |  |
| `gate.open` | boolean | yes |  |
| `gate.missing` | string[] | yes |  |
| `units` | GetVaultMarketAdvanceQuoteResponseUnit[] | yes |  |
| `units.maxCents` | number | yes |  |
| `units.eligible` | boolean | yes |  |
| `units.reason` | string | no |  |
| `units.vaultItemId` | string | yes |  |
| `units.skuName` | string | no |  |
| `units.bookKey` | string | no |  |
| `units.tier` | string | no | One of: `thin` \| `closed` \| `standard` \| `deep`. |
| `units.markCents` | number | no |  |
| `units.markQuality` | string | no | The mark's quality (A/B/C/none, services/vault-markets/marks.ts readMark): only A and B carry a loan. |
| `units.maxLtvBps` | number | yes |  |
| `units.liqLtvBps` | number | yes |  |
| `maxCents` | number | yes |  |
| `availableCents` | number | yes |  |

```json
{
  "liquidationLtvBps": 0,
  "poolAprBps": 0,
  "member": true,
  "memberDiscountBps": 0,
  "aprBps": 0,
  "poolRoomCents": 0,
  "minCents": 0,
  "gate": {
    "open": true,
    "missing": [
      "string"
    ]
  },
  "units": [
    {
      "maxCents": 0,
      "eligible": true,
      "reason": "string",
      "vaultItemId": "string",
      "skuName": "string",
      "bookKey": "string",
      "tier": "thin",
      "markCents": 0,
      "markQuality": "string",
      "maxLtvBps": 0,
      "liqLtvBps": 0
    }
  ],
  "maxCents": 0,
  "availableCents": 0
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
curl -X GET "https://crossly.net/api/v1/vault-markets/loans/quote" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/loans/quote', {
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
    "https://crossly.net/api/v1/vault-markets/loans/quote",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/loans/quote", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/loans/quote');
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

uri = URI('https://crossly.net/api/v1/vault-markets/loans/quote')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/loans/quote"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketloanquote](https://crossly.net/docs/ref-getvaultmarketloanquote). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
