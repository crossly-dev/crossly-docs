<!-- Synced from https://crossly.net/docs/ref-getworldgamepackagestat.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Play stats for one of your Classic games: 30-day totals, the daily series the launcher ranks on (uniques, sessions, playtime, first-play bounces, D1/D7/D28), its ranking score, test impressions and players right now. ?days=1-90.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldgamepackagestat](https://crossly.net/docs/ref-getworldgamepackagestat)**, the always-current version.

## Play stats for one of your Classic games: 30-day totals, the daily series the launcher ranks on (uniques, sessions, playtime, first-play bounces, D1/D7/D28), its ranking score, test impressions and players right now. ?days=1-90.

**`GET https://crossly.net/api/v1/world/games/packages/{id}/stats`** — Play stats for one of your Classic games: 30-day totals, the daily series the launcher ranks on (uniques, sessions, playtime, first-play bounces, D1/D7/D28), its ranking score, test impressions and players right now. ?days=1-90.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |
| `days` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.days` | number | yes |  |
| `data.totals` | object | yes |  |
| `data.totals.days` | number | yes |  |
| `data.totals.players` | number | yes |  |
| `data.totals.rounds` | number | yes |  |
| `data.totals.placed` | number | yes |  |
| `data.totals.rewards` | GetWorldGamePackageResponseDataStatsRewards[] | yes |  |
| `data.totals.sales` | GetWorldGamePackageResponseDataStatsSales[] | yes |  |
| `data.totals.contests` | number | yes |  |
| `data.totals.returning` | number | yes |  |
| `data.totals.retention` | number | no |  |
| `data.totals.reports` | object | yes |  |
| `data.totals.stars` | object | yes | 1172 ratings: average stars (null before the first) and how many. |
| `data.playingNow` | number | yes |  |
| `data.score` | number | yes |  |
| `data.testImpressions` | object | no |  |
| `data.testImpressions.granted` | number | yes |  |
| `data.testImpressions.served` | number | yes |  |
| `data.testImpressions.done` | boolean | yes |  |
| `data.daily` | GetWorldGamePackageStatResponseDataDaily[] | yes |  |
| `data.daily.day` | string | yes |  |
| `data.daily.uniques` | number | yes |  |
| `data.daily.sessions` | number | yes |  |
| `data.daily.newPlayers` | number | yes |  |
| `data.daily.playtimeSeconds` | number | yes |  |
| `data.daily.firstPlayBounces` | number | yes |  |
| `data.daily.d1Retained` | number | yes |  |
| `data.daily.d7Retained` | number | yes |  |
| `data.daily.d28Retained` | number | yes |  |
| `data.daily.votes` | number | yes |  |
| `data.daily.reports` | number | yes |  |
| `data.daily.crashes` | number | yes |  |
| `data.daily.spendCents` | number | yes |  |

```json
{
  "data": {
    "days": 0,
    "totals": {
      "days": 0,
      "players": 0,
      "rounds": 0,
      "placed": 0,
      "rewards": [
        {
          "rewardId": "string",
          "granted": 0
        }
      ],
      "sales": [
        {
          "itemId": "string",
          "sold": 0
        }
      ],
      "contests": 0,
      "returning": 0,
      "retention": 0,
      "reports": {
        "open": 0,
        "total": 0
      },
      "stars": {
        "average": 0,
        "count": 0
      }
    },
    "playingNow": 0,
    "score": 0,
    "testImpressions": {
      "granted": 0,
      "served": 0,
      "done": true
    },
    "daily": [
      {
        "day": "string",
        "uniques": 0,
        "sessions": 0,
        "newPlayers": 0,
        "playtimeSeconds": 0,
        "firstPlayBounces": 0,
        "d1Retained": 0,
        "d7Retained": 0,
        "d28Retained": 0,
        "votes": 0,
        "reports": 0,
        "crashes": 0,
        "spendCents": 0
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
curl -X GET "https://crossly.net/api/v1/world/games/packages/{id}/stats" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/games/packages/{id}/stats', {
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
    "https://crossly.net/api/v1/world/games/packages/{id}/stats",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/games/packages/{id}/stats", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/games/packages/{id}/stats');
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

uri = URI('https://crossly.net/api/v1/world/games/packages/{id}/stats')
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
    .uri(URI.create("https://crossly.net/api/v1/world/games/packages/{id}/stats"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldgamepackagestat](https://crossly.net/docs/ref-getworldgamepackagestat). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
