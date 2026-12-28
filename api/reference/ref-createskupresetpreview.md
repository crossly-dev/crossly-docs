<!-- Synced from https://crossly.net/docs/ref-createskupresetpreview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Generate a SKU from a saved preset (presetId) or an unsaved template, for the given listing fields (or a sample listing when fields is omitted). Nothing is written.

> Read this page on crossly.net: **[crossly.net/docs/ref-createskupresetpreview](https://crossly.net/docs/ref-createskupresetpreview)**, the always-current version.

## Generate a SKU from a saved preset (presetId) or an unsaved template, for the given listing fields (or a sample listing when fields is omitted). Nothing is written.

**`POST https://crossly.net/api/v1/sku-presets/preview`** — Generate a SKU from a saved preset (presetId) or an unsaved template, for the given listing fields (or a sample listing when fields is omitted). Nothing is written.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `presetId` | string | no | A saved preset of the store to generate from… |
| `template` | string | no | …or an unsaved template (the builder's live preview). |
| `fields` | object | no | The listing's fields; omitted = the builder's sample listing. |
| `fields.item_name` | string | no |  |
| `fields.brand` | string | no |  |
| `fields.category` | string | no |  |
| `fields.condition` | string | no |  |
| `fields.color` | string | no |  |
| `fields.size` | string | no |  |
| `fields.price` |  | no |  |
| `fields.source` | string | no |  |
| `fields.location_code` | string | no | The item's location code, for `{location.code}`. |

```json
{
  "presetId": "string",
  "template": "string",
  "fields": {
    "item_name": "string",
    "brand": "string",
    "category": "string",
    "condition": "string",
    "color": "string",
    "size": "string",
    "price": {},
    "source": "string",
    "location_code": "string"
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `sku` | string | no |  |
| `template` | string | yes |  |
| `presetId` | string | no |  |
| `sample` | boolean | yes |  |

```json
{
  "sku": "string",
  "template": "string",
  "presetId": "string",
  "sample": true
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
curl -X POST "https://crossly.net/api/v1/sku-presets/preview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"presetId":"string","template":"string","fields":{"item_name":"string","brand":"string","category":"string","condition":"string","color":"string","size":"string","price":{},"source":"string","location_code":"string"}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/sku-presets/preview', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"presetId":"string","template":"string","fields":{"item_name":"string","brand":"string","category":"string","condition":"string","color":"string","size":"string","price":{},"source":"string","location_code":"string"}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/sku-presets/preview",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"presetId": "string", "template": "string", "fields": {"item_name": "string", "brand": "string", "category": "string", "condition": "string", "color": "string", "size": "string", "price": {}, "source": "string", "location_code": "string"}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/sku-presets/preview", strings.NewReader(`{"presetId":"string","template":"string","fields":{"item_name":"string","brand":"string","category":"string","condition":"string","color":"string","size":"string","price":{},"source":"string","location_code":"string"}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/sku-presets/preview');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"presetId":"string","template":"string","fields":{"item_name":"string","brand":"string","category":"string","condition":"string","color":"string","size":"string","price":{},"source":"string","location_code":"string"}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/sku-presets/preview')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"presetId":"string","template":"string","fields":{"item_name":"string","brand":"string","category":"string","condition":"string","color":"string","size":"string","price":{},"source":"string","location_code":"string"}}'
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
    .uri(URI.create("https://crossly.net/api/v1/sku-presets/preview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"presetId\":\"string\",\"template\":\"string\",\"fields\":{\"item_name\":\"string\",\"brand\":\"string\",\"category\":\"string\",\"condition\":\"string\",\"color\":\"string\",\"size\":\"string\",\"price\":{},\"source\":\"string\",\"location_code\":\"string\"}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createskupresetpreview](https://crossly.net/docs/ref-createskupresetpreview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
