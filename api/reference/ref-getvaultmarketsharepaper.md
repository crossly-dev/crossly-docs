<!-- Synced from https://crossly.net/docs/ref-getvaultmarketsharepaper.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your practice account for Vault Shares (play money only, never real, never convertible): cash, practice holdings, open practice orders, recent practice fills.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketsharepaper](https://crossly.net/docs/ref-getvaultmarketsharepaper)**, the always-current version.

## Your practice account for Vault Shares (play money only, never real, never convertible): cash, practice holdings, open practice orders, recent practice fills.

**`GET https://crossly.net/api/v1/vault-markets/shares/paper`** — Your practice account for Vault Shares (play money only, never real, never convertible): cash, practice holdings, open practice orders, recent practice fills.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `note` | string | yes |  |
| `holdingsValueCents` | number | yes |  |
| `startingCents` | number | yes |  |
| `holdings` | GetVaultMarketSharePaperResponseHoldings[] | yes |  |
| `holdings.seriesId` | string | yes |  |
| `holdings.code` | string | yes |  |
| `holdings.shares` | number | yes |  |
| `holdings.totalShares` | number | yes |  |
| `holdings.costCents` | number | yes |  |
| `holdings.referenceCents` | number | yes |  |
| `holdings.valueCents` | number | yes |  |
| `holdings.unrealizedCents` | number | yes |  |
| `holdings.realizedCents` | number | yes |  |
| `openOrders` | CreateVaultMarketSharePaperSeryOrderResponse[] | yes |  |
| `openOrders.id` | string | yes |  |
| `openOrders.seriesId` | string | yes |  |
| `openOrders.side` | string | yes | One of: `buy` \| `sell`. |
| `openOrders.type` | string | yes | One of: `limit` \| `market`. |
| `openOrders.tif` | string | yes | One of: `gtc` \| `gtd` \| `ioc`. |
| `openOrders.postOnly` | boolean | yes |  |
| `openOrders.shares` | number | yes |  |
| `openOrders.filledShares` | number | yes |  |
| `openOrders.limitCents` | number | yes |  |
| `openOrders.amountCents` | number | no |  |
| `openOrders.status` | string | yes |  |
| `openOrders.expiresAt` | string | no |  |
| `openOrders.createdAt` | string | yes |  |
| `openOrders.paper` | boolean | yes |  |

```json
{
  "note": "string",
  "holdingsValueCents": 0,
  "startingCents": 0,
  "holdings": [
    {
      "seriesId": "string",
      "code": "string",
      "shares": 0,
      "totalShares": 0,
      "costCents": 0,
      "referenceCents": 0,
      "valueCents": 0,
      "unrealizedCents": 0,
      "realizedCents": 0
    }
  ],
  "openOrders": [
    {
      "id": "string",
      "seriesId": "string",
      "side": "buy",
      "type": "limit",
      "tif": "gtc",
      "postOnly": true,
      "shares": 0,
      "filledShares": 0,
      "limitCents": 0,
      "amountCents": 0,
      "status": "string",
      "expiresAt": "string",
      "createdAt": "string",
      "paper": true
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
curl -X GET "https://crossly.net/api/v1/vault-markets/shares/paper" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/shares/paper', {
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
    "https://crossly.net/api/v1/vault-markets/shares/paper",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/shares/paper", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/shares/paper');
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

uri = URI('https://crossly.net/api/v1/vault-markets/shares/paper')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/shares/paper"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketsharepaper](https://crossly.net/docs/ref-getvaultmarketsharepaper). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
