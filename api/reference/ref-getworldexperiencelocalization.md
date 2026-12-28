<!-- Synced from https://crossly.net/docs/ref-getworldexperiencelocalization.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A game's translations: per language its name, description and in-game strings (key -> text), the English source (the game's Details and string table) and what each language still misses.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldexperiencelocalization](https://crossly.net/docs/ref-getworldexperiencelocalization)**, the always-current version.

## A game's translations: per language its name, description and in-game strings (key -> text), the English source (the game's Details and string table) and what each language still misses.

**`GET https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization`** — A game's translations: per language its name, description and in-game strings (key -> text), the English source (the game's Details and string table) and what each language still misses.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.coverage` | WorldExperienceLocalizationResponseDataCoverage[] | yes | Every language but English, with what it still misses. |
| `data.coverage.locale` | string | yes | One of: `id` \| `hi` \| `pl` \| `it` \| `en` \| `es` \| `fr` \| `de` \| `pt` \| `nl` \| `ja` \| `ko` \| `es-MX` \| `pt-BR` \| `sv` \| `tr` \| `ru` \| `uk` \| `ar` \| `ms` \| `th` \| `vi` \| `fil` \| `zh-CN` \| `zh-TW`. |
| `data.coverage.done` | number | yes | Translated of the total: name, description (when the game has one) and every English key. |
| `data.coverage.total` | number | yes |  |
| `data.coverage.missing` | string[] | yes |  |
| `data.sourceLocale` | string | yes |  |
| `data.source` | object | yes | The game's own name and description (Details): what the translations translate. |
| `data.source.name` | string | yes |  |
| `data.source.description` | string | yes |  |
| `data.locales` | object | yes | Every language with anything in it, `en` holding the source string table. |
| `data.locales.id` | object | no |  |
| `data.locales.hi` | object | no |  |
| `data.locales.pl` | object | no |  |
| `data.locales.it` | object | no |  |
| `data.locales.en` | object | no |  |
| `data.locales.es` | object | no |  |
| `data.locales.fr` | object | no |  |
| `data.locales.de` | object | no |  |
| `data.locales.pt` | object | no |  |
| `data.locales.nl` | object | no |  |
| `data.locales.ja` | object | no |  |
| `data.locales.ko` | object | no |  |
| `data.locales.es-MX` | object | no |  |
| `data.locales.pt-BR` | object | no |  |
| `data.locales.sv` | object | no |  |
| `data.locales.tr` | object | no |  |
| `data.locales.ru` | object | no |  |
| `data.locales.uk` | object | no |  |
| `data.locales.ar` | object | no |  |
| `data.locales.ms` | object | no |  |
| `data.locales.th` | object | no |  |
| `data.locales.vi` | object | no |  |
| `data.locales.fil` | object | no |  |
| `data.locales.zh-CN` | object | no |  |
| `data.locales.zh-TW` | object | no |  |
| `data.updatedAt` | string | no |  |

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
curl -X GET "https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldexperiencelocalization](https://crossly.net/docs/ref-getworldexperiencelocalization). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
