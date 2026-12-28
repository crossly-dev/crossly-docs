<!-- Synced from https://crossly.net/docs/ref-createconnectionebaybusinesspolicyturnon.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Turn on eBay Business Policies for an eBay account: opts it in (eBay can take up to 24 h), then Crossly sets up shipping, return and payment policies and publishes the listings that were waiting. Already on: no change.

> Read this page on crossly.net: **[crossly.net/docs/ref-createconnectionebaybusinesspolicyturnon](https://crossly.net/docs/ref-createconnectionebaybusinesspolicyturnon)**, the always-current version.

## Turn on eBay Business Policies for an eBay account: opts it in (eBay can take up to 24 h), then Crossly sets up shipping, return and payment policies and publishes the listings that were waiting. Already on: no change.

**`POST https://crossly.net/api/v1/connections/{accountId}/ebay-business-policies/turn-on`** — Turn on eBay Business Policies for an eBay account: opts it in (eBay can take up to 24 h), then Crossly sets up shipping, return and payment policies and publishes the listings that were waiting. Already on: no change.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `accountId` | path | string | yes | The eBay OAuth connection id (GET /v1/connections). |

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/connections/{accountId}/ebay-business-policies`.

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
curl -X POST "https://crossly.net/api/v1/connections/{accountId}/ebay-business-policies/turn-on" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/connections/{accountId}/ebay-business-policies/turn-on', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/connections/{accountId}/ebay-business-policies/turn-on",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/connections/{accountId}/ebay-business-policies/turn-on", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/connections/{accountId}/ebay-business-policies/turn-on');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/connections/{accountId}/ebay-business-policies/turn-on')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/connections/{accountId}/ebay-business-policies/turn-on"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createconnectionebaybusinesspolicyturnon](https://crossly.net/docs/ref-createconnectionebaybusinesspolicyturnon). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
