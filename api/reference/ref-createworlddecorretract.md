<!-- Synced from https://crossly.net/docs/ref-createworlddecorretract.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Take a placed decor piece back into your inventory; answers the inventory after.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworlddecorretract](https://crossly.net/docs/ref-createworlddecorretract)**, the always-current version.

## Take a placed decor piece back into your inventory; answers the inventory after.

**`POST https://crossly.net/api/v1/world/decor/retract`** — Take a placed decor piece back into your inventory; answers the inventory after.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `space` | object | yes |  |
| `space.kind` | string | yes | One of: `home` \| `shop` \| `street` \| `stall`. |
| `space.id` | string | yes |  |
| `key` | string | yes |  |
| `value` | string | yes |  |

```json
{
  "space": {
    "kind": "home",
    "id": "string"
  },
  "key": "string",
  "value": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.inventory` | object | yes |  |
| `data.inventory.available` | boolean | yes |  |
| `data.inventory.reason` | string | no |  |
| `data.inventory.items` | CreateWorldDecorRetractResponseDataInventoryItems[] | yes |  |
| `data.inventory.spaces` | CreateWorldDecorRetractResponseDataInventorySpaces[] | yes | Every space the person dresses, so a client can offer "Place in...". |
| `data.retracted` | boolean | yes |  |

```json
{
  "data": {
    "inventory": {
      "available": true,
      "reason": "string",
      "items": [
        {
          "key": "string",
          "value": "string",
          "pair": "string",
          "name": "string",
          "sku": "string",
          "surface": "home",
          "placeable": true,
          "tint": "string",
          "owned": 0,
          "placed": 0,
          "available": 0,
          "placements": [
            {}
          ],
          "granted": 0,
          "copies": [
            {}
          ]
        }
      ],
      "spaces": [
        {
          "kind": "home",
          "id": "string",
          "name": "string",
          "slug": "string"
        }
      ]
    },
    "retracted": true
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
curl -X POST "https://crossly.net/api/v1/world/decor/retract" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"space":{"kind":"home","id":"string"},"key":"string","value":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/decor/retract', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"space":{"kind":"home","id":"string"},"key":"string","value":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/world/decor/retract",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"space": {"kind": "home", "id": "string"}, "key": "string", "value": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/world/decor/retract", strings.NewReader(`{"space":{"kind":"home","id":"string"},"key":"string","value":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/decor/retract');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"space":{"kind":"home","id":"string"},"key":"string","value":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/world/decor/retract')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"space":{"kind":"home","id":"string"},"key":"string","value":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/world/decor/retract"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"space\":{\"kind\":\"home\",\"id\":\"string\"},\"key\":\"string\",\"value\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworlddecorretract](https://crossly.net/docs/ref-createworlddecorretract). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
