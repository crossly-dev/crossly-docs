<!-- Synced from https://crossly.net/docs/ref-createworldavatarwearable.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Author a wearable for a body slot (a mesh profile and params, an asking price in COSM base units as a string). A submission: inactive until an operator approves it.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldavatarwearable](https://crossly.net/docs/ref-createworldavatarwearable)**, the always-current version.

## Author a wearable for a body slot (a mesh profile and params, an asking price in COSM base units as a string). A submission: inactive until an operator approves it.

**`POST https://crossly.net/api/v1/world/avatar/wearables`** — Author a wearable for a body slot (a mesh profile and params, an asking price in COSM base units as a string). A submission: inactive until an operator approves it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `slug` | string | yes |  |
| `name` | string | yes |  |
| `slot` | string | yes | One of: `avatar_head` \| `avatar_body` \| `avatar_outer` \| `avatar_legs` \| `avatar_feet` \| `avatar_back`. |
| `meshProfile` | string | yes |  |
| `priceBaseUnits` | string | yes | A STRING on the wire. COSM is a bigint with six decimals, and a JSON number loses precision past about nine billion COSM. |
| `meshParams` | object | no |  |
| `description` | string | no |  |
| `previewImageUrl` | string | no |  |
| `maxSupply` | number | no |  |

```json
{
  "slug": "string",
  "name": "string",
  "slot": "avatar_head",
  "meshProfile": "string",
  "priceBaseUnits": "string",
  "meshParams": {},
  "description": "string",
  "previewImageUrl": "string",
  "maxSupply": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.sku` | string | yes |  |
| `data.name` | string | yes |  |
| `data.slot` | string | yes |  |
| `data.tier` | string | yes |  |
| `data.priceBaseUnits` | string | no |  |
| `data.maxSupply` | number | no |  |
| `data.active` | boolean | yes |  |
| `data.published` | boolean | yes |  |

```json
{
  "data": {
    "id": "string",
    "sku": "string",
    "name": "string",
    "slot": "string",
    "tier": "string",
    "priceBaseUnits": "string",
    "maxSupply": 0,
    "active": true,
    "published": true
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
curl -X POST "https://crossly.net/api/v1/world/avatar/wearables" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"slug":"string","name":"string","slot":"avatar_head","meshProfile":"string","priceBaseUnits":"string","meshParams":{},"description":"string","previewImageUrl":"string","maxSupply":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/avatar/wearables', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"slug":"string","name":"string","slot":"avatar_head","meshProfile":"string","priceBaseUnits":"string","meshParams":{},"description":"string","previewImageUrl":"string","maxSupply":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/world/avatar/wearables",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"slug": "string", "name": "string", "slot": "avatar_head", "meshProfile": "string", "priceBaseUnits": "string", "meshParams": {}, "description": "string", "previewImageUrl": "string", "maxSupply": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/world/avatar/wearables", strings.NewReader(`{"slug":"string","name":"string","slot":"avatar_head","meshProfile":"string","priceBaseUnits":"string","meshParams":{},"description":"string","previewImageUrl":"string","maxSupply":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/avatar/wearables');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"slug":"string","name":"string","slot":"avatar_head","meshProfile":"string","priceBaseUnits":"string","meshParams":{},"description":"string","previewImageUrl":"string","maxSupply":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/world/avatar/wearables')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"slug":"string","name":"string","slot":"avatar_head","meshProfile":"string","priceBaseUnits":"string","meshParams":{},"description":"string","previewImageUrl":"string","maxSupply":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/world/avatar/wearables"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"slug\":\"string\",\"name\":\"string\",\"slot\":\"avatar_head\",\"meshProfile\":\"string\",\"priceBaseUnits\":\"string\",\"meshParams\":{},\"description\":\"string\",\"previewImageUrl\":\"string\",\"maxSupply\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldavatarwearable](https://crossly.net/docs/ref-createworldavatarwearable). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
