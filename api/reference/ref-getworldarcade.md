<!-- Synced from https://crossly.net/docs/ref-getworldarcade.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The Arcade in Crossly World: data.cabinets (slot, where it stands, host -- piece, price_guess or empty --, game, title, blurb, the piece it hosts and where, record, packageId and thumbnail for a creator game from the Game Directory, players) and data.scores (the High Score wall: per game a title, kind -- leaderboard, record or top -- and up to five ASCII lines; a name shows only for somebody who chose to be seen by name, everyone else is "A player"), plus creatorGames (creator games with a cabinet now). Games are played in the world.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldarcade](https://crossly.net/docs/ref-getworldarcade)**, the always-current version.

## The Arcade in Crossly World: data.cabinets (slot, where it stands, host -- piece, price_guess or empty --, game, title, blurb, the piece it hosts and where, record, packageId and thumbnail for a creator game from the Game Directory, players) and data.scores (the High Score wall: per game a title, kind -- leaderboard, record or top -- and up to five ASCII lines; a name shows only for somebody who chose to be seen by name, everyone else is "A player"), plus creatorGames (creator games with a cabinet now). Games are played in the world.

**`GET https://crossly.net/api/v1/world/arcade`** — The Arcade in Crossly World: data.cabinets (slot, where it stands, host -- piece, price_guess or empty --, game, title, blurb, the piece it hosts and where, record, packageId and thumbnail for a creator game from the Game Directory, players) and data.scores (the High Score wall: per game a title, kind -- leaderboard, record or top -- and up to five ASCII lines; a name shows only for somebody who chose to be seen by name, everyone else is "A player"), plus creatorGames (creator games with a cabinet now). Games are played in the world.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.cabinets` | GetWorldArcadeResponseDataCabinets[] | yes |  |
| `data.cabinets.slot` | number | yes |  |
| `data.cabinets.position` | number[] | yes | The cabinet body's spot (its back to the wall). |
| `data.cabinets.rotationY` | number | yes |  |
| `data.cabinets.host` | string | yes | One of: `price_guess` \| `piece` \| `empty`. |
| `data.cabinets.game` | string | yes | `arcade_cabinet`, `price_guess`, `connect_four`..., `c_<handle>` for a creator's game, '' when empty. |
| `data.cabinets.title` | string | yes | On its screen and the wall: ASCII, at most 22 characters. |
| `data.cabinets.blurb` | string | yes | One line for the HUD card. |
| `data.cabinets.piece` | object | no | The interactive piece it hosts, where it stands; null for Price Guess and an empty cabinet. |
| `data.cabinets.pieceIsCabinet` | boolean | yes | True when the piece IS the cabinet (Light Chase): no body is drawn for this slot. |
| `data.cabinets.record` | string | no | One of: `light_chase` \| `basketball` \| `trivia` \| `claw`. |
| `data.cabinets.packageId` | string | no | A creator's game: the directory id and thumbnail, the leaderboard order. |
| `data.cabinets.thumbnail` | string | no |  |
| `data.cabinets.scoreOrder` | string | no | One of: `asc` \| `desc`. |
| `data.cabinets.players` | string | yes |  |
| `data.cabinets.accent` | number | yes | Index into ARCADE_NEON: the screen's accent. |
| `data.scores` | GetWorldArcadeResponseDataScores[] | yes |  |
| `data.scores.game` | string | yes | The cabinet's `game`. |
| `data.scores.title` | string | yes |  |
| `data.scores.kind` | string | yes | `leaderboard`: Price Guess's ranking; `record`: a piece's room record; `top`: a creator game's best scores. One of: `top` \| `record` \| `leaderboard`. |
| `data.scores.lines` | string[] | yes | ASCII, at most ARCADE_SCORE_ROWS. |
| `data.creatorGames` | number | yes | Creators' games live in the Arcade right now. |

```json
{
  "data": {
    "cabinets": [
      {
        "slot": 0,
        "position": [
          0
        ],
        "rotationY": 0,
        "host": "price_guess",
        "game": "string",
        "title": "string",
        "blurb": "string",
        "piece": {
          "model": "string",
          "position": [
            0
          ],
          "rotationY": 0
        },
        "pieceIsCabinet": true,
        "record": "light_chase",
        "packageId": "string",
        "thumbnail": "string",
        "scoreOrder": "asc",
        "players": "string",
        "accent": 0
      }
    ],
    "scores": [
      {
        "game": "string",
        "title": "string",
        "kind": "top",
        "lines": [
          "string"
        ]
      }
    ],
    "creatorGames": 0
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
curl -X GET "https://crossly.net/api/v1/world/arcade" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/arcade', {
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
    "https://crossly.net/api/v1/world/arcade",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/arcade", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/arcade');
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

uri = URI('https://crossly.net/api/v1/world/arcade')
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
    .uri(URI.create("https://crossly.net/api/v1/world/arcade"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldarcade](https://crossly.net/docs/ref-getworldarcade). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
