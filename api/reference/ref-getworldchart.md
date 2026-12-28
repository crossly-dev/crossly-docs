<!-- Synced from https://crossly.net/docs/ref-getworldchart.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A chart: top-playing (players now), trending (this week vs last, retention-weighted), top-rated (Wilson lower bound of thumbs up, 10+ votes), new-rising, friends, most-favorited; ?genre= cuts it to one genre. Organic only: nothing paid.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldchart](https://crossly.net/docs/ref-getworldchart)**, the always-current version.

## A chart: top-playing (players now), trending (this week vs last, retention-weighted), top-rated (Wilson lower bound of thumbs up, 10+ votes), new-rising, friends, most-favorited; ?genre= cuts it to one genre. Organic only: nothing paid.

**`GET https://crossly.net/api/v1/worlds/charts/{chart}`** — A chart: top-playing (players now), trending (this week vs last, retention-weighted), top-rated (Wilson lower bound of thumbs up, 10+ votes), new-rising, friends, most-favorited; ?genre= cuts it to one genre. Organic only: nothing paid.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `chart` | path | string | yes |  |
| `genre` | query | string | no |  |
| `limit` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.chart` | string | yes | One of: `friends` \| `top-playing` \| `trending` \| `new-rising` \| `top-rated` \| `most-favorited`. |
| `data.label` | string | yes |  |
| `data.blurb` | string | yes |  |
| `data.genre` | string | no | One of: `shopping` \| `other` \| `social` \| `strategy` \| `hangout` \| `simulation` \| `obby` \| `adventure` \| `roleplay` \| `sports` \| `arcade` \| `card_games`. |
| `data.generatedAt` | string | yes |  |
| `data.entries` | GetWorldChartResponseDataEntries[] | yes |  |
| `data.entries.rank` | number | yes |  |
| `data.entries.value` | number | yes |  |
| `data.entries.genre` | string | yes | One of: `shopping` \| `other` \| `social` \| `strategy` \| `hangout` \| `simulation` \| `obby` \| `adventure` \| `roleplay` \| `sports` \| `arcade` \| `card_games`. |
| `data.entries.devices` | string[] | yes |  |
| `data.entries.maxPlayers` | number | no | Most players one server holds (null: unknown). |
| `data.entries.up` | number | yes |  |
| `data.entries.down` | number | yes |  |
| `data.entries.thumbsUp` | number | no | Whole-number thumbs-up percentage (null: no votes yet). |
| `data.entries.favorites` | number | yes |  |
| `data.entries.sponsored` | boolean | yes | Paid placement (06 section 9): `label` is then always "Sponsored". |
| `data.entries.label` | string | no |  |
| `data.entries.campaignId` | string | no |  |
| `data.entries.shop` | object | no | The seller behind a Worlds experience, linking back to their shop (buyer-led discovery). |
| `data.entries.icon` | string | no | A Carnival game's square icon (1176 media role "icon", approved; falls back to the thumbnail). `thumbnail` is then the creator's thumbnail role, else the first approved screenshot, else the experience icon. Absent elsewhere. |
| `data.entries.key` | string | yes |  |
| `data.entries.kind` | string | yes | One of: `worlds` \| `classic` \| `first_party` \| `tcg_table`. |
| `data.entries.row` | string | yes | One of: `new` \| `top` \| `friends` \| `more`. |
| `data.entries.slot` | number | yes | Position in the layout: 0..11 the portal ring, then the rest. |
| `data.entries.title` | string | yes |  |
| `data.entries.subtitle` | string | yes | ASCII, short: the creator, or what it is. |
| `data.entries.thumbnail` | string | no |  |
| `data.entries.rating` | string | yes | One of: `everyone` \| `teen` \| `mature`. |
| `data.entries.descriptors` | string[] | no | Content descriptors from the rating questionnaire (IARC style), shown with the badge on every surface. |
| `data.entries.stars` | object | no |  |
| `data.entries.ccu` | number | yes | Players in it now (every api container, refreshed every few seconds). |
| `data.entries.friends` | object[] | yes | Your friends in it now (mutual follows), at most five named; `friendsCount` is all of them. |
| `data.entries.friendsCount` | number | yes |  |
| `data.entries.firstParty` | boolean | yes |  |
| `data.entries.newAndRising` | boolean | yes | In its guaranteed test impressions ("New & rising"). |
| `data.entries.score` | number | yes | The ranking composite over the last 28 days (discoveryScore). |
| `data.entries.play` | object | yes |  |

```json
{
  "data": {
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
curl -X GET "https://crossly.net/api/v1/worlds/charts/{chart}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/charts/{chart}', {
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
    "https://crossly.net/api/v1/worlds/charts/{chart}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/charts/{chart}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/charts/{chart}');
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

uri = URI('https://crossly.net/api/v1/worlds/charts/{chart}')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/charts/{chart}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldchart](https://crossly.net/docs/ref-getworldchart). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
