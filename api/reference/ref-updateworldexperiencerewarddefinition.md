<!-- Synced from https://crossly.net/docs/ref-updateworldexperiencerewarddefinition.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit a reward: name, description, image, amount, per-player daily cap, on/off. Key and kind never change.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateworldexperiencerewarddefinition](https://crossly.net/docs/ref-updateworldexperiencerewarddefinition)**, the always-current version.

## Edit a reward: name, description, image, amount, per-player daily cap, on/off. Key and kind never change.

**`PATCH https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/definitions/{rewardId}`** — Edit a reward: name, description, image, amount, per-player daily cap, on/off. Key and kind never change.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |
| `rewardId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `key` | string | no |  |
| `kind` | string | no | One of: `item` \| `cosm` \| `decor` \| `cbx` \| `pin` \| `emote`. |
| `name` | string | no |  |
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

Fields: as for `200` of `POST /v1/worlds/experiences/{experienceId}/rewards/definitions`.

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
curl -X PATCH "https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/definitions/{rewardId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"key":"string","kind":"item","name":"string","description":"string","imageUrl":"string","cosmeticId":"string","amount":0,"perPlayerDaily":0,"active":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/definitions/{rewardId}', {
  method: 'PATCH',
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
    "PATCH",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/definitions/{rewardId}",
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/definitions/{rewardId}", strings.NewReader(`{"key":"string","kind":"item","name":"string","description":"string","imageUrl":"string","cosmeticId":"string","amount":0,"perPlayerDaily":0,"active":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/definitions/{rewardId}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/definitions/{rewardId}')
req = Net::HTTP::Patch.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/definitions/{rewardId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"key\":\"string\",\"kind\":\"item\",\"name\":\"string\",\"description\":\"string\",\"imageUrl\":\"string\",\"cosmeticId\":\"string\",\"amount\":0,\"perPlayerDaily\":0,\"active\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateworldexperiencerewarddefinition](https://crossly.net/docs/ref-updateworldexperiencerewarddefinition). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
