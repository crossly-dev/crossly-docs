<!-- Synced from https://crossly.net/docs/ref-createorderrate.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Crossly Shipping rate quote for an order.

> Read this page on crossly.net: **[crossly.net/docs/ref-createorderrate](https://crossly.net/docs/ref-createorderrate)**, the always-current version.

## Crossly Shipping rate quote for an order.

**`POST https://crossly.net/api/v1/orders/{id}/rates`** — Crossly Shipping rate quote for an order.

Optional add-ons, priced into every quoted rate and carried by the label bought from one: `insurance` ({ amountCents }, null = none), `signature` (none | standard | adult) and, for a label that crosses a border, `customs` ({ contentsType, items[{ description, quantity, valueCents, hsCode?, originCountry, weightOz? }], eelPfc? }). Omitted fields follow the store’s rules; GET /v1/orders/{id}/shipping-protection returns the starting values.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `weightOz` | number | yes |  |
| `insurance` | object | no |  |
| `insurance.amountCents` | number | yes |  |
| `signature` | string | no | One of: `none` \| `standard` \| `adult`. |
| `customs` | object | no |  |
| `customs.items` | CreateOrderRateRequestCustomsItems[] | yes |  |
| `customs.items.description` | string | yes |  |
| `customs.items.quantity` | number | yes |  |
| `customs.items.valueCents` | number | yes | Per unit, in the declaration's currency (USD). |
| `customs.items.originCountry` | string | yes |  |
| `customs.items.weightOz` | number | no | Per unit; omitted = the parcel weight split across the lines. |
| `customs.items.hsCode` | string | no |  |
| `customs.contentsType` | string | no | One of: `MERCHANDISE` \| `GIFT` \| `DOCUMENTS` \| `SAMPLE` \| `RETURN_MERCHANDISE` \| `HUMANITARIAN_DONATION` \| `OTHER`. |
| `customs.contentsExplanation` | string | no |  |
| `customs.eelPfc` | string | no | One of: `NOEEI_30_37_a` \| `NOEEI_30_37_h` \| `NOEEI_30_37_f` \| `NOEEI_30_36`. |
| `presetId` | string | no |  |
| `lengthIn` | number | no |  |
| `widthIn` | number | no |  |
| `heightIn` | number | no |  |

```json
{
  "weightOz": 0,
  "insurance": {
    "amountCents": 0
  },
  "signature": "none",
  "customs": {
    "items": [
      {
        "description": "string",
        "quantity": 0,
        "valueCents": 0,
        "originCountry": "string",
        "weightOz": 0,
        "hsCode": "string"
      }
    ],
    "contentsType": "MERCHANDISE",
    "contentsExplanation": "string",
    "eelPfc": "NOEEI_30_37_a"
  },
  "presetId": "string",
  "lengthIn": 0,
  "widthIn": 0,
  "heightIn": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `rates` | object[] | yes |  |

```json
{
  "rates": [
    {}
  ]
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
curl -X POST "https://crossly.net/api/v1/orders/{id}/rates" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"weightOz":0,"insurance":{"amountCents":0},"signature":"none","customs":{"items":[{"description":"string","quantity":0,"valueCents":0,"originCountry":"string","weightOz":0,"hsCode":"string"}],"contentsType":"MERCHANDISE","contentsExplanation":"string","eelPfc":"NOEEI_30_37_a"},"presetId":"string","lengthIn":0,"widthIn":0,"heightIn":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/orders/{id}/rates', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"weightOz":0,"insurance":{"amountCents":0},"signature":"none","customs":{"items":[{"description":"string","quantity":0,"valueCents":0,"originCountry":"string","weightOz":0,"hsCode":"string"}],"contentsType":"MERCHANDISE","contentsExplanation":"string","eelPfc":"NOEEI_30_37_a"},"presetId":"string","lengthIn":0,"widthIn":0,"heightIn":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/orders/{id}/rates",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"weightOz": 0, "insurance": {"amountCents": 0}, "signature": "none", "customs": {"items": [{"description": "string", "quantity": 0, "valueCents": 0, "originCountry": "string", "weightOz": 0, "hsCode": "string"}], "contentsType": "MERCHANDISE", "contentsExplanation": "string", "eelPfc": "NOEEI_30_37_a"}, "presetId": "string", "lengthIn": 0, "widthIn": 0, "heightIn": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/orders/{id}/rates", strings.NewReader(`{"weightOz":0,"insurance":{"amountCents":0},"signature":"none","customs":{"items":[{"description":"string","quantity":0,"valueCents":0,"originCountry":"string","weightOz":0,"hsCode":"string"}],"contentsType":"MERCHANDISE","contentsExplanation":"string","eelPfc":"NOEEI_30_37_a"},"presetId":"string","lengthIn":0,"widthIn":0,"heightIn":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/orders/{id}/rates');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"weightOz":0,"insurance":{"amountCents":0},"signature":"none","customs":{"items":[{"description":"string","quantity":0,"valueCents":0,"originCountry":"string","weightOz":0,"hsCode":"string"}],"contentsType":"MERCHANDISE","contentsExplanation":"string","eelPfc":"NOEEI_30_37_a"},"presetId":"string","lengthIn":0,"widthIn":0,"heightIn":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/orders/{id}/rates')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"weightOz":0,"insurance":{"amountCents":0},"signature":"none","customs":{"items":[{"description":"string","quantity":0,"valueCents":0,"originCountry":"string","weightOz":0,"hsCode":"string"}],"contentsType":"MERCHANDISE","contentsExplanation":"string","eelPfc":"NOEEI_30_37_a"},"presetId":"string","lengthIn":0,"widthIn":0,"heightIn":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/orders/{id}/rates"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"weightOz\":0,\"insurance\":{\"amountCents\":0},\"signature\":\"none\",\"customs\":{\"items\":[{\"description\":\"string\",\"quantity\":0,\"valueCents\":0,\"originCountry\":\"string\",\"weightOz\":0,\"hsCode\":\"string\"}],\"contentsType\":\"MERCHANDISE\",\"contentsExplanation\":\"string\",\"eelPfc\":\"NOEEI_30_37_a\"},\"presetId\":\"string\",\"lengthIn\":0,\"widthIn\":0,\"heightIn\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createorderrate](https://crossly.net/docs/ref-createorderrate). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
