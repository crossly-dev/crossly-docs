<!-- Synced from https://crossly.net/docs/ref-getstorecreditaccount.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One buyer’s store credit account with its entry history: issued, spent at checkout, returned on refunds, expired and adjusted.

> Read this page on crossly.net: **[crossly.net/docs/ref-getstorecreditaccount](https://crossly.net/docs/ref-getstorecreditaccount)**, the always-current version.

## One buyer’s store credit account with its entry history: issued, spent at checkout, returned on refunds, expired and adjusted.

**`GET https://crossly.net/api/v1/store-credit/accounts/{id}`** — One buyer’s store credit account with its entry history: issued, spent at checkout, returned on refunds, expired and adjusted.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.account` | object | yes |  |
| `data.account.id` | string | yes |  |
| `data.account.storeId` | string | yes |  |
| `data.account.buyerId` | string | yes |  |
| `data.account.buyerName` | string | yes |  |
| `data.account.balanceCents` | number | yes |  |
| `data.account.currency` | string | yes |  |
| `data.account.nextExpiryAt` | string | no | The soonest date some of the balance lapses, or null. |
| `data.account.updatedAt` | string | yes |  |
| `data.entries` | CreateStoreCreditResponseDataEntry[] | yes |  |
| `data.entries.id` | string | yes |  |
| `data.entries.deltaCents` | number | yes |  |
| `data.entries.reason` | string | yes | One of: `gift_card` \| `return` \| `expiry` \| `loyalty_reward` \| `goodwill` \| `order_spend` \| `order_refund` \| `adjust`. |
| `data.entries.refType` | string | no |  |
| `data.entries.refId` | string | no |  |
| `data.entries.remainingCents` | number | yes |  |
| `data.entries.expiresAt` | string | no |  |
| `data.entries.note` | string | no |  |
| `data.entries.createdBy` | string | no |  |
| `data.entries.createdAt` | string | yes |  |

```json
{
  "data": {
    "account": {
      "id": "string",
      "storeId": "string",
      "buyerId": "string",
      "buyerName": "string",
      "balanceCents": 0,
      "currency": "string",
      "nextExpiryAt": "string",
      "updatedAt": "string"
    },
    "entries": [
      {
        "id": "string",
        "deltaCents": 0,
        "reason": "gift_card",
        "refType": "string",
        "refId": "string",
        "remainingCents": 0,
        "expiresAt": "string",
        "note": "string",
        "createdBy": "string",
        "createdAt": "string"
      }
    ]
  }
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
curl -X GET "https://crossly.net/api/v1/store-credit/accounts/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/store-credit/accounts/{id}', {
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
    "https://crossly.net/api/v1/store-credit/accounts/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/store-credit/accounts/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/store-credit/accounts/{id}');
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

uri = URI('https://crossly.net/api/v1/store-credit/accounts/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/store-credit/accounts/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getstorecreditaccount](https://crossly.net/docs/ref-getstorecreditaccount). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
