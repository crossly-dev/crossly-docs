<!-- Synced from https://crossly.net/docs/ref-deleteworldexperiencelocalization.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Remove one language (its name, description and strings).

> Read this page on crossly.net: **[crossly.net/docs/ref-deleteworldexperiencelocalization](https://crossly.net/docs/ref-deleteworldexperiencelocalization)**, the always-current version.

## Remove one language (its name, description and strings).

**`DELETE https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization/{locale}`** — Remove one language (its name, description and strings).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |
| `locale` | path | string | yes |  |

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
curl -X DELETE "https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization/{locale}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization/{locale}', {
  method: 'DELETE',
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
    "DELETE",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization/{locale}",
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
	req, _ := http.NewRequest("DELETE", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization/{locale}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization/{locale}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'DELETE');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization/{locale}')
req = Net::HTTP::Delete.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization/{locale}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("DELETE", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-deleteworldexperiencelocalization](https://crossly.net/docs/ref-deleteworldexperiencelocalization). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
