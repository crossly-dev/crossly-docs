<!-- Synced from https://crossly.net/docs/ref-gettcgtournament.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A tournament's standings (points, opponents' and game win %), this round's pairings and your seat.

> Read this page on crossly.net: **[crossly.net/docs/ref-gettcgtournament](https://crossly.net/docs/ref-gettcgtournament)**, the always-current version.

## A tournament's standings (points, opponents' and game win %), this round's pairings and your seat.

**`GET https://crossly.net/api/v1/tcg/tournaments/{id}`** — A tournament's standings (points, opponents' and game win %), this round's pairings and your seat.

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
| `data.players` | number | yes |  |
| `data.registered` | boolean | yes |  |
| `data.standings` | TcgTournamentResponseDataStandings[] | yes |  |
| `data.standings.name` | string | no |  |
| `data.standings.finalRank` | number | no |  |
| `data.standings.you` | boolean | yes |  |
| `data.standings.userId` | string | yes |  |
| `data.standings.points` | number | yes |  |
| `data.standings.wins` | number | yes |  |
| `data.standings.losses` | number | yes |  |
| `data.standings.draws` | number | yes |  |
| `data.standings.byes` | number | yes |  |
| `data.standings.omw` | number | yes | Opponents' match-win %, each floored at 1/3. |
| `data.standings.gw` | number | yes | Own game-win % (one game per match here), floored at 1/3. |
| `data.standings.dropped` | boolean | yes |  |
| `data.standings.rank` | number | yes |  |
| `data.pairings` | TcgTournamentResponseDataPairings[] | yes |  |
| `data.pairings.id` | string | yes |  |
| `data.pairings.round` | number | yes |  |
| `data.pairings.topCut` | boolean | yes |  |
| `data.pairings.matchId` | string | no |  |
| `data.pairings.result` | string | no |  |
| `data.pairings.a` | object | yes |  |
| `data.pairings.b` | object | no |  |
| `data.id` | string | yes |  |
| `data.game` | string | yes |  |
| `data.name` | string | yes |  |
| `data.status` | string | yes |  |
| `data.rounds` | number | yes |  |
| `data.round` | number | yes |  |
| `data.topCut` | number | yes |  |
| `data.roundMinutes` | number | yes |  |
| `data.maxPlayers` | number | yes |  |
| `data.startsAt` | string | no |  |
| `data.roundEndsAt` | string | no |  |
| `data.hostId` | string | yes |  |

```json
{
  "data": {
    "players": 0,
    "registered": true,
    "standings": [
      {
        "name": "string",
        "finalRank": 0,
        "you": true,
        "userId": "string",
        "points": 0,
        "wins": 0,
        "losses": 0,
        "draws": 0,
        "byes": 0,
        "omw": 0,
        "gw": 0,
        "dropped": true,
        "rank": 0
      }
    ],
    "pairings": [
      {
        "id": "string",
        "round": 0,
        "topCut": true,
        "matchId": "string",
        "result": "string",
        "a": {
          "name": "string",
          "you": true
        },
        "b": {
          "name": "string",
          "you": true
        }
      }
    ],
    "id": "string",
    "game": "string",
    "name": "string",
    "status": "string",
    "rounds": 0,
    "round": 0,
    "topCut": 0,
    "roundMinutes": 0,
    "maxPlayers": 0,
    "startsAt": "string",
    "roundEndsAt": "string",
    "hostId": "string"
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
curl -X GET "https://crossly.net/api/v1/tcg/tournaments/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/tcg/tournaments/{id}', {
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
    "https://crossly.net/api/v1/tcg/tournaments/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/tcg/tournaments/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/tcg/tournaments/{id}');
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

uri = URI('https://crossly.net/api/v1/tcg/tournaments/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/tcg/tournaments/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-gettcgtournament](https://crossly.net/docs/ref-gettcgtournament). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
