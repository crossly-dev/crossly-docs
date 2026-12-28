<!-- Synced from https://crossly.net/docs/ref-createstorefrontconsignmentconsignoragreement.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A new agreement for a consignor (new terms, or their signature: `signed` + `signatureName`). Items taken in from now on use it; items already in keep the split they came in on.

> Read this page on crossly.net: **[crossly.net/docs/ref-createstorefrontconsignmentconsignoragreement](https://crossly.net/docs/ref-createstorefrontconsignmentconsignoragreement)**, the always-current version.

## A new agreement for a consignor (new terms, or their signature: `signed` + `signatureName`). Items taken in from now on use it; items already in keep the split they came in on.

**`POST https://crossly.net/api/v1/storefront/consignment/consignors/{id}/agreements`** — A new agreement for a consignor (new terms, or their signature: `signed` + `signatureName`). Items taken in from now on use it; items already in keep the split they came in on.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `terms` | object | yes |  |
| `terms.splitBps` | number | yes |  |
| `terms.minPriceCents` | number | yes |  |
| `terms.durationDays` | number | yes |  |
| `terms.unsoldAction` | string | yes | One of: `reduce` \| `return` \| `buyout` \| `donate`. |
| `signatureName` | string | no | The consignor's typed name; with `signed` it is their signature. |
| `signed` | boolean | no |  |

```json
{
  "terms": {
    "splitBps": 0,
    "minPriceCents": 0,
    "durationDays": 0,
    "unsoldAction": "reduce"
  },
  "signatureName": "string",
  "signed": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.consignorId` | string | yes |  |
| `data.terms` | object | yes |  |
| `data.terms.splitBps` | number | yes | The consignor's share of the sale price, basis points 0..10000. |
| `data.terms.minPriceCents` | number | no | The lowest price the store may sell for, cents; null = no floor. Also the buyout base. |
| `data.terms.durationDays` | number | yes | Days the store keeps an item before it is due. |
| `data.terms.unsoldAction` | string | yes | One of: `reduce` \| `return` \| `buyout` \| `donate`. |
| `data.signedAt` | string | no |  |
| `data.signatureName` | string | no |  |
| `data.createdAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "consignorId": "string",
    "terms": {
      "splitBps": 0,
      "minPriceCents": 0,
      "durationDays": 0,
      "unsoldAction": "reduce"
    },
    "signedAt": "string",
    "signatureName": "string",
    "createdAt": "string"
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
curl -X POST "https://crossly.net/api/v1/storefront/consignment/consignors/{id}/agreements" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"terms":{"splitBps":0,"minPriceCents":0,"durationDays":0,"unsoldAction":"reduce"},"signatureName":"string","signed":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront/consignment/consignors/{id}/agreements', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"terms":{"splitBps":0,"minPriceCents":0,"durationDays":0,"unsoldAction":"reduce"},"signatureName":"string","signed":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/storefront/consignment/consignors/{id}/agreements",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"terms": {"splitBps": 0, "minPriceCents": 0, "durationDays": 0, "unsoldAction": "reduce"}, "signatureName": "string", "signed": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/storefront/consignment/consignors/{id}/agreements", strings.NewReader(`{"terms":{"splitBps":0,"minPriceCents":0,"durationDays":0,"unsoldAction":"reduce"},"signatureName":"string","signed":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront/consignment/consignors/{id}/agreements');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"terms":{"splitBps":0,"minPriceCents":0,"durationDays":0,"unsoldAction":"reduce"},"signatureName":"string","signed":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/storefront/consignment/consignors/{id}/agreements')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"terms":{"splitBps":0,"minPriceCents":0,"durationDays":0,"unsoldAction":"reduce"},"signatureName":"string","signed":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/storefront/consignment/consignors/{id}/agreements"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"terms\":{\"splitBps\":0,\"minPriceCents\":0,\"durationDays\":0,\"unsoldAction\":\"reduce\"},\"signatureName\":\"string\",\"signed\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createstorefrontconsignmentconsignoragreement](https://crossly.net/docs/ref-createstorefrontconsignmentconsignoragreement). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
