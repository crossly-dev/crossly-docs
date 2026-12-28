<!-- Synced from https://crossly.net/docs/ref-createinventorylabelprint.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Print inventory labels: SKU / QR labels for items, or bin labels for locations.

> Read this page on crossly.net: **[crossly.net/docs/ref-createinventorylabelprint](https://crossly.net/docs/ref-createinventorylabelprint)**, the always-current version.

## Print inventory labels: SKU / QR labels for items, or bin labels for locations.

**`POST https://crossly.net/api/v1/inventory/labels/print`** — Print inventory labels: SKU / QR labels for items, or bin labels for locations.

Send `itemIds` OR `locationIds` (up to 500), optionally `template`, `fields` and `copies` (1-10); a missing template or field list is the store's default. Every label carries a QR of the item's (or location's) Crossly page, and a Code 128 barcode of its SKU (location code) where the template has one. Sent to your print station (the Crossly desktop app includes one) when it is online and prints the size: `{ mode: "agent", jobId, pdfUrl }`; otherwise, or with `pdfOnly`, `{ mode: "pdf", url, reason }`, a signed PDF link valid 10 minutes. Templates: `sku_qr_2x1` (2 × 1 in roll, QR + text), `sku_barcode_2x1` (2 × 1 in roll, Code 128 of the SKU), `bin_4x6` (4 × 6 in: code large, QR, barcode), `avery_5160` (Letter sheet of 30). Fields: `title`, `sku`, `price`, `location`, `size`. 404 when an id is not yours.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `itemIds` | string[] | no |  |
| `locationIds` | string[] | no |  |
| `template` | string | no | One of: `sku_qr_2x1` \| `sku_barcode_2x1` \| `bin_4x6` \| `avery_5160`. |
| `fields` | CreateInventoryLabelPrintRequestFieldsItem[] | no |  |
| `copies` | number | no |  |
| `agentId` | string | no |  |
| `printerName` | string | no |  |
| `pdfOnly` | boolean | no | Skip the print station: return the PDF link. |

```json
{
  "itemIds": [
    "string"
  ],
  "locationIds": [
    "string"
  ],
  "template": "sku_qr_2x1",
  "fields": [
    "location"
  ],
  "copies": 0,
  "agentId": "string",
  "printerName": "string",
  "pdfOnly": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.mode` | string | yes |  |
| `data.jobId` | string | no |  |
| `data.agentId` | string | no |  |
| `data.template` | string | yes | One of: `sku_qr_2x1` \| `sku_barcode_2x1` \| `bin_4x6` \| `avery_5160`. |
| `data.count` | number | yes |  |
| `data.delivered` | boolean | no |  |
| `data.pdfUrl` | string | no |  |
| `data.url` | string | no |  |
| `data.reason` | string | no | One of: `media` \| `no_agent` \| `offline` \| `not_capable` \| `pdf_requested`. |
| `data.message` | string | no |  |

```json
{
  "data": {
    "mode": "string",
    "jobId": "string",
    "agentId": "string",
    "template": "sku_qr_2x1",
    "count": 0,
    "delivered": true,
    "pdfUrl": "string",
    "url": "string",
    "reason": "media",
    "message": "string"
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
curl -X POST "https://crossly.net/api/v1/inventory/labels/print" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"itemIds":["string"],"locationIds":["string"],"template":"sku_qr_2x1","fields":["location"],"copies":0,"agentId":"string","printerName":"string","pdfOnly":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inventory/labels/print', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"itemIds":["string"],"locationIds":["string"],"template":"sku_qr_2x1","fields":["location"],"copies":0,"agentId":"string","printerName":"string","pdfOnly":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/inventory/labels/print",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"itemIds": ["string"], "locationIds": ["string"], "template": "sku_qr_2x1", "fields": ["location"], "copies": 0, "agentId": "string", "printerName": "string", "pdfOnly": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/inventory/labels/print", strings.NewReader(`{"itemIds":["string"],"locationIds":["string"],"template":"sku_qr_2x1","fields":["location"],"copies":0,"agentId":"string","printerName":"string","pdfOnly":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inventory/labels/print');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"itemIds":["string"],"locationIds":["string"],"template":"sku_qr_2x1","fields":["location"],"copies":0,"agentId":"string","printerName":"string","pdfOnly":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/inventory/labels/print')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"itemIds":["string"],"locationIds":["string"],"template":"sku_qr_2x1","fields":["location"],"copies":0,"agentId":"string","printerName":"string","pdfOnly":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/inventory/labels/print"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"itemIds\":[\"string\"],\"locationIds\":[\"string\"],\"template\":\"sku_qr_2x1\",\"fields\":[\"location\"],\"copies\":0,\"agentId\":\"string\",\"printerName\":\"string\",\"pdfOnly\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createinventorylabelprint](https://crossly.net/docs/ref-createinventorylabelprint). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
