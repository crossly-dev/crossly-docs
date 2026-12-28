<!-- Synced from https://crossly.net/docs/ref-getgameeventsummary.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The results of one of your metaverse events (a Branding event of type scavenger_hunt or pack_break): for a hunt -- status, place, coins and clues, players, finishers, winners (place, masked name, when) and the rewards paid or failed per kind; for a pack break -- status, whether it is live on the stage, spots, spots sold and hits revealed. 404 for an event that is not a World event of yours.

> Read this page on crossly.net: **[crossly.net/docs/ref-getgameeventsummary](https://crossly.net/docs/ref-getgameeventsummary)**, the always-current version.

## The results of one of your metaverse events (a Branding event of type scavenger_hunt or pack_break): for a hunt -- status, place, coins and clues, players, finishers, winners (place, masked name, when) and the rewards paid or failed per kind; for a pack break -- status, whether it is live on the stage, spots, spots sold and hits revealed. 404 for an event that is not a World event of yours.

**`GET https://crossly.net/api/v1/games/events/{eventId}/summary`** — The results of one of your metaverse events (a Branding event of type scavenger_hunt or pack_break): for a hunt -- status, place, coins and clues, players, finishers, winners (place, masked name, when) and the rewards paid or failed per kind; for a pack break -- status, whether it is live on the stage, spots, spots sold and hits revealed. 404 for an event that is not a World event of yours.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `eventId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.kind` | string | yes |  |
| `data.huntId` | string | no |  |
| `data.status` | string | yes |  |
| `data.place` | object | no |  |
| `data.place.kind` | string | yes | One of: `showroom` \| `plot` \| `convention`. |
| `data.place.name` | string | yes |  |
| `data.place.slug` | string | no |  |
| `data.coins` | number | no |  |
| `data.clues` | number | no |  |
| `data.players` | number | no |  |
| `data.finishers` | number | no |  |
| `data.winners` | GetGameEventSummaryResponseDataOneOfWinners[] | no |  |
| `data.winners.place` | number | yes |  |
| `data.winners.name` | string | yes |  |
| `data.winners.finishedAt` | string | yes |  |
| `data.rewards` | GetGameEventSummaryResponseDataOneOfRewards[] | no |  |
| `data.rewards.kind` | string | yes | One of: `world_item` \| `discount_code` \| `bucks` \| `loyalty_points`. |
| `data.rewards.paid` | number | yes |  |
| `data.rewards.failed` | number | yes |  |
| `data.rules` | object | no |  |
| `data.rules.days` | number | yes |  |
| `data.rules.timeLimitMinutes` | number | no |  |
| `data.rules.hints` | boolean | yes |  |
| `data.rules.winners` | number | yes |  |
| `data.rules.ordered` | boolean | yes |  |
| `data.buildLink` | string | no | The Worlds app link that opens the builder for this hunt. |
| `data.breakId` | string | no |  |
| `data.live` | boolean | no |  |
| `data.spots` | number | no |  |
| `data.spotsSold` | number | no |  |
| `data.hits` | number | no |  |
| `data.stage` | object | no |  |
| `data.stage.name` | string | yes |  |
| `data.stage.slug` | string | yes |  |

```json
{
  "data": {
    "kind": "string",
    "huntId": "string",
    "status": "string",
    "place": {
      "kind": "showroom",
      "name": "string",
      "slug": "string"
    },
    "coins": 0,
    "clues": 0,
    "players": 0,
    "finishers": 0,
    "winners": [
      {
        "place": 0,
        "name": "string",
        "finishedAt": "string"
      }
    ],
    "rewards": [
      {
        "kind": "world_item",
        "paid": 0,
        "failed": 0
      }
    ],
    "rules": {
      "days": 0,
      "timeLimitMinutes": 0,
      "hints": true,
      "winners": 0,
      "ordered": true
    },
    "buildLink": "string",
    "breakId": "string",
    "live": true,
    "spots": 0,
    "spotsSold": 0,
    "hits": 0,
    "stage": {
      "name": "string",
      "slug": "string"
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
curl -X GET "https://crossly.net/api/v1/games/events/{eventId}/summary" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/games/events/{eventId}/summary', {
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
    "https://crossly.net/api/v1/games/events/{eventId}/summary",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/games/events/{eventId}/summary", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/games/events/{eventId}/summary');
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

uri = URI('https://crossly.net/api/v1/games/events/{eventId}/summary')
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
    .uri(URI.create("https://crossly.net/api/v1/games/events/{eventId}/summary"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getgameeventsummary](https://crossly.net/docs/ref-getgameeventsummary). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
