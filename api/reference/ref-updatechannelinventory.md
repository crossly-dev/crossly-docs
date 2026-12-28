<!-- Synced from https://crossly.net/docs/ref-updatechannelinventory.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Deprecated alias of PUT /api/v1/channel-accounts/:accountId/settings (removed next release).

> Read this page on crossly.net: **[crossly.net/docs/ref-updatechannelinventory](https://crossly.net/docs/ref-updatechannelinventory)**, the always-current version.

## Deprecated alias of PUT /api/v1/channel-accounts/:accountId/settings (removed next release).

**`PUT https://crossly.net/api/v1/channel-inventory/{platform}/{slot}`** — Deprecated alias of PUT /api/v1/channel-accounts/:accountId/settings (removed next release).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `platform` | path | string | yes |  |
| `slot` | path | integer | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `quantityCap` | number | no |  |
| `quantityBuffer` | number | no |  |
| `syncQuantity` | boolean | no |  |
| `outOfStockAction` | string | no | One of: `delete` \| `end` \| `zero`. |
| `excludedListingIds` | string[] | no |  |
| `excludedCategories` | string[] | no |  |
| `excludedSetIds` | string[] | no |  |
| `autoRepublish` | boolean | no | "Republish automatically when stock returns" for this account. |
| `stockPush` | string | no | "Push stock changes" for a manual stock edit on this account; null = follow the store default. One of: `always` \| `never` \| `ask`. |

```json
{
  "quantityCap": 0,
  "quantityBuffer": 0,
  "syncQuantity": true,
  "outOfStockAction": "delete",
  "excludedListingIds": [
    "string"
  ],
  "excludedCategories": [
    "string"
  ],
  "excludedSetIds": [
    "string"
  ],
  "autoRepublish": true,
  "stockPush": "always"
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/channel-accounts/{accountId}/settings`.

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
curl -X PUT "https://crossly.net/api/v1/channel-inventory/{platform}/{slot}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"quantityCap":0,"quantityBuffer":0,"syncQuantity":true,"outOfStockAction":"delete","excludedListingIds":["string"],"excludedCategories":["string"],"excludedSetIds":["string"],"autoRepublish":true,"stockPush":"always"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/channel-inventory/{platform}/{slot}', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"quantityCap":0,"quantityBuffer":0,"syncQuantity":true,"outOfStockAction":"delete","excludedListingIds":["string"],"excludedCategories":["string"],"excludedSetIds":["string"],"autoRepublish":true,"stockPush":"always"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/channel-inventory/{platform}/{slot}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"quantityCap": 0, "quantityBuffer": 0, "syncQuantity": True, "outOfStockAction": "delete", "excludedListingIds": ["string"], "excludedCategories": ["string"], "excludedSetIds": ["string"], "autoRepublish": True, "stockPush": "always"},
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
	"strings"
)

func main() {
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/channel-inventory/{platform}/{slot}", strings.NewReader(`{"quantityCap":0,"quantityBuffer":0,"syncQuantity":true,"outOfStockAction":"delete","excludedListingIds":["string"],"excludedCategories":["string"],"excludedSetIds":["string"],"autoRepublish":true,"stockPush":"always"}`))
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
	req.Header.Set("Content-Type", "application/json")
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/channel-inventory/{platform}/{slot}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"quantityCap":0,"quantityBuffer":0,"syncQuantity":true,"outOfStockAction":"delete","excludedListingIds":["string"],"excludedCategories":["string"],"excludedSetIds":["string"],"autoRepublish":true,"stockPush":"always"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/channel-inventory/{platform}/{slot}')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"quantityCap":0,"quantityBuffer":0,"syncQuantity":true,"outOfStockAction":"delete","excludedListingIds":["string"],"excludedCategories":["string"],"excludedSetIds":["string"],"autoRepublish":true,"stockPush":"always"}'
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
    .uri(URI.create("https://crossly.net/api/v1/channel-inventory/{platform}/{slot}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"quantityCap\":0,\"quantityBuffer\":0,\"syncQuantity\":true,\"outOfStockAction\":\"delete\",\"excludedListingIds\":[\"string\"],\"excludedCategories\":[\"string\"],\"excludedSetIds\":[\"string\"],\"autoRepublish\":true,\"stockPush\":\"always\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatechannelinventory](https://crossly.net/docs/ref-updatechannelinventory). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
