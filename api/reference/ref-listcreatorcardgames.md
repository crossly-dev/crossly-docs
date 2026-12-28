<!-- Synced from https://crossly.net/docs/ref-listcreatorcardgames.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your card games composed from several card sets: the sets, deck size, copies per card, win condition and cover, each with its check.

> Read this page on crossly.net: **[crossly.net/docs/ref-listcreatorcardgames](https://crossly.net/docs/ref-listcreatorcardgames)**, the always-current version.

## Your card games composed from several card sets: the sets, deck size, copies per card, win condition and cover, each with its check.

**`GET https://crossly.net/api/v1/creator/cards/games`** — Your card games composed from several card sets: the sets, deck size, copies per card, win condition and cover, each with its check.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListCreatorCardGamesItem[] | yes | The rows. |
| `data.check` | object | yes |  |
| `data.check.ok` | boolean | yes |  |
| `data.check.issues` | PathMessage[] | yes |  |
| `data.check.conformance` | string[] | yes | tcgStaticConformance problems, then bot-game problems when `games` > 0. |
| `data.check.cards` | number | yes |  |
| `data.check.starters` | number | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.publishedAt` | string | no |  |
| `data.gameId` | string | yes |  |
| `data.sets` | ListCreatorCardGamesItemSets[] | yes | The picked sets, as the creator knows them (missing ones dropped; the check names them). |
| `data.sets.id` | string | yes |  |
| `data.sets.name` | string | yes |  |
| `data.sets.setCode` | string | yes |  |
| `data.sets.cards` | number | yes |  |
| `data.setCode` | string | yes |  |
| `data.publishedVersion` | number | no |  |
| `data.publishedSemver` | string | no |  |
| `data.coverCards` | ListCreatorCardGamesItemCoverCards[] | yes | The picked cards that have art: what the cover can be (`cover: { kind: 'card', cardId }`). |
| `data.coverCards.cardId` | string | yes |  |
| `data.coverCards.name` | string | yes |  |
| `data.coverCards.artUrl` | string | no |  |
| `data.spec` | object | yes |  |
| `data.spec.description` | string | yes |  |
| `data.spec.name` | string | yes |  |
| `data.spec.gameId` | string | yes |  |
| `data.spec.win` | object | yes |  |
| `data.spec.setCode` | string | yes |  |
| `data.spec.setIds` | string[] | yes |  |
| `data.spec.deckSize` | number | yes |  |
| `data.spec.copiesPerCard` | number | yes |  |
| `data.spec.cover` | object | yes |  |
| `data.spec.setTitle` | string | yes |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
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
        "cards": 0,
        "starters": 0
      },
      "id": "string",
      "name": "string",
      "updatedAt": "string",
      "publishedAt": "string",
      "gameId": "string",
      "sets": [
        {
          "id": "string",
          "name": "string",
          "setCode": "string",
          "cards": 0
        }
      ],
      "setCode": "string",
      "publishedVersion": 0,
      "publishedSemver": "string",
      "coverCards": [
        {
          "cardId": "string",
          "name": "string",
          "artUrl": "string"
        }
      ],
      "spec": {
        "description": "string",
        "name": "string",
        "gameId": "string",
        "win": {
          "kind": "string",
          "target": 0
        },
        "setCode": "string",
        "setIds": [
          "string"
        ],
        "deckSize": 0,
        "copiesPerCard": 0,
        "cover": {
          "kind": "string",
          "cardId": "string",
          "accent": "string"
        },
        "setTitle": "string"
      }
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/creator/cards/games" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/cards/games', {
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
    "https://crossly.net/api/v1/creator/cards/games",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/creator/cards/games", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/cards/games');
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

uri = URI('https://crossly.net/api/v1/creator/cards/games')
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
    .uri(URI.create("https://crossly.net/api/v1/creator/cards/games"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listcreatorcardgames](https://crossly.net/docs/ref-listcreatorcardgames). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
