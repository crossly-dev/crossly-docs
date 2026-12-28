<!-- Synced from https://crossly.net/docs/ref-getvaultmarketpaper.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your paper trading account (play money only, never real or convertible; opened at $10,000 the first time): play cash, buying power, paper positions at the real marks, P&L, working paper orders, recent paper fills and this week on the leaderboard.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketpaper](https://crossly.net/docs/ref-getvaultmarketpaper)**, the always-current version.

## Your paper trading account (play money only, never real or convertible; opened at $10,000 the first time): play cash, buying power, paper positions at the real marks, P&L, working paper orders, recent paper fills and this week on the leaderboard.

**`GET https://crossly.net/api/v1/vault-markets/paper`** — Your paper trading account (play money only, never real or convertible; opened at $10,000 the first time): play cash, buying power, paper positions at the real marks, P&L, working paper orders, recent paper fills and this week on the leaderboard.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `shortLabel` | string | yes |  |
| `startingCents` | number | yes |  |
| `cashCents` | number | yes |  |
| `reservedCents` | number | yes |  |
| `buyingPowerCents` | number | yes |  |
| `positionsValueCents` | number | yes |  |
| `equityCents` | number | yes |  |
| `pnlCents` | number | yes |  |
| `returnBps` | number | no |  |
| `realizedCents` | number | yes |  |
| `positions` | GetVaultMarketPaperResponsePositions[] | yes |  |
| `positions.name` | string | no |  |
| `positions.label` | string | no |  |
| `positions.imageUrl` | string | no |  |
| `positions.bookKey` | string | yes |  |
| `positions.units` | number | yes |  |
| `positions.reservedUnits` | number | yes |  |
| `positions.avgCostCents` | number | no |  |
| `positions.costCents` | number | yes |  |
| `positions.markCents` | number | no |  |
| `positions.priced` | boolean | yes |  |
| `positions.valueCents` | number | yes |  |
| `positions.unrealizedCents` | number | yes |  |
| `positions.realizedCents` | number | yes |  |
| `closed` | GetVaultMarketPaperResponsePositions[] | yes |  |
| `closed.name` | string | no |  |
| `closed.label` | string | no |  |
| `closed.imageUrl` | string | no |  |
| `closed.bookKey` | string | yes |  |
| `closed.units` | number | yes |  |
| `closed.reservedUnits` | number | yes |  |
| `closed.avgCostCents` | number | no |  |
| `closed.costCents` | number | yes |  |
| `closed.markCents` | number | no |  |
| `closed.priced` | boolean | yes |  |
| `closed.valueCents` | number | yes |  |
| `closed.unrealizedCents` | number | yes |  |
| `closed.realizedCents` | number | yes |  |
| `workingOrders` | GetVaultMarketPaperResponseWorkingOrders[] | yes |  |
| `workingOrders.name` | string | no |  |
| `workingOrders.id` | string | yes |  |
| `workingOrders.bookKey` | string | yes |  |
| `workingOrders.side` | string | yes | One of: `buy` \| `sell`. |
| `workingOrders.type` | string | yes | One of: `limit` \| `market`. |
| `workingOrders.tif` | string | yes | One of: `gtc` \| `ioc`. |
| `workingOrders.limitCents` | number | no |  |
| `workingOrders.quantity` | number | yes |  |
| `workingOrders.filledQuantity` | number | yes |  |
| `workingOrders.status` | string | yes |  |
| `workingOrders.queueAtPlace` | number | yes |  |
| `workingOrders.queueAhead` | number | yes |  |
| `workingOrders.clientOrderId` | string | no |  |
| `workingOrders.cancelReason` | string | no |  |
| `workingOrders.expiresAt` | string | no |  |
| `workingOrders.createdAt` | string | yes |  |
| `workingOrders.doneAt` | string | no |  |
| `workingOrders.playMoney` | boolean | yes |  |
| `recentFills` | GetVaultMarketPaperResponseRecentFills[] | yes |  |
| `recentFills.name` | string | no |  |
| `recentFills.id` | string | yes |  |
| `recentFills.orderId` | string | yes |  |
| `recentFills.bookKey` | string | yes |  |
| `recentFills.side` | string | yes | One of: `buy` \| `sell`. |
| `recentFills.quantity` | number | yes |  |
| `recentFills.priceCents` | number | yes |  |
| `recentFills.feeCents` | number | yes |  |
| `recentFills.liquidity` | string | yes |  |
| `recentFills.source` | string | yes |  |
| `recentFills.filledAt` | string | yes |  |
| `recentFills.playMoney` | boolean | yes |  |
| `epoch` | number | yes |  |
| `resets` | number | yes |  |
| `lastResetAt` | string | no |  |
| `nextResetAt` | string | no |  |
| `leaderboard` | object | yes |  |
| `leaderboard.optIn` | boolean | yes |  |
| `leaderboard.displayName` | string | no |  |
| `week` | object | yes |  |
| `week.week` | string | yes |  |
| `week.startEquityCents` | number | yes |  |
| `week.fills` | number | yes |  |
| `week.resetInWeek` | boolean | yes |  |
| `week.returnBps` | number | no |  |
| `playMoney` | boolean | yes |  |
| `label` | string | yes |  |

