<!-- Synced from https://crossly.net/docs/ref-listvaultmarketholdings.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Everything you own in the Crossly vault, newest activity first: each unit with its status (inbound, stored, listed, withdraw_requested…) and situation (lent, pledged, in_grading…), what it is worth (`valueCents` with `valueSource` mark | last_sale | declared | none), declared and insured value, storage owed, its open ask, the deposit toggles when you sent it in, and what you may do with it now (`actions`). Units sold or shipped home in the last 90 days have `past: true`. `meta` carries the totals (units, value, declared, insured, storage owed), your recent boxes and their labels, the ship-home prices and the lending gate.

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketholdings](https://crossly.net/docs/ref-listvaultmarketholdings)**, the always-current version.

## Everything you own in the Crossly vault, newest activity first: each unit with its status (inbound, stored, listed, withdraw_requested…) and situation (lent, pledged, in_grading…), what it is worth (`valueCents` with `valueSource` mark | last_sale | declared | none), declared and insured value, storage owed, its open ask, the deposit toggles when you sent it in, and what you may do with it now (`actions`). Units sold or shipped home in the last 90 days have `past: true`. `meta` carries the totals (units, value, declared, insured, storage owed), your recent boxes and their labels, the ship-home prices and the lending gate.

**`GET https://crossly.net/api/v1/vault-markets/holdings`** — Everything you own in the Crossly vault, newest activity first: each unit with its status (inbound, stored, listed, withdraw_requested…) and situation (lent, pledged, in_grading…), what it is worth (`valueCents` with `valueSource` mark | last_sale | declared | none), declared and insured value, storage owed, its open ask, the deposit toggles when you sent it in, and what you may do with it now (`actions`). Units sold or shipped home in the last 90 days have `past: true`. `meta` carries the totals (units, value, declared, insured, storage owed), your recent boxes and their labels, the ship-home prices and the lending gate.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketHoldingsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.status` | string | yes |  |
| `data.situation` | string | yes | What is really going on (lent, pledged, in_grading…), else the status. |
| `data.past` | boolean | yes |  |
| `data.source` | string | yes |  |
| `data.name` | string | no |  |
| `data.imageUrl` | string | no |  |
| `data.variantLabel` | string | no |  |
| `data.condition` | string | yes |  |
| `data.gradeKey` | string | no |  |
| `data.bookKey` | string | no |  |
| `data.location` | string | no |  |
| `data.valueCents` | number | no |  |
| `data.valueSource` | string | yes | One of: `none` \| `last_sale` \| `mark` \| `declared`. |
| `data.markCents` | number | no |  |
| `data.lastSaleCents` | number | no |  |
| `data.declaredValueCents` | number | no |  |
| `data.insuredValueCents` | number | no |  |
| `data.storageAccruedCents` | number | yes |  |
| `data.askPriceCents` | number | no |  |
| `data.earlyWithdrawFeeCents` | number | yes |  |
| `data.withdrawSpeed` | string | no |  |
| `data.withdrawTracking` | string | no |  |
| `data.receivedAt` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.deposit` | object | no |  |
| `data.deposit.id` | string | yes |  |
| `data.deposit.status` | string | yes |  |
| `data.deposit.autoListBps` | number | no |  |
| `data.deposit.lendWhenIdle` | boolean | yes |  |
| `data.deposit.batchId` | string | no |  |
| `data.deposit.setupNote` | string | no |  |
| `data.deposit.inventoryItemId` | string | no |  |
| `data.inventoryItemId` | string | no | The seller's inventory item for this unit (p5-13: a holding opens its item page): the one it was sent in from, else the one it got when it was bought on the book (migration 1496). 1496 backfilled older units. |
| `data.actions` | object | yes |  |
| `data.actions.canList` | boolean | yes |  |
| `data.actions.canUnlist` | boolean | yes |  |
| `data.actions.canWithdraw` | boolean | yes |  |
| `data.actions.canToggle` | boolean | yes |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "id": "string",
      "status": "string",
      "situation": "string",
      "past": true,
      "source": "string",
      "name": "string",
      "imageUrl": "string",
      "variantLabel": "string",
      "condition": "string",
      "gradeKey": "string",
      "bookKey": "string",
      "location": "string",
      "valueCents": 0,
      "valueSource": "none",
      "markCents": 0,
      "lastSaleCents": 0,
      "declaredValueCents": 0,
      "insuredValueCents": 0,
      "storageAccruedCents": 0,
      "askPriceCents": 0,
      "earlyWithdrawFeeCents": 0,
      "withdrawSpeed": "string",
      "withdrawTracking": "string",
      "receivedAt": "string",
      "createdAt": "string",
      "updatedAt": "string",
      "deposit": {
        "id": "string",
        "status": "string",
        "autoListBps": 0,
        "lendWhenIdle": true,
        "batchId": "string",
        "setupNote": "string",
        "inventoryItemId": "string"
      },
      "inventoryItemId": "string",
      "actions": {
        "canList": true,
        "canUnlist": true,
        "canWithdraw": true,
        "canToggle": true
      }
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/vault-markets/holdings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/holdings', {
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
    "https://crossly.net/api/v1/vault-markets/holdings",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/holdings", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/holdings');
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

uri = URI('https://crossly.net/api/v1/vault-markets/holdings')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/holdings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketholdings](https://crossly.net/docs/ref-listvaultmarketholdings). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
