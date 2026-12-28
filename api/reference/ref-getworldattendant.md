<!-- Synced from https://crossly.net/docs/ref-getworldattendant.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your AI attendant and whether your AI key is connected.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldattendant](https://crossly.net/docs/ref-getworldattendant)**, the always-current version.

## Your AI attendant and whether your AI key is connected.

**`GET https://crossly.net/api/v1/world/attendant`** — Your AI attendant and whether your AI key is connected.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.attendant` | object | no |  |
| `data.attendant.id` | string | yes |  |
| `data.attendant.storefrontId` | string | no |  |
| `data.attendant.createdAt` | string | yes |  |
| `data.attendant.updatedAt` | string | yes |  |
| `data.attendant.name` | string | yes |  |
| `data.attendant.brain` | string | yes | One of: `rules` \| `agent` \| `byok`. |
| `data.attendant.enabled` | boolean | yes |  |
| `data.attendant.appearance` | object | yes |  |
| `data.attendant.personality` | object | yes |  |
| `data.attendant.knowledge` | object | yes |  |
| `data.attendant.languages` | GetWorldAttendantResponseDataAttendantLanguagesItem[] | yes |  |
| `data.attendant.hours` | object | no |  |
| `data.attendant.allowedActions` | object | yes |  |
| `data.attendant.showroomIds` | string[] | yes | The showrooms (spatial_scenes ids) it stands in. |
| `data.aiKey` | object | yes |  |
| `data.aiKey.connected` | boolean | yes |  |
| `data.aiKey.provider` | string | no |  |
| `data.aiKey.model` | string | no |  |
| `data.aiKey.reason` | string | no |  |

```json
{
  "data": {
    "attendant": {
      "id": "string",
      "storefrontId": "string",
      "createdAt": "string",
      "updatedAt": "string",
      "name": "string",
      "brain": "rules",
      "enabled": true,
      "appearance": {
        "avatarModel": "string",
        "outfit": "string",
        "colours": {
          "primary": "string",
          "accent": "string"
        }
      },
      "personality": {
        "tone": "friendly",
        "verbosity": "brief",
        "greeting": "string",
        "catchphrases": [
          "string"
        ]
      },
      "knowledge": {
        "listings": true,
        "policies": true,
        "faqs": [
          {}
        ]
      },
      "languages": [
        "it"
      ],
      "hours": {
        "timezone": "string",
        "days": {
          "0": {},
          "1": {},
          "2": {},
          "3": {},
          "4": {},
          "5": {},
          "6": {}
        }
      },
      "allowedActions": {
        "answer": true,
        "offers": {
          "enabled": true,
          "maxDiscountBps": 0
        },
        "holds": {
          "enabled": true,
          "minutes": 0
        },
        "handoff": true
      },
      "showroomIds": [
        "string"
      ]
    },
    "aiKey": {
      "connected": true,
      "provider": "string",
      "model": "string",
      "reason": "string"
    }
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
curl -X GET "https://crossly.net/api/v1/world/attendant" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/attendant', {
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
    "https://crossly.net/api/v1/world/attendant",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/attendant", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/attendant');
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

uri = URI('https://crossly.net/api/v1/world/attendant')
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
    .uri(URI.create("https://crossly.net/api/v1/world/attendant"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldattendant](https://crossly.net/docs/ref-getworldattendant). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
