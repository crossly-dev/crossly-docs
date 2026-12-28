<!-- Synced from https://crossly.net/docs/ref-getvaultmarketworldfloorboard.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The Trading Floor boards for the round-13 products: odds (the probability ladder: the busiest open "Will it hit?" markets with probabilityBps, the market’s own price as a probability, display only), heat (option-chain heat: per listed underlying, open interest and the last day’s volume in milli-contracts in strike buckets around the underlying, a 0..1 heat per bucket and the at-the-money implied vol, display only) and shares (Vault Shares tickers: last share price in cents, changeBps from the last fill before today, shares traded today and the implied item value, display only). quality is always C: none of these is ever a mark. It never shows who traded.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketworldfloorboard](https://crossly.net/docs/ref-getvaultmarketworldfloorboard)**, the always-current version.

## The Trading Floor boards for the round-13 products: odds (the probability ladder: the busiest open "Will it hit?" markets with probabilityBps, the market’s own price as a probability, display only), heat (option-chain heat: per listed underlying, open interest and the last day’s volume in milli-contracts in strike buckets around the underlying, a 0..1 heat per bucket and the at-the-money implied vol, display only) and shares (Vault Shares tickers: last share price in cents, changeBps from the last fill before today, shares traded today and the implied item value, display only). quality is always C: none of these is ever a mark. It never shows who traded.

**`GET https://crossly.net/api/v1/vault-markets/world/floor/boards`** — The Trading Floor boards for the round-13 products: odds (the probability ladder: the busiest open "Will it hit?" markets with probabilityBps, the market’s own price as a probability, display only), heat (option-chain heat: per listed underlying, open interest and the last day’s volume in milli-contracts in strike buckets around the underlying, a 0..1 heat per bucket and the at-the-money implied vol, display only) and shares (Vault Shares tickers: last share price in cents, changeBps from the last fill before today, shares traded today and the implied item value, display only). quality is always C: none of these is ever a mark. It never shows who traded.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `asOf` | string | yes |  |
| `odds` | GetVaultMarketWorldFloorBoardResponseOdds[] | yes |  |
| `odds.id` | string | yes |  |
| `odds.ticker` | string | yes |  |
| `odds.title` | string | yes |  |
| `odds.expiryDay` | string | yes |  |
| `odds.probabilityBps` | number | no |  |
| `odds.label` | string | yes |  |
| `odds.practice` | boolean | yes |  |
| `odds.href` | string | yes |  |
| `heat` | GetVaultMarketWorldFloorBoardResponseHeat[] | yes |  |
| `heat.underlying` | string | yes |  |
| `heat.code` | string | yes |  |
| `heat.name` | string | yes |  |
| `heat.spotCents` | number | no | The underlying's last published reference (cents), the buckets' centre. Null: none yet. |
| `heat.ivAtm` | number | no |  |
| `heat.ivLabel` | string | yes |  |
| `heat.cells` | object[] | yes |  |
| `heat.heat` | number[] | yes | 0..1, each cell's share of this row's busiest cell (open interest + volume): the heat. |
| `heat.href` | string | yes |  |
| `shares` | GetVaultMarketWorldFloorBoardResponseShares[] | yes |  |
| `shares.seriesId` | string | yes |  |
| `shares.code` | string | yes |  |
| `shares.name` | string | yes |  |
| `shares.lastPriceCents` | number | no |  |
| `shares.changeBps` | number | no |  |
| `shares.impliedItemValueCents` | number | no |  |
| `shares.sharesToday` | number | yes |  |
| `shares.href` | string | yes |  |
| `quality` | string | yes |  |
| `note` | string | yes |  |

```json
{
  "asOf": "string",
  "odds": [
    {
      "id": "string",
      "ticker": "string",
      "title": "string",
      "expiryDay": "string",
      "probabilityBps": 0,
      "label": "string",
      "practice": true,
      "href": "string"
    }
  ],
  "heat": [
    {
      "underlying": "string",
      "code": "string",
      "name": "string",
      "spotCents": 0,
      "ivAtm": 0,
      "ivLabel": "string",
      "cells": [
        {}
      ],
      "heat": [
        0
      ],
      "href": "string"
    }
  ],
  "shares": [
    {
      "seriesId": "string",
      "code": "string",
      "name": "string",
      "lastPriceCents": 0,
      "changeBps": 0,
      "impliedItemValueCents": 0,
      "sharesToday": 0,
      "href": "string"
    }
  ],
  "quality": "string",
  "note": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/world/floor/boards" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/world/floor/boards', {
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
    "https://crossly.net/api/v1/vault-markets/world/floor/boards",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/world/floor/boards", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/world/floor/boards');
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

uri = URI('https://crossly.net/api/v1/vault-markets/world/floor/boards')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/world/floor/boards"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketworldfloorboard](https://crossly.net/docs/ref-getvaultmarketworldfloorboard). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
