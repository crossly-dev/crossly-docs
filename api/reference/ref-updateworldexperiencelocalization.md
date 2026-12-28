<!-- Synced from https://crossly.net/docs/ref-updateworldexperiencelocalization.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Save languages: { locales: { es: { name, description, strings: { "shop.title": "Tienda" } } } }. Each language sent replaces that language; the rest stay. English holds the source string table (its name and description are the Details).

> Read this page on crossly.net: **[crossly.net/docs/ref-updateworldexperiencelocalization](https://crossly.net/docs/ref-updateworldexperiencelocalization)**, the always-current version.

## Save languages: { locales: { es: { name, description, strings: { "shop.title": "Tienda" } } } }. Each language sent replaces that language; the rest stay. English holds the source string table (its name and description are the Details).

**`PUT https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization`** — Save languages: { locales: { es: { name, description, strings: { "shop.title": "Tienda" } } } }. Each language sent replaces that language; the rest stay. English holds the source string table (its name and description are the Details).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `locales` | object | yes |  |

```json
{
  "locales": {}
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/worlds/experiences/{experienceId}/localization`.

```json
{
  "data": {
    "coverage": [
      {
        "locale": "id",
        "done": 0,
        "total": 0,
        "missing": [
          "string"
        ]
      }
    ],
    "sourceLocale": "string",
    "source": {
      "name": "string",
      "description": "string"
    },
    "locales": {
      "id": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "hi": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "pl": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "it": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "en": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "es": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "fr": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "de": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "pt": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "nl": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "ja": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "ko": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "es-MX": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "pt-BR": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "sv": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "tr": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "ru": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "uk": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "ar": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "ms": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "th": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "vi": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "fil": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "zh-CN": {
        "name": "string",
        "description": "string",
        "strings": {}
      },
      "zh-TW": {
        "name": "string",
        "description": "string",
        "strings": {}
      }
    },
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
curl -X PUT "https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"locales":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"locales":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"locales": {}},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization", strings.NewReader(`{"locales":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"locales":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"locales":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"locales\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateworldexperiencelocalization](https://crossly.net/docs/ref-updateworldexperiencelocalization). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
