<!-- Synced from https://crossly.net/docs/ref-createworldexperiencelocalizationimport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Import a sheet: { csv } with a "key" column then one column per language code; rows @name and @description carry the game listing. { dryRun: true } previews (issues with line and column) without saving; an error refuses the whole import.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldexperiencelocalizationimport](https://crossly.net/docs/ref-createworldexperiencelocalizationimport)**, the always-current version.

## Import a sheet: { csv } with a "key" column then one column per language code; rows @name and @description carry the game listing. { dryRun: true } previews (issues with line and column) without saving; an error refuses the whole import.

**`POST https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization/import`** — Import a sheet: { csv } with a "key" column then one column per language code; rows @name and @description carry the game listing. { dryRun: true } previews (issues with line and column) without saving; an error refuses the whole import.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `csv` | string | yes |  |
| `dryRun` | boolean | no |  |

```json
{
  "csv": "string",
  "dryRun": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.issues` | CreateWorldExperienceLocalizationImportResponseDataIssues[] | yes |  |
| `data.issues.line` | number | yes |  |
| `data.issues.column` | string | no |  |
| `data.issues.message` | string | yes |  |
| `data.issues.severity` | string | yes | One of: `error` \| `warning`. |
| `data.locales` | CreateWorldExperienceLocalizationImportResponseDataLocalesItem[] | yes |  |
| `data.saved` | boolean | yes |  |
| `data.localization` | object | yes |  |
| `data.localization.coverage` | WorldExperienceLocalizationResponseDataCoverage[] | yes | Every language but English, with what it still misses. |
| `data.localization.sourceLocale` | string | yes |  |
| `data.localization.source` | object | yes | The game's own name and description (Details): what the translations translate. |
| `data.localization.locales` | object | yes | Every language with anything in it, `en` holding the source string table. |
| `data.localization.updatedAt` | string | no |  |

```json
{
  "data": {
    "issues": [
      {
        "line": 0,
        "column": "string",
        "message": "string",
        "severity": "error"
      }
    ],
    "locales": [
      "id"
    ],
    "saved": true,
    "localization": {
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
curl -X POST "https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization/import" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"csv":"string","dryRun":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization/import', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"csv":"string","dryRun":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization/import",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"csv": "string", "dryRun": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization/import", strings.NewReader(`{"csv":"string","dryRun":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization/import');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"csv":"string","dryRun":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization/import')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"csv":"string","dryRun":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/localization/import"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"csv\":\"string\",\"dryRun\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldexperiencelocalizationimport](https://crossly.net/docs/ref-createworldexperiencelocalizationimport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
