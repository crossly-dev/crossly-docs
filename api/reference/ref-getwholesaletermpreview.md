<!-- Synced from https://crossly.net/docs/ref-getwholesaletermpreview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The trade terms that apply to a catalog item (?catalogId&platformListingId), a catalog (?catalogId) or the trade profile alone, each with its source (item, catalog, profile, default), plus the return, payment and shipping policies they resolve to.

> Read this page on crossly.net: **[crossly.net/docs/ref-getwholesaletermpreview](https://crossly.net/docs/ref-getwholesaletermpreview)**, the always-current version.

## The trade terms that apply to a catalog item (?catalogId&platformListingId), a catalog (?catalogId) or the trade profile alone, each with its source (item, catalog, profile, default), plus the return, payment and shipping policies they resolve to.

**`GET https://crossly.net/api/v1/wholesale/terms/preview`** — The trade terms that apply to a catalog item (?catalogId&platformListingId), a catalog (?catalogId) or the trade profile alone, each with its source (item, catalog, profile, default), plus the return, payment and shipping policies they resolve to.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `catalogId` | query | string | no |  |
| `platformListingId` | query | string | no |  |
| `storefrontId` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.scope` | string | yes | One of: `item` \| `catalog` \| `profile`. |
| `data.catalogId` | string | no |  |
| `data.platformListingId` | string | no |  |
| `data.storefrontId` | string | no |  |
| `data.terms` | object | yes |  |
| `data.terms.moq` | object | yes |  |
| `data.terms.casePack` | object | yes |  |
| `data.terms.leadTimeDays` | object | yes |  |
| `data.terms.verifiedOnly` | object | yes |  |
| `data.terms.priceVisibility` | object | yes |  |
| `data.terms.returnPresetId` | object | yes |  |
| `data.terms.paymentPresetId` | object | yes |  |
| `data.terms.shippingPresetId` | object | yes |  |
| `data.terms.orderMinCents` | object | yes |  |
| `data.terms.maxPerOrder` | object | yes |  |
| `data.terms.backorder` | object | yes |  |
| `data.terms.restockEta` | object | yes |  |

```json
{
  "data": {
    "scope": "item",
    "catalogId": "string",
    "platformListingId": "string",
    "storefrontId": "string",
    "terms": {
      "moq": {
        "value": 0,
        "source": "default"
      },
      "casePack": {
        "value": 0,
        "source": "default"
      },
      "leadTimeDays": {
        "value": 0,
        "source": "default"
      },
      "verifiedOnly": {
        "value": true,
        "source": "default"
      },
      "priceVisibility": {
        "value": "approved",
        "source": "default"
      },
      "returnPresetId": {
        "value": "string",
        "source": "default"
      },
      "paymentPresetId": {
        "value": "string",
        "source": "default"
      },
      "shippingPresetId": {
        "value": "string",
        "source": "default"
      },
      "orderMinCents": {
        "value": 0,
        "source": "default"
      },
      "maxPerOrder": {
        "value": 0,
        "source": "default"
      },
      "backorder": {
        "value": "allow",
        "source": "default"
      },
      "restockEta": {
        "value": "string",
        "source": "default"
      }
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
curl -X GET "https://crossly.net/api/v1/wholesale/terms/preview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/terms/preview', {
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
    "https://crossly.net/api/v1/wholesale/terms/preview",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/wholesale/terms/preview", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/terms/preview');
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

uri = URI('https://crossly.net/api/v1/wholesale/terms/preview')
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
    .uri(URI.create("https://crossly.net/api/v1/wholesale/terms/preview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getwholesaletermpreview](https://crossly.net/docs/ref-getwholesaletermpreview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
