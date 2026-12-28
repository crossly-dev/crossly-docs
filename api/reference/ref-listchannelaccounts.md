<!-- Synced from https://crossly.net/docs/ref-listchannelaccounts.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# List every platform account of the store with its inventory and restock settings.

> Read this page on crossly.net: **[crossly.net/docs/ref-listchannelaccounts](https://crossly.net/docs/ref-listchannelaccounts)**, the always-current version.

## List every platform account of the store with its inventory and restock settings.

**`GET https://crossly.net/api/v1/channel-accounts`** — List every platform account of the store with its inventory and restock settings.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListChannelAccountsItem[] | yes | The rows. |
| `data.accountId` | string | no | The account's own id (the cog's id); null for a legacy channel row with no account left. |
| `data.platform` | string | yes |  |
| `data.accountSlot` | number | yes |  |
| `data.storefrontId` | string | no | The store these settings belong to (null = a seller with no store yet). |
| `data.label` | string | no | Account name to show, when we know one. |
| `data.connected` | boolean | yes | A live connection exists for this account (false = settings kept for a disconnected account). |
| `data.policy` | object | yes |  |
| `data.policy.quantityCap` | number | no | Show at most this many on the channel. null = no cap. |
| `data.policy.quantityBuffer` | number | yes | Units held back from this channel. 0 = none. |
| `data.policy.syncQuantity` | boolean | yes | false = never push a count to this channel (the out-of-stock action still runs). |
| `data.policy.outOfStockAction` | string | yes | One of: `delete` \| `end` \| `zero`. |
| `data.effectiveOutOfStockAction` | string | yes | What will actually run on sell-out (the requested action, or 'end' where the platform can't). One of: `delete` \| `end` \| `zero`. |
| `data.exclusions` | object | yes |  |
| `data.exclusions.listingIds` | string[] | yes |  |
| `data.exclusions.categories` | string[] | yes |  |
| `data.exclusions.setIds` | string[] | yes |  |
| `data.capabilities` | object | yes |  |
| `data.capabilities.outOfStockActions` | ListChannelAccountsItemCapabilitiesOutOfStockActionsItem[] | yes |  |
| `data.capabilities.nativeQuantity` | boolean | yes |  |
| `data.restock` | object | yes |  |
| `data.restock.autoRepublish` | boolean | yes | Republish automatically when stock returns (default on). |
| `data.restock.reactivatesInPlace` | boolean | yes | The marketplace brings the same listing back by itself (Etsy, Shopify, Whatnot, eBay): no setting applies. |
| `data.stockPush` | object | yes | What a manual stock edit on the item page does here (shared/constants/stock-push.ts): `own` is the account's choice (null = follows the store), `storeDefault` the store's, `effective` the one that applies. |
| `data.stockPush.effective` | string | yes | One of: `always` \| `never` \| `ask`. |
| `data.stockPush.own` | string | no | One of: `always` \| `never` \| `ask`. |
| `data.stockPush.storeDefault` | string | yes | One of: `always` \| `never` \| `ask`. |
| `data.isDefault` | boolean | yes | True when the account has no row of its own (its values are inherited, or the hard defaults). |
| `data.inherited` | boolean | yes | True when, having no row, the account takes the store's existing choice (inherit.ts): the most common settings across the store's accounts of this platform. Saving writes them as its own. |
| `data.updatedAt` | string | no |  |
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
      "accountId": "string",
      "platform": "string",
      "accountSlot": 0,
      "storefrontId": "string",
      "label": "string",
      "connected": true,
      "policy": {
        "quantityCap": 0,
        "quantityBuffer": 0,
        "syncQuantity": true,
        "outOfStockAction": "delete"
      },
      "effectiveOutOfStockAction": "delete",
      "exclusions": {
        "listingIds": [
          "string"
        ],
        "categories": [
          "string"
        ],
        "setIds": [
          "string"
        ]
      },
      "capabilities": {
        "outOfStockActions": [
          "delete"
        ],
        "nativeQuantity": true
      },
      "restock": {
        "autoRepublish": true,
        "reactivatesInPlace": true
      },
      "stockPush": {
        "effective": "always",
        "own": "always",
        "storeDefault": "always"
      },
      "isDefault": true,
      "inherited": true,
      "updatedAt": "2024-01-01T00:00:00Z"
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
curl -X GET "https://crossly.net/api/v1/channel-accounts" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/channel-accounts', {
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
    "https://crossly.net/api/v1/channel-accounts",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/channel-accounts", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/channel-accounts');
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

uri = URI('https://crossly.net/api/v1/channel-accounts')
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
    .uri(URI.create("https://crossly.net/api/v1/channel-accounts"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listchannelaccounts](https://crossly.net/docs/ref-listchannelaccounts). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
