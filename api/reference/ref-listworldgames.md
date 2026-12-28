<!-- Synced from https://crossly.net/docs/ref-listworldgames.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The Game Directory: every live, reviewed game package with its players, places, rewards, contests and the piece people place.

> Read this page on crossly.net: **[crossly.net/docs/ref-listworldgames](https://crossly.net/docs/ref-listworldgames)**, the always-current version.

## The Game Directory: every live, reviewed game package with its players, places, rewards, contests and the piece people place.

**`GET https://crossly.net/api/v1/world/games`** — The Game Directory: every live, reviewed game package with its players, places, rewards, contests and the piece people place.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWorldGamesItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.slug` | string | yes |  |
| `data.name` | string | yes |  |
| `data.version` | string | yes |  |
| `data.description` | string | yes |  |
| `data.mode` | string | yes | One of: `object` \| `table` \| `arena`. |
| `data.players` | object | yes |  |
| `data.players.min` | number | yes |  |
| `data.players.max` | number | yes |  |
| `data.places` | ListWorldGamesItemPlacesItem[] | yes |  |
| `data.rating` | string | yes | One of: `everyone` \| `teen`. |
| `data.scoring` | object | no | null: this game keeps no leaderboard. |
| `data.scoring.kind` | string | yes | One of: `points` \| `wins` \| `time`. |
| `data.scoring.order` | string | yes | One of: `asc` \| `desc`. |
| `data.scoring.leaderboard` | boolean | yes |  |
| `data.contests` | object | no |  |
| `data.contests.skill` | boolean | yes |  |
| `data.contests.entry` | GetWorldGameResponseDataContestsEntryItem[] | yes |  |
| `data.rewards` | GetWorldGameResponseDataRewards[] | yes |  |
| `data.rewards.id` | string | yes |  |
| `data.rewards.grant` | string | yes | One of: `item` \| `cosm` \| `decor` \| `cbx` \| `pin` \| `emote`. |
| `data.rewards.when` | string | yes | One of: `score` \| `win` \| `play`. |
| `data.rewards.perPlayerPerDay` | number | yes |  |
| `data.rewards.amount` | number | no |  |
| `data.thumbnail` | string | no |  |
| `data.fits` | object | no |  |
| `data.piece` | object | yes | The piece people place (and buy in the decor shop: its COSM SKU). |
| `data.piece.model` | string | yes |  |
| `data.piece.decor` | string | yes |  |
| `data.piece.cosmeticId` | string | no |  |
| `data.author` | string | no |  |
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
      "id": "string",
      "slug": "string",
      "name": "string",
      "version": "string",
      "description": "string",
      "mode": "object",
      "players": {
        "min": 0,
        "max": 0
      },
      "places": [
        "home"
      ],
      "rating": "everyone",
      "scoring": {
        "kind": "points",
        "order": "asc",
        "leaderboard": true
      },
      "contests": {
        "skill": true,
        "entry": [
          "free"
        ]
      },
      "rewards": [
        {
          "id": "string",
          "grant": "item",
          "when": "score",
          "perPlayerPerDay": 0,
          "amount": 0
        }
      ],
      "thumbnail": "string",
      "fits": {},
      "piece": {
        "model": "string",
        "decor": "string",
        "cosmeticId": "string"
      },
      "author": "string"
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
curl -X GET "https://crossly.net/api/v1/world/games" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/games', {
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
    "https://crossly.net/api/v1/world/games",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/games", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/games');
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

uri = URI('https://crossly.net/api/v1/world/games')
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
    .uri(URI.create("https://crossly.net/api/v1/world/games"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listworldgames](https://crossly.net/docs/ref-listworldgames). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
