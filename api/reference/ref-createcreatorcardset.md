<!-- Synced from https://crossly.net/docs/ref-createcreatorcardset.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Start a card set: a game id (3-24 of a-z, 0-9, -), a set code (MG1) and a name. Answers a starter draft that already passes conformance. Paid seller plans only.

> Read this page on crossly.net: **[crossly.net/docs/ref-createcreatorcardset](https://crossly.net/docs/ref-createcreatorcardset)**, the always-current version.

## Start a card set: a game id (3-24 of a-z, 0-9, -), a set code (MG1) and a name. Answers a starter draft that already passes conformance. Paid seller plans only.

**`POST https://crossly.net/api/v1/creator/cards/sets`** — Start a card set: a game id (3-24 of a-z, 0-9, -), a set code (MG1) and a name. Answers a starter draft that already passes conformance. Paid seller plans only.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `gameId` | string | yes |  |
| `setCode` | string | yes |  |
| `name` | string | yes |  |

```json
{
  "gameId": "string",
  "setCode": "string",
  "name": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.check` | object | yes |  |
| `data.check.ok` | boolean | yes |  |
| `data.check.issues` | PathMessage[] | yes |  |
| `data.check.conformance` | string[] | yes | tcgStaticConformance problems (and bot-game problems when `games` > 0). |
| `data.check.starters` | number | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.publishedAt` | string | no |  |
| `data.gameId` | string | yes |  |
| `data.setCode` | string | yes |  |
| `data.publishedVersion` | number | no |  |
| `data.publishedSemver` | string | no |  |
| `data.draft` | object | yes |  |
| `data.draft.description` | string | yes |  |
| `data.draft.name` | string | yes |  |
| `data.draft.rating` | string | yes | One of: `everyone` \| `teen`. |
| `data.draft.cosm` | object | yes |  |
| `data.draft.print` | object | yes | The print run this set aims for once its NFT sales can pay for it (production cost model). |
| `data.draft.cards` | CreatorCardSetResponseDataDraftCards[] | yes |  |
| `data.draft.gameId` | string | yes |  |
| `data.draft.chainAutoUnlock` | boolean | yes |  |
| `data.draft.minutes` | number | yes |  |
| `data.draft.setCode` | string | yes |  |
| `data.draft.frame` | object | yes |  |
| `data.draft.setTitle` | string | yes |  |

```json
{
  "data": {
    "check": {
      "ok": true,
      "issues": [
        {
          "path": "string",
          "message": "string"
        }
      ],
      "conformance": [
        "string"
      ],
      "starters": 0
    },
    "id": "string",
    "name": "string",
    "updatedAt": "string",
    "publishedAt": "string",
    "gameId": "string",
    "setCode": "string",
    "publishedVersion": 0,
    "publishedSemver": "string",
    "draft": {
      "description": "string",
      "name": "string",
      "rating": "everyone",
      "cosm": {
        "pack": 0,
        "singles": {
          "common": 0,
          "uncommon": 0,
          "rare": 0,
          "legendary": 0
        },
        "supply": {
          "common": 0,
          "uncommon": 0,
          "rare": 0,
          "legendary": 0
        }
      },
      "print": {
        "edition": 0,
        "materialTier": "standard",
        "complexity": "simple"
      },
      "cards": [
        {
          "slug": "string",
          "name": "string",
          "type": "string",
          "rarity": "common",
          "text": [
            "string"
          ],
          "flavor": "string",
          "power": 0,
          "draw": 0,
          "guard": 0,
          "art": {}
        }
      ],
      "gameId": "string",
      "chainAutoUnlock": true,
      "minutes": 0,
      "setCode": "string",
      "frame": {
        "accent": "string",
        "ink": "string"
      },
      "setTitle": "string"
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
curl -X POST "https://crossly.net/api/v1/creator/cards/sets" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"gameId":"string","setCode":"string","name":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/cards/sets', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"gameId":"string","setCode":"string","name":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/creator/cards/sets",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"gameId": "string", "setCode": "string", "name": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/creator/cards/sets", strings.NewReader(`{"gameId":"string","setCode":"string","name":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/cards/sets');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"gameId":"string","setCode":"string","name":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/creator/cards/sets')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"gameId":"string","setCode":"string","name":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/creator/cards/sets"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"gameId\":\"string\",\"setCode\":\"string\",\"name\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createcreatorcardset](https://crossly.net/docs/ref-createcreatorcardset). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
