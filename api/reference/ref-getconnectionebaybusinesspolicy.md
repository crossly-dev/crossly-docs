<!-- Synced from https://crossly.net/docs/ref-getconnectionebaybusinesspolicy.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Whether an eBay account uses Business Policies (off, turning_on, on), and the publishes waiting for them.

> Read this page on crossly.net: **[crossly.net/docs/ref-getconnectionebaybusinesspolicy](https://crossly.net/docs/ref-getconnectionebaybusinesspolicy)**, the always-current version.

## Whether an eBay account uses Business Policies (off, turning_on, on), and the publishes waiting for them.

**`GET https://crossly.net/api/v1/connections/{accountId}/ebay-business-policies`** — Whether an eBay account uses Business Policies (off, turning_on, on), and the publishes waiting for them.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `accountId` | path | string | yes | The eBay OAuth connection id (GET /v1/connections). |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.connectionId` | string | yes |  |
| `data.marketplaceId` | string | yes | EBAY_US, EBAY_GB, ... |
| `data.status` | string | yes | One of: `unknown` \| `off` \| `on` \| `turning_on`. |
| `data.optInRequestedAt` | string | no |  |
| `data.optInSource` | string | no | One of: `seller` \| `auto`. |
| `data.activeAt` | string | no |  |
| `data.checkedAt` | string | no |  |
| `data.policiesReady` | boolean | yes | The three policies were set up after it turned on (EBAY_US; elsewhere the seller's own Seller Hub policies). |
| `data.heldListings` | number | yes | Publishes waiting for it to turn on. |
| `data.lastError` | string | no |  |
| `data.copy` | object | yes |  |
| `data.copy.title` | string | yes |  |
| `data.copy.body` | string | yes |  |
| `data.copy.actionLabel` | string | no | The one-click button's label; null when there is nothing to press. |

```json
{
  "data": {
    "connectionId": "string",
    "marketplaceId": "string",
    "status": "unknown",
    "optInRequestedAt": "string",
    "optInSource": "seller",
    "activeAt": "string",
    "checkedAt": "string",
    "policiesReady": true,
    "heldListings": 0,
    "lastError": "string",
    "copy": {
      "title": "string",
      "body": "string",
      "actionLabel": "string"
    }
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
curl -X GET "https://crossly.net/api/v1/connections/{accountId}/ebay-business-policies" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/connections/{accountId}/ebay-business-policies', {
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
    "https://crossly.net/api/v1/connections/{accountId}/ebay-business-policies",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/connections/{accountId}/ebay-business-policies", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/connections/{accountId}/ebay-business-policies');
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

uri = URI('https://crossly.net/api/v1/connections/{accountId}/ebay-business-policies')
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
    .uri(URI.create("https://crossly.net/api/v1/connections/{accountId}/ebay-business-policies"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getconnectionebaybusinesspolicy](https://crossly.net/docs/ref-getconnectionebaybusinesspolicy). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
