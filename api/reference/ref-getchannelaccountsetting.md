<!-- Synced from https://crossly.net/docs/ref-getchannelaccountsetting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Get one platform account's inventory and restock settings in the store.

> Read this page on crossly.net: **[crossly.net/docs/ref-getchannelaccountsetting](https://crossly.net/docs/ref-getchannelaccountsetting)**, the always-current version.

## Get one platform account's inventory and restock settings in the store.

**`GET https://crossly.net/api/v1/channel-accounts/{accountId}/settings`** — Get one platform account's inventory and restock settings in the store.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `accountId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `accountId` | string | no | The account's own id (the cog's id); null for a legacy channel row with no account left. |
| `platform` | string | yes |  |
| `accountSlot` | number | yes |  |
| `storefrontId` | string | no | The store these settings belong to (null = a seller with no store yet). |
| `label` | string | no | Account name to show, when we know one. |
| `connected` | boolean | yes | A live connection exists for this account (false = settings kept for a disconnected account). |
| `policy` | object | yes |  |
| `policy.quantityCap` | number | no | Show at most this many on the channel. null = no cap. |
| `policy.quantityBuffer` | number | yes | Units held back from this channel. 0 = none. |
| `policy.syncQuantity` | boolean | yes | false = never push a count to this channel (the out-of-stock action still runs). |
| `policy.outOfStockAction` | string | yes | One of: `delete` \| `end` \| `zero`. |
| `effectiveOutOfStockAction` | string | yes | What will actually run on sell-out (the requested action, or 'end' where the platform can't). One of: `delete` \| `end` \| `zero`. |
| `exclusions` | object | yes |  |
| `exclusions.listingIds` | string[] | yes |  |
| `exclusions.categories` | string[] | yes |  |
| `exclusions.setIds` | string[] | yes |  |
| `capabilities` | object | yes |  |
| `capabilities.outOfStockActions` | ListChannelAccountsItemCapabilitiesOutOfStockActionsItem[] | yes |  |
| `capabilities.nativeQuantity` | boolean | yes |  |
| `restock` | object | yes |  |
| `restock.autoRepublish` | boolean | yes | Republish automatically when stock returns (default on). |
| `restock.reactivatesInPlace` | boolean | yes | The marketplace brings the same listing back by itself (Etsy, Shopify, Whatnot, eBay): no setting applies. |
| `stockPush` | object | yes | What a manual stock edit on the item page does here (shared/constants/stock-push.ts): `own` is the account's choice (null = follows the store), `storeDefault` the store's, `effective` the one that applies. |
| `stockPush.effective` | string | yes | One of: `always` \| `never` \| `ask`. |
| `stockPush.own` | string | no | One of: `always` \| `never` \| `ask`. |
| `stockPush.storeDefault` | string | yes | One of: `always` \| `never` \| `ask`. |
| `isDefault` | boolean | yes | True when the account has no row of its own (its values are inherited, or the hard defaults). |
| `inherited` | boolean | yes | True when, having no row, the account takes the store's existing choice (inherit.ts): the most common settings across the store's accounts of this platform. Saving writes them as its own. |
| `updatedAt` | string | no |  |

```json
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
curl -X GET "https://crossly.net/api/v1/channel-accounts/{accountId}/settings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/channel-accounts/{accountId}/settings', {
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
    "https://crossly.net/api/v1/channel-accounts/{accountId}/settings",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/channel-accounts/{accountId}/settings", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/channel-accounts/{accountId}/settings');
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

uri = URI('https://crossly.net/api/v1/channel-accounts/{accountId}/settings')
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
    .uri(URI.create("https://crossly.net/api/v1/channel-accounts/{accountId}/settings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getchannelaccountsetting](https://crossly.net/docs/ref-getchannelaccountsetting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
