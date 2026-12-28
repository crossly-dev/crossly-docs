<!-- Synced from https://crossly.net/docs/ref-getcosmdesignerterm.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# GET /v1/cosm/designer/terms

> Read this page on crossly.net: **[crossly.net/docs/ref-getcosmdesignerterm](https://crossly.net/docs/ref-getcosmdesignerterm)**, the always-current version.

## GET /v1/cosm/designer/terms

**`GET https://crossly.net/api/v1/cosm/designer/terms`**

The published terms for a design: resale, price window, secondary royalty and collaborator splits. Also reports the platform rates a designer does not control, and whether the terms are enforceable on chain — inside Crossly every rule is enforced, but a third-party marketplace honours a royalty voluntarily at best.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `cosmeticId` | query | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.policy` | object | no |  |
| `data.policy.version` | number | yes |  |
| `data.policy.resaleAllowed` | boolean | yes |  |
| `data.policy.maxResaleBaseUnits` | string | no |  |
| `data.policy.minResaleBaseUnits` | string | no |  |
| `data.policy.secondaryRoyaltyBps` | number | yes |  |
| `data.policy.chainEnforceable` | boolean | yes |  |
| `data.policy.frozen` | boolean | yes |  |
| `data.chainUnlocked` | boolean | yes |  |
| `data.rates` | object | yes |  |
| `data.rates.primaryCosmShareBps` | number | yes |  |
| `data.rates.primaryCashShareBps` | number | yes |  |
| `data.rates.maxSecondaryRoyaltyBps` | number | yes |  |
| `data.rates.chainUnlockFeeBaseUnits` | string | yes |  |

```json
{
  "data": {
    "policy": {
      "version": 0,
      "resaleAllowed": true,
      "maxResaleBaseUnits": "string",
      "minResaleBaseUnits": "string",
      "secondaryRoyaltyBps": 0,
      "chainEnforceable": true,
      "frozen": true
    },
    "chainUnlocked": true,
    "rates": {
      "primaryCosmShareBps": 0,
      "primaryCashShareBps": 0,
      "maxSecondaryRoyaltyBps": 0,
      "chainUnlockFeeBaseUnits": "string"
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
curl -X GET "https://crossly.net/api/v1/cosm/designer/terms?cosmeticId=<cosmeticId>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/cosm/designer/terms?cosmeticId=<cosmeticId>', {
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
    "https://crossly.net/api/v1/cosm/designer/terms?cosmeticId=<cosmeticId>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/cosm/designer/terms?cosmeticId=<cosmeticId>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/cosm/designer/terms?cosmeticId=<cosmeticId>');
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

uri = URI('https://crossly.net/api/v1/cosm/designer/terms?cosmeticId=<cosmeticId>')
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
    .uri(URI.create("https://crossly.net/api/v1/cosm/designer/terms?cosmeticId=<cosmeticId>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getcosmdesignerterm](https://crossly.net/docs/ref-getcosmdesignerterm). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
