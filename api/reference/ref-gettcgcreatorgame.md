<!-- Synced from https://crossly.net/docs/ref-gettcgcreatorgame.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One live creator card game: its set, every card (rules text, rarity, art URL, game data) and its COSM prices.

> Read this page on crossly.net: **[crossly.net/docs/ref-gettcgcreatorgame](https://crossly.net/docs/ref-gettcgcreatorgame)**, the always-current version.

## One live creator card game: its set, every card (rules text, rarity, art URL, game data) and its COSM prices.

**`GET https://crossly.net/api/v1/tcg/creator/games/{id}`** — One live creator card game: its set, every card (rules text, rarity, art URL, game data) and its COSM prices.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.version` | string | yes |  |
| `data.set` | object | yes |  |
| `data.set.code` | string | yes |  |
| `data.set.name` | string | yes |  |
| `data.description` | string | yes |  |
| `data.minutes` | number | yes |  |
| `data.rating` | string | yes | One of: `everyone` \| `teen`. |
| `data.frame` | object | no |  |
| `data.frame.accent` | string | yes |  |
| `data.frame.ink` | string | yes |  |
| `data.cosm` | object | yes |  |
| `data.cosm.pack` | number | yes |  |
| `data.cosm.singles` | object | yes |  |
| `data.cosm.supply` | object | no |  |
| `data.thumbUrl` | string | no |  |
| `data.cards` | GetTcgCreatorGameResponseDataCards[] | yes |  |
| `data.cards.art` | string | no |  |
| `data.cards.id` | string | yes | `<set>-<slug>`, lowercase. Stable forever (it names the NFT). |
| `data.cards.set` | string | yes | Set code, e.g. `GH1`. |
| `data.cards.no` | number | yes | Collector number within the set. |
| `data.cards.name` | string | yes |  |
| `data.cards.type` | string | yes | Game-defined type (hunter, move, ...). |
| `data.cards.rarity` | string | yes | One of: `common` \| `uncommon` \| `rare` \| `legendary`. |
| `data.cards.faction` | string | no | Faction / colour / house, when the game has them. |
| `data.cards.text` | string[] | yes | Rules text, one line per paragraph -- what the card frame prints. |
| `data.cards.flavor` | string | no | Flavour line, optional. |
| `data.cards.data` | object | no |  |

```json
{
  "data": {
    "id": "string",
    "name": "string",
    "version": "string",
    "set": {
      "code": "string",
      "name": "string"
    },
    "description": "string",
    "minutes": 0,
    "rating": "everyone",
    "frame": {
      "accent": "string",
      "ink": "string"
    },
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
    "thumbUrl": "string",
    "cards": [
      {
        "art": "string",
        "id": "string",
        "set": "string",
        "no": 0,
        "name": "string",
        "type": "string",
        "rarity": "common",
        "faction": "string",
        "text": [
          "string"
        ],
        "flavor": "string",
        "data": {}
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
curl -X GET "https://crossly.net/api/v1/tcg/creator/games/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/tcg/creator/games/{id}', {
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
    "https://crossly.net/api/v1/tcg/creator/games/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/tcg/creator/games/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/tcg/creator/games/{id}');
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

uri = URI('https://crossly.net/api/v1/tcg/creator/games/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/tcg/creator/games/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-gettcgcreatorgame](https://crossly.net/docs/ref-gettcgcreatorgame). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