```json
{
  "shortLabel": "string",
  "startingCents": 0,
  "cashCents": 0,
  "reservedCents": 0,
  "buyingPowerCents": 0,
  "positionsValueCents": 0,
  "equityCents": 0,
  "pnlCents": 0,
  "returnBps": 0,
  "realizedCents": 0,
  "positions": [
    {
      "name": "string",
      "label": "string",
      "imageUrl": "string",
      "bookKey": "string",
      "units": 0,
      "reservedUnits": 0,
      "avgCostCents": 0,
      "costCents": 0,
      "markCents": 0,
      "priced": true,
      "valueCents": 0,
      "unrealizedCents": 0,
      "realizedCents": 0
    }
  ],
  "closed": [
    {
      "name": "string",
      "label": "string",
      "imageUrl": "string",
      "bookKey": "string",
      "units": 0,
      "reservedUnits": 0,
      "avgCostCents": 0,
      "costCents": 0,
      "markCents": 0,
      "priced": true,
      "valueCents": 0,
      "unrealizedCents": 0,
      "realizedCents": 0
    }
  ],
  "workingOrders": [
    {
      "name": "string",
      "id": "string",
      "bookKey": "string",
      "side": "buy",
      "type": "limit",
      "tif": "gtc",
      "limitCents": 0,
      "quantity": 0,
      "filledQuantity": 0,
      "status": "string",
      "queueAtPlace": 0,
      "queueAhead": 0,
      "clientOrderId": "string",
      "cancelReason": "string",
      "expiresAt": "string",
      "createdAt": "string",
      "doneAt": "string",
      "playMoney": true
    }
  ],
  "recentFills": [
    {
      "name": "string",
      "id": "string",
      "orderId": "string",
      "bookKey": "string",
      "side": "buy",
      "quantity": 0,
      "priceCents": 0,
      "feeCents": 0,
      "liquidity": "string",
      "source": "string",
      "filledAt": "string",
      "playMoney": true
    }
  ],
  "epoch": 0,
  "resets": 0,
  "lastResetAt": "string",
  "nextResetAt": "string",
  "leaderboard": {
    "optIn": true,
    "displayName": "string"
  },
  "week": {
    "week": "string",
    "startEquityCents": 0,
    "fills": 0,
    "resetInWeek": true,
    "returnBps": 0
  },
  "playMoney": true,
  "label": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/paper" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/paper', {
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
    "https://crossly.net/api/v1/vault-markets/paper",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/paper", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/paper');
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

uri = URI('https://crossly.net/api/v1/vault-markets/paper')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/paper"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketpaper](https://crossly.net/docs/ref-getvaultmarketpaper). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
