<!-- Synced from https://crossly.net/docs/ref-createinventoryunitlookup.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Find a unit by identifier, or by any scanned code.

> Read this page on crossly.net: **[crossly.net/docs/ref-createinventoryunitlookup](https://crossly.net/docs/ref-createinventoryunitlookup)**, the always-current version.

## Find a unit by identifier, or by any scanned code.

**`POST https://crossly.net/api/v1/inventory/units/lookup`** — Find a unit by identifier, or by any scanned code.

"Have I ever seen this serial?" — for when something arrives back and nobody knows which order it belongs to. Scoped to the caller, so it can never be used to probe another seller's stock. Send { namespace, value } for one namespace, or { code } with whatever a scanner read: a product passport code or passport URL, else an identifier in any namespace; the code form answers with the unit's status, order, serial and passport code.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `code` | string | no |  |
| `value` | string | no |  |
| `namespace` | string | no | One of: `custom` \| `gtin` \| `serial` \| `imei` \| `licence_key`. |

```json
{
  "code": "string",
  "value": "string",
  "namespace": "custom"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.unitId` | string | no |  |
| `data.inventoryItemId` | string | no |  |
| `data.orderId` | string | no |  |
| `data.status` | string | no |  |
| `data.matchedBy` | string | no | One of: `passport` \| `serial`. |
| `data.serial` | string | no | The unit's serial (or IMEI, ...) as recorded, for the packer to read; null when it has none. |
| `data.passportCode` | string | no | The unit's live passport code, when it has one. |
| `data.found` | boolean | yes |  |

```json
{
  "data": {
    "unitId": "string",
    "inventoryItemId": "string",
    "orderId": "string",
    "status": "string",
    "matchedBy": "passport",
    "serial": "string",
    "passportCode": "string",
    "found": true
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
curl -X POST "https://crossly.net/api/v1/inventory/units/lookup" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"code":"string","value":"string","namespace":"custom"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inventory/units/lookup', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"code":"string","value":"string","namespace":"custom"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/inventory/units/lookup",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"code": "string", "value": "string", "namespace": "custom"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/inventory/units/lookup", strings.NewReader(`{"code":"string","value":"string","namespace":"custom"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inventory/units/lookup');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"code":"string","value":"string","namespace":"custom"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/inventory/units/lookup')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"code":"string","value":"string","namespace":"custom"}'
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
    .uri(URI.create("https://crossly.net/api/v1/inventory/units/lookup"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"code\":\"string\",\"value\":\"string\",\"namespace\":\"custom\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createinventoryunitlookup](https://crossly.net/docs/ref-createinventoryunitlookup). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
