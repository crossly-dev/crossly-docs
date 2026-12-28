<!-- Synced from https://crossly.net/docs/ref-updatebrandingdrop.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit a drop that is not live yet. A published drop refuses rule problems (400 drop_config_problems).

> Read this page on crossly.net: **[crossly.net/docs/ref-updatebrandingdrop](https://crossly.net/docs/ref-updatebrandingdrop)**, the always-current version.

## Edit a drop that is not live yet. A published drop refuses rule problems (400 drop_config_problems).

**`PATCH https://crossly.net/api/v1/branding/drops/{id}`** — Edit a drop that is not live yet. A published drop refuses rule problems (400 drop_config_problems).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | no |  |
| `description` | string | no |  |
| `coverImageUrl` | string | no |  |
| `config` | object | no |  |

```json
{
  "name": "string",
  "description": "string",
  "coverImageUrl": "string",
  "config": {}
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/branding/drops`.

```json
{
  "data": {
    "drop": {
      "id": "string",
      "name": "string",
      "description": "string",
      "coverImageUrl": "string",
      "storefrontId": "string",
      "status": "string",
      "phase": "live",
      "format": "string",
      "placements": [
        "string"
      ],
      "announceAt": "string",
      "countdownAt": "string",
      "dropAt": "string",
      "endsAt": "string",
      "pausedAt": "string",
      "timezone": "string",
      "liveStreamId": "string",
      "eventId": "string",
      "spatialDropId": "string",
      "featuredStatus": "string",
      "partnerId": "string",
      "reviewNote": "string",
      "config": {
        "what": {},
        "where": {},
        "format": {},
        "access": {},
        "limits": {},
        "pricing": {},
        "schedule": {},
        "promotion": {},
        "fulfilment": {},
        "after": {},
        "release": {},
        "world": {}
      },
      "waves": [
        {}
      ],
      "counts": {
        "entries": 0,
        "holding": 0,
        "sold": 0,
        "buyers": 0
      },
      "unitsAvailable": 0,
      "currentPriceCents": 0,
      "href": "string",
      "linkedGroupBuy": {
        "id": "string",
        "status": "string",
        "goal": 0,
        "committed": 0,
        "buyers": 0,
        "percent": 0,
        "closesAt": "string",
        "priorityUntil": "string",
        "finalPriceCents": 0,
        "sharePath": "string"
      },
      "restockListings": [
        {}
      ],
      "releasePlatforms": [
        "string"
      ],
      "releases": [
        {}
      ],
      "createdAt": "string",
      "updatedAt": "string"
    },
    "problems": [
      {
        "path": "string",
        "message": "string"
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
curl -X PATCH "https://crossly.net/api/v1/branding/drops/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","description":"string","coverImageUrl":"string","config":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/branding/drops/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","description":"string","coverImageUrl":"string","config":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/branding/drops/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "description": "string", "coverImageUrl": "string", "config": {}},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/branding/drops/{id}", strings.NewReader(`{"name":"string","description":"string","coverImageUrl":"string","config":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/branding/drops/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","description":"string","coverImageUrl":"string","config":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/branding/drops/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","description":"string","coverImageUrl":"string","config":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/branding/drops/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"name\":\"string\",\"description\":\"string\",\"coverImageUrl\":\"string\",\"config\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatebrandingdrop](https://crossly.net/docs/ref-updatebrandingdrop). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
