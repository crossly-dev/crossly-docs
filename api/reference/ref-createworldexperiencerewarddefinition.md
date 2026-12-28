<!-- Synced from https://crossly.net/docs/ref-createworldexperiencerewarddefinition.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Add a reward scripts can grant: pin, emote, decor, item (your own COSM design), cosm or cbx (with an amount).

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldexperiencerewarddefinition](https://crossly.net/docs/ref-createworldexperiencerewarddefinition)**, the always-current version.

## Add a reward scripts can grant: pin, emote, decor, item (your own COSM design), cosm or cbx (with an amount).

**`POST https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/definitions`** — Add a reward scripts can grant: pin, emote, decor, item (your own COSM design), cosm or cbx (with an amount).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `key` | string | yes |  |
| `kind` | string | yes | One of: `item` \| `cosm` \| `decor` \| `cbx` \| `pin` \| `emote`. |
| `name` | string | yes |  |
| `description` | string | no |  |
| `imageUrl` | string | no |  |
| `cosmeticId` | string | no |  |
| `amount` | number | no |  |
| `perPlayerDaily` | number | no |  |
| `active` | boolean | no |  |

```json
{
  "key": "string",
  "kind": "item",
  "name": "string",
  "description": "string",
  "imageUrl": "string",
  "cosmeticId": "string",
  "amount": 0,
  "perPlayerDaily": 0,
  "active": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.key` | string | yes |  |
| `data.kind` | string | yes | One of: `item` \| `cosm` \| `decor` \| `cbx` \| `pin` \| `emote`. |
| `data.name` | string | yes |  |
| `data.description` | string | yes |  |
| `data.imageUrl` | string | no |  |
| `data.cosmeticId` | string | no |  |
| `data.amount` | number | no |  |
| `data.perPlayerDaily` | number | yes |  |
| `data.active` | boolean | yes |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "key": "string",
    "kind": "item",
    "name": "string",
    "description": "string",
    "imageUrl": "string",
    "cosmeticId": "string",
    "amount": 0,
    "perPlayerDaily": 0,
    "active": true,
    "updatedAt": "string"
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
curl -X POST "https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/definitions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"key":"string","kind":"item","name":"string","description":"string","imageUrl":"string","cosmeticId":"string","amount":0,"perPlayerDaily":0,"active":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/definitions', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"key":"string","kind":"item","name":"string","description":"string","imageUrl":"string","cosmeticId":"string","amount":0,"perPlayerDaily":0,"active":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/definitions",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"key": "string", "kind": "item", "name": "string", "description": "string", "imageUrl": "string", "cosmeticId": "string", "amount": 0, "perPlayerDaily": 0, "active": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/definitions", strings.NewReader(`{"key":"string","kind":"item","name":"string","description":"string","imageUrl":"string","cosmeticId":"string","amount":0,"perPlayerDaily":0,"active":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/definitions');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"key":"string","kind":"item","name":"string","description":"string","imageUrl":"string","cosmeticId":"string","amount":0,"perPlayerDaily":0,"active":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/definitions')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"key":"string","kind":"item","name":"string","description":"string","imageUrl":"string","cosmeticId":"string","amount":0,"perPlayerDaily":0,"active":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/definitions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"key\":\"string\",\"kind\":\"item\",\"name\":\"string\",\"description\":\"string\",\"imageUrl\":\"string\",\"cosmeticId\":\"string\",\"amount\":0,\"perPlayerDaily\":0,\"active\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldexperiencerewarddefinition](https://crossly.net/docs/ref-createworldexperiencerewarddefinition). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
