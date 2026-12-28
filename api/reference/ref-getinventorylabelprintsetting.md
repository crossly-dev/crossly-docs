<!-- Synced from https://crossly.net/docs/ref-getinventorylabelprintsetting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The store's default label template and fields, and every template.

> Read this page on crossly.net: **[crossly.net/docs/ref-getinventorylabelprintsetting](https://crossly.net/docs/ref-getinventorylabelprintsetting)**, the always-current version.

## The store's default label template and fields, and every template.

**`GET https://crossly.net/api/v1/inventory/labels/print-settings`** — The store's default label template and fields, and every template.

What Print labels starts with when a print names no template or fields. Templates: `sku_qr_2x1` (2 × 1 in roll, QR + text), `sku_barcode_2x1` (2 × 1 in roll, Code 128 of the SKU), `bin_4x6` (4 × 6 in: code large, QR, barcode), `avery_5160` (Letter sheet of 30). Fields: `title`, `sku`, `price`, `location`, `size`.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.defaults` | object | yes |  |
| `data.defaults.template` | string | yes | One of: `sku_qr_2x1` \| `sku_barcode_2x1` \| `bin_4x6` \| `avery_5160`. |
| `data.defaults.fields` | GetInventoryLabelPrintSettingResponseDataDefaultsFieldsItem[] | yes |  |
| `data.templates` | GetInventoryLabelPrintSettingResponseDataTemplates[] | yes | Every template, for the pickers. |
| `data.templates.id` | string | yes | One of: `sku_qr_2x1` \| `sku_barcode_2x1` \| `bin_4x6` \| `avery_5160`. |
| `data.templates.label` | string | yes |  |
| `data.templates.hint` | string | yes |  |
| `data.templates.pageWPt` | number | yes | The page, in PDF points (72 per inch). |
| `data.templates.pageHPt` | number | yes |  |
| `data.templates.cellWPt` | number | yes | One label on the page. |
| `data.templates.cellHPt` | number | yes |  |
| `data.templates.cols` | number | yes |  |
| `data.templates.rows` | number | yes |  |
| `data.templates.marginLeftPt` | number | yes | A sheet's first cell: from the page's left and top edges. |
| `data.templates.marginTopPt` | number | yes |  |
| `data.templates.gapXPt` | number | yes | Between cells. |
| `data.templates.gapYPt` | number | yes |  |
| `data.templates.media` | string | no | What the print station is asked to load; null = no agent prints this size yet, the PDF only. One of: `4x6` \| `letter` \| `a4` \| `2x2` \| `1x1` \| `2x3.5`. |
| `data.templates.layout` | string | yes | What goes on the label. One of: `bin` \| `barcode` \| `qr`. |

```json
{
  "data": {
    "defaults": {
      "template": "sku_qr_2x1",
      "fields": [
        "location"
      ]
    },
    "templates": [
      {
        "id": "sku_qr_2x1",
        "label": "string",
        "hint": "string",
        "pageWPt": 0,
        "pageHPt": 0,
        "cellWPt": 0,
        "cellHPt": 0,
        "cols": 0,
        "rows": 0,
        "marginLeftPt": 0,
        "marginTopPt": 0,
        "gapXPt": 0,
        "gapYPt": 0,
        "media": "4x6",
        "layout": "bin"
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
curl -X GET "https://crossly.net/api/v1/inventory/labels/print-settings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inventory/labels/print-settings', {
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
    "https://crossly.net/api/v1/inventory/labels/print-settings",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/inventory/labels/print-settings", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inventory/labels/print-settings');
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

uri = URI('https://crossly.net/api/v1/inventory/labels/print-settings')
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
    .uri(URI.create("https://crossly.net/api/v1/inventory/labels/print-settings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getinventorylabelprintsetting](https://crossly.net/docs/ref-getinventorylabelprintsetting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
