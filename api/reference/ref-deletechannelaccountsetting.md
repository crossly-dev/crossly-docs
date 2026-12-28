<!-- Synced from https://crossly.net/docs/ref-deletechannelaccountsetting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Reset a platform account's settings in the store to the defaults (no cap, no buffer, sync on, end on sell-out, republish automatically).

> Read this page on crossly.net: **[crossly.net/docs/ref-deletechannelaccountsetting](https://crossly.net/docs/ref-deletechannelaccountsetting)**, the always-current version.

## Reset a platform account's settings in the store to the defaults (no cap, no buffer, sync on, end on sell-out, republish automatically).

**`DELETE https://crossly.net/api/v1/channel-accounts/{accountId}/settings`** — Reset a platform account's settings in the store to the defaults (no cap, no buffer, sync on, end on sell-out, republish automatically).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `accountId` | path | string | yes |  |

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
curl -X DELETE "https://crossly.net/api/v1/channel-accounts/{accountId}/settings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/channel-accounts/{accountId}/settings', {
  method: 'DELETE',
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
    "DELETE",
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
	req, _ := http.NewRequest("DELETE", "https://crossly.net/api/v1/channel-accounts/{accountId}/settings", nil)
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
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'DELETE');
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
req = Net::HTTP::Delete.new(uri)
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
    .method("DELETE", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-deletechannelaccountsetting](https://crossly.net/docs/ref-deletechannelaccountsetting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
