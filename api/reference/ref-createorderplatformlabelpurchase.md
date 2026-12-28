<!-- Synced from https://crossly.net/docs/ref-createorderplatformlabelpurchase.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Buy a replacement / extra marketplace label, or have the marketplace generate it, and record it.

> Read this page on crossly.net: **[crossly.net/docs/ref-createorderplatformlabelpurchase](https://crossly.net/docs/ref-createorderplatformlabelpurchase)**, the always-current version.

## Buy a replacement / extra marketplace label, or have the marketplace generate it, and record it.

**`POST https://crossly.net/api/v1/orders/{id}/platform-label/purchase`** — Buy a replacement / extra marketplace label, or have the marketplace generate it, and record it.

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
| `shipment` | object | no |  |
| `shipment.shipmentId` | string | yes |  |
| `shipment.status` | string | no |  |
| `shipment.labelUrl` | string | no |  |
| `shipment.trackingNumber` | string | no |  |
| `shipment.trackingUrl` | string | no |  |
| `shipment.carrier` | string | no |  |
| `shipment.service` | string | no |  |
| `shipment.canGenerateLabel` | boolean | yes |  |
| `shipment.requiresFlatRateBoxSelection` | boolean | yes |  |
| `shipment.weightOz` | number | no |  |
| `shipment.dimensionsIn` | object | no |  |
| `shipment.dimensionsIn.length` | number | yes |  |
| `shipment.dimensionsIn.width` | number | yes |  |
| `shipment.dimensionsIn.height` | number | yes |  |
| `recorded` | boolean | no |  |
| `ok` | boolean | no |  |
| `downloadUrl` | string | no | Absent for an additional label, which Poshmark delivers only by email. |
| `emailOnly` | boolean | no | True when the label exists only in the seller's inbox. |
| `labelUrl` | string | no |  |
| `trackingNumber` | string | no |  |
| `carrier` | string | no |  |
| `service` | string | no |  |
| `documentKind` | string | no |  |
| `webUrl` | string | no |  |
| `pending` | boolean | no |  |
| `message` | string | no |  |

```json
{
  "shipment": {
    "shipmentId": "string",
    "status": "string",
    "labelUrl": "string",
    "trackingNumber": "string",
    "trackingUrl": "string",
    "carrier": "string",
    "service": "string",
    "canGenerateLabel": true,
    "requiresFlatRateBoxSelection": true,
    "weightOz": 0,
    "dimensionsIn": {
      "length": 0,
      "width": 0,
      "height": 0
    }
  },
  "recorded": true,
  "ok": true,
  "downloadUrl": "string",
  "emailOnly": true,
  "labelUrl": "string",
  "trackingNumber": "string",
  "carrier": "string",
  "service": "string",
  "documentKind": "string",
  "webUrl": "string",
  "pending": true,
  "message": "string"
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
curl -X POST "https://crossly.net/api/v1/orders/{id}/platform-label/purchase" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/orders/{id}/platform-label/purchase', {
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
    "https://crossly.net/api/v1/orders/{id}/platform-label/purchase",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/orders/{id}/platform-label/purchase", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/orders/{id}/platform-label/purchase');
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

uri = URI('https://crossly.net/api/v1/orders/{id}/platform-label/purchase')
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
    .uri(URI.create("https://crossly.net/api/v1/orders/{id}/platform-label/purchase"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createorderplatformlabelpurchase](https://crossly.net/docs/ref-createorderplatformlabelpurchase). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
