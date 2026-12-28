<!-- Synced from https://crossly.net/docs/ref-getworldplaza.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The Carnival Plaza district: the twelve-portal ring (a sponsored portal can only take the last slot, labelled), the new & rising row, the featured stage's editorial pick and four chart boards, with players now and friends inside.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldplaza](https://crossly.net/docs/ref-getworldplaza)**, the always-current version.

## The Carnival Plaza district: the twelve-portal ring (a sponsored portal can only take the last slot, labelled), the new & rising row, the featured stage's editorial pick and four chart boards, with players now and friends inside.

**`GET https://crossly.net/api/v1/worlds/plaza`** — The Carnival Plaza district: the twelve-portal ring (a sponsored portal can only take the last slot, labelled), the new & rising row, the featured stage's editorial pick and four chart boards, with players now and friends inside.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.weights` | string | yes |  |
| `data.generatedAt` | string | yes |  |
| `data.ring` | GetWorldPlazaResponseDataRing[] | yes | The ring, in slot order (<= 12); a sponsored portal can only be the last. |
| `data.ring.genre` | string | yes | One of: `shopping` \| `other` \| `social` \| `strategy` \| `hangout` \| `simulation` \| `obby` \| `adventure` \| `roleplay` \| `sports` \| `arcade` \| `card_games`. |
| `data.ring.devices` | string[] | yes |  |
| `data.ring.maxPlayers` | number | no | Most players one server holds (null: unknown). |
| `data.ring.up` | number | yes |  |
| `data.ring.down` | number | yes |  |
| `data.ring.thumbsUp` | number | no | Whole-number thumbs-up percentage (null: no votes yet). |
| `data.ring.favorites` | number | yes |  |
| `data.ring.sponsored` | boolean | yes | Paid placement (06 section 9): `label` is then always "Sponsored". |
| `data.ring.label` | string | no |  |
| `data.ring.campaignId` | string | no |  |
| `data.ring.shop` | object | no | The seller behind a Worlds experience, linking back to their shop (buyer-led discovery). |
| `data.ring.icon` | string | no | A Carnival game's square icon (1176 media role "icon", approved; falls back to the thumbnail). `thumbnail` is then the creator's thumbnail role, else the first approved screenshot, else the experience icon. Absent elsewhere. |
| `data.ring.key` | string | yes |  |
| `data.ring.kind` | string | yes | One of: `worlds` \| `classic` \| `first_party` \| `tcg_table`. |
| `data.ring.row` | string | yes | One of: `new` \| `top` \| `friends` \| `more`. |
| `data.ring.slot` | number | yes | Position in the layout: 0..11 the portal ring, then the rest. |
| `data.ring.title` | string | yes |  |
| `data.ring.subtitle` | string | yes | ASCII, short: the creator, or what it is. |
| `data.ring.thumbnail` | string | no |  |
| `data.ring.rating` | string | yes | One of: `everyone` \| `teen` \| `mature`. |
| `data.ring.descriptors` | string[] | no | Content descriptors from the rating questionnaire (IARC style), shown with the badge on every surface. |
| `data.ring.stars` | object | no |  |
| `data.ring.ccu` | number | yes | Players in it now (every api container, refreshed every few seconds). |
| `data.ring.friends` | object[] | yes | Your friends in it now (mutual follows), at most five named; `friendsCount` is all of them. |
| `data.ring.friendsCount` | number | yes |  |
| `data.ring.firstParty` | boolean | yes |  |
| `data.ring.newAndRising` | boolean | yes | In its guaranteed test impressions ("New & rising"). |
| `data.ring.score` | number | yes | The ranking composite over the last 28 days (discoveryScore). |
| `data.ring.play` | object | yes |  |
| `data.rising` | GetWorldPlazaResponseDataRing[] | yes |  |
| `data.rising.genre` | string | yes | One of: `shopping` \| `other` \| `social` \| `strategy` \| `hangout` \| `simulation` \| `obby` \| `adventure` \| `roleplay` \| `sports` \| `arcade` \| `card_games`. |
| `data.rising.devices` | string[] | yes |  |
| `data.rising.maxPlayers` | number | no | Most players one server holds (null: unknown). |
| `data.rising.up` | number | yes |  |
| `data.rising.down` | number | yes |  |
| `data.rising.thumbsUp` | number | no | Whole-number thumbs-up percentage (null: no votes yet). |
| `data.rising.favorites` | number | yes |  |
| `data.rising.sponsored` | boolean | yes | Paid placement (06 section 9): `label` is then always "Sponsored". |
| `data.rising.label` | string | no |  |
| `data.rising.campaignId` | string | no |  |
| `data.rising.shop` | object | no | The seller behind a Worlds experience, linking back to their shop (buyer-led discovery). |
| `data.rising.icon` | string | no | A Carnival game's square icon (1176 media role "icon", approved; falls back to the thumbnail). `thumbnail` is then the creator's thumbnail role, else the first approved screenshot, else the experience icon. Absent elsewhere. |
| `data.rising.key` | string | yes |  |
| `data.rising.kind` | string | yes | One of: `worlds` \| `classic` \| `first_party` \| `tcg_table`. |
| `data.rising.row` | string | yes | One of: `new` \| `top` \| `friends` \| `more`. |
| `data.rising.slot` | number | yes | Position in the layout: 0..11 the portal ring, then the rest. |
| `data.rising.title` | string | yes |  |
| `data.rising.subtitle` | string | yes | ASCII, short: the creator, or what it is. |
| `data.rising.thumbnail` | string | no |  |
| `data.rising.rating` | string | yes | One of: `everyone` \| `teen` \| `mature`. |
| `data.rising.descriptors` | string[] | no | Content descriptors from the rating questionnaire (IARC style), shown with the badge on every surface. |
| `data.rising.stars` | object | no |  |
| `data.rising.ccu` | number | yes | Players in it now (every api container, refreshed every few seconds). |
| `data.rising.friends` | object[] | yes | Your friends in it now (mutual follows), at most five named; `friendsCount` is all of them. |
| `data.rising.friendsCount` | number | yes |  |
| `data.rising.firstParty` | boolean | yes |  |
| `data.rising.newAndRising` | boolean | yes | In its guaranteed test impressions ("New & rising"). |
| `data.rising.score` | number | yes | The ranking composite over the last 28 days (discoveryScore). |
| `data.rising.play` | object | yes |  |
| `data.featured` | object | no |  |
| `data.featured.genre` | string | yes | One of: `shopping` \| `other` \| `social` \| `strategy` \| `hangout` \| `simulation` \| `obby` \| `adventure` \| `roleplay` \| `sports` \| `arcade` \| `card_games`. |
| `data.featured.devices` | string[] | yes |  |
| `data.featured.maxPlayers` | number | no | Most players one server holds (null: unknown). |
| `data.featured.up` | number | yes |  |
| `data.featured.down` | number | yes |  |
| `data.featured.thumbsUp` | number | no | Whole-number thumbs-up percentage (null: no votes yet). |
| `data.featured.favorites` | number | yes |  |
| `data.featured.sponsored` | boolean | yes | Paid placement (06 section 9): `label` is then always "Sponsored". |
| `data.featured.label` | string | no |  |
| `data.featured.campaignId` | string | no |  |
| `data.featured.shop` | object | no | The seller behind a Worlds experience, linking back to their shop (buyer-led discovery). |
| `data.featured.icon` | string | no | A Carnival game's square icon (1176 media role "icon", approved; falls back to the thumbnail). `thumbnail` is then the creator's thumbnail role, else the first approved screenshot, else the experience icon. Absent elsewhere. |
| `data.featured.key` | string | yes |  |
| `data.featured.kind` | string | yes | One of: `worlds` \| `classic` \| `first_party` \| `tcg_table`. |
| `data.featured.row` | string | yes | One of: `new` \| `top` \| `friends` \| `more`. |
| `data.featured.slot` | number | yes | Position in the layout: 0..11 the portal ring, then the rest. |
| `data.featured.title` | string | yes |  |
| `data.featured.subtitle` | string | yes | ASCII, short: the creator, or what it is. |
| `data.featured.thumbnail` | string | no |  |
| `data.featured.rating` | string | yes | One of: `everyone` \| `teen` \| `mature`. |
| `data.featured.descriptors` | string[] | no | Content descriptors from the rating questionnaire (IARC style), shown with the badge on every surface. |
| `data.featured.stars` | object | no |  |
| `data.featured.ccu` | number | yes | Players in it now (every api container, refreshed every few seconds). |
| `data.featured.friends` | UserIdName[] | yes | Your friends in it now (mutual follows), at most five named; `friendsCount` is all of them. |
| `data.featured.friendsCount` | number | yes |  |
| `data.featured.firstParty` | boolean | yes |  |
| `data.featured.newAndRising` | boolean | yes | In its guaranteed test impressions ("New & rising"). |
| `data.featured.score` | number | yes | The ranking composite over the last 28 days (discoveryScore). |
| `data.featured.play` | object | yes |  |
| `data.featuredNote` | string | no | The editorial line under the featured stage. |
| `data.boards` | GetWorldPlazaResponseDataBoards[] | yes |  |
| `data.boards.chart` | string | yes | One of: `friends` \| `top-playing` \| `trending` \| `new-rising` \| `top-rated` \| `most-favorited`. |
| `data.boards.label` | string | yes |  |
| `data.boards.lines` | object[] | yes |  |
| `data.firstPartyShare` | number | yes |  |

```json
{
  "data": {
    "weights": "string",
    "generatedAt": "string",
    "ring": [
      {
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
    "rising": [
      {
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
    "featured": {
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
        {
          "userId": "string",
          "name": "string"
        }
      ],
      "friendsCount": 0,
      "firstParty": true,
      "newAndRising": true,
      "score": 0,
      "play": {
        "href": "string",
        "place": "string"
      }
    },
    "featuredNote": "string",
    "boards": [
      {
        "chart": "friends",
        "label": "string",
        "lines": [
          {}
        ]
      }
    ],
    "firstPartyShare": 0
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
curl -X GET "https://crossly.net/api/v1/worlds/plaza" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/plaza', {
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
    "https://crossly.net/api/v1/worlds/plaza",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/plaza", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/plaza');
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

uri = URI('https://crossly.net/api/v1/worlds/plaza')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/plaza"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldplaza](https://crossly.net/docs/ref-getworldplaza). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
