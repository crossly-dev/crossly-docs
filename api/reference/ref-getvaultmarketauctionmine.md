<!-- Synced from https://crossly.net/docs/ref-getvaultmarketauctionmine.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Lots you consigned (with your reserve) and lots you bid on (with your maximum and whether you lead).

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketauctionmine](https://crossly.net/docs/ref-getvaultmarketauctionmine)**, the always-current version.

## Lots you consigned (with your reserve) and lots you bid on (with your maximum and whether you lead).

**`GET https://crossly.net/api/v1/vault-markets/auctions/mine`** — Lots you consigned (with your reserve) and lots you bid on (with your maximum and whether you lead).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `consigned` | GetVaultMarketAuctionMineResponseConsigned[] | yes |  |
| `consigned.hasReserve` | boolean | yes |  |
| `consigned.reserveCents` | number | no |  |
| `consigned.id` | string | yes |  |
| `consigned.status` | string | yes |  |
| `consigned.outcome` | string | no |  |
| `consigned.title` | string | no |  |
| `consigned.imageUrl` | string | no |  |
| `consigned.priceCents` | number | no |  |
| `consigned.bidCount` | number | yes |  |
| `consigned.endsAt` | string | yes |  |
| `bidding` | GetVaultMarketAuctionMineResponseBidding[] | yes |  |
| `bidding.maxCents` | number | no |  |
| `bidding.leading` | boolean | yes |  |
| `bidding.won` | boolean | yes |  |
| `bidding.id` | string | yes |  |
| `bidding.status` | string | yes |  |
| `bidding.outcome` | string | no |  |
| `bidding.title` | string | no |  |
| `bidding.imageUrl` | string | no |  |
| `bidding.priceCents` | number | no |  |
| `bidding.bidCount` | number | yes |  |
| `bidding.endsAt` | string | yes |  |

```json
{
  "consigned": [
    {
      "hasReserve": true,
      "reserveCents": 0,
      "id": "string",
      "status": "string",
      "outcome": "string",
      "title": "string",
      "imageUrl": "string",
      "priceCents": 0,
      "bidCount": 0,
      "endsAt": "string"
    }
  ],
  "bidding": [
    {
      "maxCents": 0,
      "leading": true,
      "won": true,
      "id": "string",
      "status": "string",
      "outcome": "string",
      "title": "string",
      "imageUrl": "string",
      "priceCents": 0,
      "bidCount": 0,
      "endsAt": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/auctions/mine" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/auctions/mine', {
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
    "https://crossly.net/api/v1/vault-markets/auctions/mine",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/auctions/mine", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/auctions/mine');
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

uri = URI('https://crossly.net/api/v1/vault-markets/auctions/mine')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/auctions/mine"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketauctionmine](https://crossly.net/docs/ref-getvaultmarketauctionmine). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
