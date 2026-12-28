<!-- Synced from https://crossly.net/docs/ref-getworldsearch.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Search experiences by title, creator, tags and genre (typo-tolerant, synonyms such as obby / obstacle). Filters: genre, rating (everyone keeps to Everyone), device, players (one server holds at least N), minThumbs (percent), live, friends. No results suggests a chart.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldsearch](https://crossly.net/docs/ref-getworldsearch)**, the always-current version.

## Search experiences by title, creator, tags and genre (typo-tolerant, synonyms such as obby / obstacle). Filters: genre, rating (everyone keeps to Everyone), device, players (one server holds at least N), minThumbs (percent), live, friends. No results suggests a chart.

**`GET https://crossly.net/api/v1/worlds/search`** — Search experiences by title, creator, tags and genre (typo-tolerant, synonyms such as obby / obstacle). Filters: genre, rating (everyone keeps to Everyone), device, players (one server holds at least N), minThumbs (percent), live, friends. No results suggests a chart.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `q` | query | string | no |  |
| `genre` | query | string | no |  |
| `rating` | query | string | no |  |
| `device` | query | string | no |  |
| `players` | query | number | no |  |
| `minThumbs` | query | number | no |  |
| `live` | query | string | no |  |
| `friends` | query | string | no |  |
| `limit` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.q` | string | yes |  |
| `data.generatedAt` | string | yes |  |
| `data.results` | GetWorldSearchResponseDataResults[] | yes |  |
| `data.results.relevance` | number | yes |  |
| `data.results.exact` | boolean | yes |  |
| `data.results.genre` | string | yes | One of: `shopping` \| `other` \| `social` \| `strategy` \| `hangout` \| `simulation` \| `obby` \| `adventure` \| `roleplay` \| `sports` \| `arcade` \| `card_games`. |
| `data.results.devices` | string[] | yes |  |
| `data.results.maxPlayers` | number | no | Most players one server holds (null: unknown). |
| `data.results.up` | number | yes |  |
| `data.results.down` | number | yes |  |
| `data.results.thumbsUp` | number | no | Whole-number thumbs-up percentage (null: no votes yet). |
| `data.results.favorites` | number | yes |  |
| `data.results.sponsored` | boolean | yes | Paid placement (06 section 9): `label` is then always "Sponsored". |
| `data.results.label` | string | no |  |
| `data.results.campaignId` | string | no |  |
| `data.results.shop` | object | no | The seller behind a Worlds experience, linking back to their shop (buyer-led discovery). |
| `data.results.icon` | string | no | A Carnival game's square icon (1176 media role "icon", approved; falls back to the thumbnail). `thumbnail` is then the creator's thumbnail role, else the first approved screenshot, else the experience icon. Absent elsewhere. |
| `data.results.key` | string | yes |  |
| `data.results.kind` | string | yes | One of: `worlds` \| `classic` \| `first_party` \| `tcg_table`. |
| `data.results.row` | string | yes | One of: `new` \| `top` \| `friends` \| `more`. |
| `data.results.slot` | number | yes | Position in the layout: 0..11 the portal ring, then the rest. |
| `data.results.title` | string | yes |  |
| `data.results.subtitle` | string | yes | ASCII, short: the creator, or what it is. |
| `data.results.thumbnail` | string | no |  |
| `data.results.rating` | string | yes | One of: `everyone` \| `teen` \| `mature`. |
| `data.results.descriptors` | string[] | no | Content descriptors from the rating questionnaire (IARC style), shown with the badge on every surface. |
| `data.results.stars` | object | no |  |
| `data.results.ccu` | number | yes | Players in it now (every api container, refreshed every few seconds). |
| `data.results.friends` | object[] | yes | Your friends in it now (mutual follows), at most five named; `friendsCount` is all of them. |
| `data.results.friendsCount` | number | yes |  |
| `data.results.firstParty` | boolean | yes |  |
| `data.results.newAndRising` | boolean | yes | In its guaranteed test impressions ("New & rising"). |
| `data.results.score` | number | yes | The ranking composite over the last 28 days (discoveryScore). |
| `data.results.play` | object | yes |  |
| `data.suggestion` | object | no | With no results: a chart to try instead (06 section 12: zero results suggest charts). |
| `data.suggestion.chart` | string | yes | One of: `friends` \| `top-playing` \| `trending` \| `new-rising` \| `top-rated` \| `most-favorited`. |
| `data.suggestion.label` | string | yes |  |
| `data.suggestion.blurb` | string | yes |  |
| `data.suggestion.genre` | string | no | One of: `shopping` \| `other` \| `social` \| `strategy` \| `hangout` \| `simulation` \| `obby` \| `adventure` \| `roleplay` \| `sports` \| `arcade` \| `card_games`. |
| `data.suggestion.generatedAt` | string | yes |  |
| `data.suggestion.entries` | GetWorldSearchResponseDataSuggestionEntries[] | yes |  |

```json
{
  "data": {
    "q": "string",
    "generatedAt": "string",
    "results": [
      {
        "relevance": 0,
        "exact": true,
        "genre": "shopping",
        "devices": [
          "string"
        ],
        "maxPlayers": 0,
        "up": 0,
        "down": 0,
        "thumbsUp": 0,
        "favorites": 0,
        "sponsored": true,
        "label": "string",
        "campaignId": "string",
        "shop": {
          "username": "string",
          "href": "string"
        },
        "icon": "string",
        "key": "string",
        "kind": "worlds",
        "row": "new",
        "slot": 0,
        "title": "string",
        "subtitle": "string",
        "thumbnail": "string",
        "rating": "everyone",
        "descriptors": [
          "string"
        ],
        "stars": {
          "average": 0,
          "count": 0
        },
        "ccu": 0,
        "friends": [
          {}
        ],
        "friendsCount": 0,
        "firstParty": true,
        "newAndRising": true,
        "score": 0,
        "play": {
          "href": "string",
          "place": "string"
        }
      }
    ],
    "suggestion": {
      "chart": "friends",
      "label": "string",
      "blurb": "string",
      "genre": "shopping",
      "generatedAt": "string",
      "entries": [
        {
          "rank": 0,
          "value": 0,
          "genre": "shopping",
          "devices": [
            "string"
          ],
          "maxPlayers": 0,
          "up": 0,
          "down": 0,
          "thumbsUp": 0,
          "favorites": 0,
          "sponsored": true,
          "label": "string",
          "campaignId": "string",
          "shop": {},
          "icon": "string",
          "key": "string",
          "kind": "worlds",
          "row": "new",
          "slot": 0,
          "title": "string",
          "subtitle": "string",
          "thumbnail": "string",
          "rating": "everyone",
          "descriptors": [
            "string"
          ],
          "stars": {},
          "ccu": 0,
          "friends": [
            {}
          ],
          "friendsCount": 0,
          "firstParty": true,
          "newAndRising": true,
          "score": 0,
          "play": {}
        }
      ]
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
curl -X GET "https://crossly.net/api/v1/worlds/search" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/search', {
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
    "https://crossly.net/api/v1/worlds/search",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/search", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/search');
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

uri = URI('https://crossly.net/api/v1/worlds/search')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/search"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldsearch](https://crossly.net/docs/ref-getworldsearch). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
