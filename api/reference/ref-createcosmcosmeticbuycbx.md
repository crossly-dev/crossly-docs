<!-- Synced from https://crossly.net/docs/ref-createcosmcosmeticbuycbx.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Buy a dollar-priced cosmetic, paying in CBX.

> Read this page on crossly.net: **[crossly.net/docs/ref-createcosmcosmeticbuycbx](https://crossly.net/docs/ref-createcosmcosmeticbuycbx)**, the always-current version.

## Buy a dollar-priced cosmetic, paying in CBX.

**`POST https://crossly.net/api/v1/cosm/cosmetics/{id}/buy-cbx`** — Buy a dollar-priced cosmetic, paying in CBX.

The SKU's `priceCents` is paid from the subject's EARNED CBX at spot. `requestKey` (8-64 chars, one per purchase attempt) makes a retry the same purchase. If the grant fails after payment — sold out, already held — the CBX spend is reversed. Refuses an earned (COSM) or stake-exclusive SKU.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `subjectId` | string | yes |  |
| `requestKey` | string | yes |  |

```json
{
  "subjectId": "string",
  "requestKey": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.ownership` | object | yes |  |
| `data.ownership.id` | string | yes |  |
| `data.ownership.acquiredAt` | string | yes |  |
| `data.ownership.cosmeticId` | string | yes |  |
| `data.ownership.merchantId` | string | yes |  |
| `data.ownership.retiredAt` | string | no |  |
| `data.ownership.subjectId` | string | yes |  |
| `data.ownership.acquiredVia` | string | yes |  |
| `data.ownership.bound` | boolean | yes |  |
| `data.ownership.paidCents` | number | no |  |
| `data.ownership.ledgerId` | string | no |  |
| `data.ownership.editionNumber` | number | no |  |
| `data.ownership.paymentRef` | string | no |  |
| `data.ownership.retiredReason` | string | no |  |
| `data.ownership.requestRef` | string | no |  |
| `data.ownerships` | CreateCosmCosmeticBuyCbxResponseDataOwnership[] | yes |  |
| `data.ownerships.id` | string | yes |  |
| `data.ownerships.acquiredAt` | string | yes |  |
| `data.ownerships.cosmeticId` | string | yes |  |
| `data.ownerships.merchantId` | string | yes |  |
| `data.ownerships.retiredAt` | string | no |  |
| `data.ownerships.subjectId` | string | yes |  |
| `data.ownerships.acquiredVia` | string | yes |  |
| `data.ownerships.bound` | boolean | yes |  |
| `data.ownerships.paidCents` | number | no |  |
| `data.ownerships.ledgerId` | string | no |  |
| `data.ownerships.editionNumber` | number | no |  |
| `data.ownerships.paymentRef` | string | no |  |
| `data.ownerships.retiredReason` | string | no |  |
| `data.ownerships.requestRef` | string | no |  |
| `data.paidCents` | number | yes |  |
| `data.paidBaseUnits` | string | yes |  |

```json
{
  "data": {
    "ownership": {
      "id": "string",
      "acquiredAt": "2024-01-01T00:00:00Z",
      "cosmeticId": "string",
      "merchantId": "string",
      "retiredAt": "2024-01-01T00:00:00Z",
      "subjectId": "string",
      "acquiredVia": "string",
      "bound": true,
      "paidCents": 0,
      "ledgerId": "string",
      "editionNumber": 0,
      "paymentRef": "string",
      "retiredReason": "string",
      "requestRef": "string"
    },
    "ownerships": [
      {
        "id": "string",
        "acquiredAt": "2024-01-01T00:00:00Z",
        "cosmeticId": "string",
        "merchantId": "string",
        "retiredAt": "2024-01-01T00:00:00Z",
        "subjectId": "string",
        "acquiredVia": "string",
        "bound": true,
        "paidCents": 0,
        "ledgerId": "string",
        "editionNumber": 0,
        "paymentRef": "string",
        "retiredReason": "string",
        "requestRef": "string"
      }
    ],
    "paidCents": 0,
    "paidBaseUnits": "string"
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
curl -X POST "https://crossly.net/api/v1/cosm/cosmetics/{id}/buy-cbx" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"subjectId":"string","requestKey":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/cosm/cosmetics/{id}/buy-cbx', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"subjectId":"string","requestKey":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/cosm/cosmetics/{id}/buy-cbx",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"subjectId": "string", "requestKey": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/cosm/cosmetics/{id}/buy-cbx", strings.NewReader(`{"subjectId":"string","requestKey":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/cosm/cosmetics/{id}/buy-cbx');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"subjectId":"string","requestKey":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/cosm/cosmetics/{id}/buy-cbx')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"subjectId":"string","requestKey":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/cosm/cosmetics/{id}/buy-cbx"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"subjectId\":\"string\",\"requestKey\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createcosmcosmeticbuycbx](https://crossly.net/docs/ref-createcosmcosmeticbuycbx). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
