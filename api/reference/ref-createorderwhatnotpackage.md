<!-- Synced from https://crossly.net/docs/ref-createorderwhatnotpackage.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Save a Whatnot shipment package (weight oz, box inches).

> Read this page on crossly.net: **[crossly.net/docs/ref-createorderwhatnotpackage](https://crossly.net/docs/ref-createorderwhatnotpackage)**, the always-current version.

## Save a Whatnot shipment package (weight oz, box inches).

**`POST https://crossly.net/api/v1/orders/{id}/whatnot/package`** — Save a Whatnot shipment package (weight oz, box inches).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `weightOz` | number | yes |  |
| `lengthIn` | number | no |  |
| `widthIn` | number | no |  |
| `heightIn` | number | no |  |
| `acceptCostCents` | number | no | Cents the seller has agreed Whatnot may charge for this change. |

```json
{
  "weightOz": 0,
  "lengthIn": 0,
  "widthIn": 0,
  "heightIn": 0,
  "acceptCostCents": 0
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/orders/{id}/platform-label/state`.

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
  "recorded": true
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
curl -X POST "https://crossly.net/api/v1/orders/{id}/whatnot/package" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"weightOz":0,"lengthIn":0,"widthIn":0,"heightIn":0,"acceptCostCents":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/orders/{id}/whatnot/package', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"weightOz":0,"lengthIn":0,"widthIn":0,"heightIn":0,"acceptCostCents":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/orders/{id}/whatnot/package",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"weightOz": 0, "lengthIn": 0, "widthIn": 0, "heightIn": 0, "acceptCostCents": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/orders/{id}/whatnot/package", strings.NewReader(`{"weightOz":0,"lengthIn":0,"widthIn":0,"heightIn":0,"acceptCostCents":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/orders/{id}/whatnot/package');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"weightOz":0,"lengthIn":0,"widthIn":0,"heightIn":0,"acceptCostCents":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/orders/{id}/whatnot/package')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"weightOz":0,"lengthIn":0,"widthIn":0,"heightIn":0,"acceptCostCents":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/orders/{id}/whatnot/package"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"weightOz\":0,\"lengthIn\":0,\"widthIn\":0,\"heightIn\":0,\"acceptCostCents\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createorderwhatnotpackage](https://crossly.net/docs/ref-createorderwhatnotpackage). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
