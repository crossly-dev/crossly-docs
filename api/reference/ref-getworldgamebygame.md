<!-- Synced from https://crossly.net/docs/ref-getworldgamebygame.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A game's page, as the /games launcher shows it: the tile (players now, thumbs-up %, friends inside), description, tags, creator (Crossly for its own), rating with its content descriptors, visits, created and updated, release notes, gallery, what it sells (bought through Crossly checkout) and the Crossly World app link. :game is a Worlds experience id or any experience key.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldgamebygame](https://crossly.net/docs/ref-getworldgamebygame)**, the always-current version.

## A game's page, as the /games launcher shows it: the tile (players now, thumbs-up %, friends inside), description, tags, creator (Crossly for its own), rating with its content descriptors, visits, created and updated, release notes, gallery, what it sells (bought through Crossly checkout) and the Crossly World app link. :game is a Worlds experience id or any experience key.

**`GET https://crossly.net/api/v1/worlds/games/{game}`** — A game's page, as the /games launcher shows it: the tile (players now, thumbs-up %, friends inside), description, tags, creator (Crossly for its own), rating with its content descriptors, visits, created and updated, release notes, gallery, what it sells (bought through Crossly checkout) and the Crossly World app link. :game is a Worlds experience id or any experience key.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `game` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.key` | string | yes |  |
| `data.experienceId` | string | no | The Crossly Carnival game (Worlds engine experience) id (null: a Classic game, card game or table). |
| `data.tile` | object | yes |  |
| `data.tile.genre` | string | yes | One of: `shopping` \| `other` \| `social` \| `strategy` \| `hangout` \| `simulation` \| `obby` \| `adventure` \| `roleplay` \| `sports` \| `arcade` \| `card_games`. |
| `data.tile.devices` | string[] | yes |  |
| `data.tile.maxPlayers` | number | no | Most players one server holds (null: unknown). |
| `data.tile.up` | number | yes |  |
| `data.tile.down` | number | yes |  |
| `data.tile.thumbsUp` | number | no | Whole-number thumbs-up percentage (null: no votes yet). |
| `data.tile.favorites` | number | yes |  |
| `data.tile.sponsored` | boolean | yes | Paid placement (06 section 9): `label` is then always "Sponsored". |
| `data.tile.label` | string | no |  |
| `data.tile.campaignId` | string | no |  |
| `data.tile.shop` | object | no | The seller behind a Worlds experience, linking back to their shop (buyer-led discovery). |
| `data.tile.icon` | string | no | A Carnival game's square icon (1176 media role "icon", approved; falls back to the thumbnail). `thumbnail` is then the creator's thumbnail role, else the first approved screenshot, else the experience icon. Absent elsewhere. |
| `data.tile.key` | string | yes |  |
| `data.tile.kind` | string | yes | One of: `worlds` \| `classic` \| `first_party` \| `tcg_table`. |
| `data.tile.row` | string | yes | One of: `new` \| `top` \| `friends` \| `more`. |
| `data.tile.slot` | number | yes | Position in the layout: 0..11 the portal ring, then the rest. |
| `data.tile.title` | string | yes |  |
| `data.tile.subtitle` | string | yes | ASCII, short: the creator, or what it is. |
| `data.tile.thumbnail` | string | no |  |
| `data.tile.rating` | string | yes | One of: `everyone` \| `teen` \| `mature`. |
| `data.tile.descriptors` | string[] | no | Content descriptors from the rating questionnaire (IARC style), shown with the badge on every surface. |
| `data.tile.stars` | object | no |  |
| `data.tile.ccu` | number | yes | Players in it now (every api container, refreshed every few seconds). |
| `data.tile.friends` | UserIdName[] | yes | Your friends in it now (mutual follows), at most five named; `friendsCount` is all of them. |
| `data.tile.friendsCount` | number | yes |  |
| `data.tile.firstParty` | boolean | yes |  |
| `data.tile.newAndRising` | boolean | yes | In its guaranteed test impressions ("New & rising"). |
| `data.tile.score` | number | yes | The ranking composite over the last 28 days (discoveryScore). |
| `data.tile.play` | object | yes |  |
| `data.description` | string | yes |  |
| `data.tags` | string[] | yes |  |
| `data.genreLabel` | string | yes |  |
| `data.creator` | object | yes |  |
| `data.creator.name` | string | yes | "Crossly" for a house experience, else the seller's name or |
| `data.creator.href` | string | no | Their shop on Crossly, when they have one. |
| `data.creator.house` | boolean | yes |  |
| `data.media` | string[] | yes | Gallery images, hosted by Crossly; the first is the tile's thumbnail. |
| `data.visits` | number | yes | Sessions ever played. |
| `data.createdAt` | string | no |  |
| `data.updatedAt` | string | no |  |
| `data.rating` | object | yes |  |
| `data.rating.rating` | string | yes | One of: `everyone` \| `teen` \| `mature`. |
| `data.rating.label` | string | yes |  |
| `data.rating.descriptors` | string[] | yes | What raised the rating (IARC-style descriptors from the creator's questionnaire). |
| `data.rating.notices` | string[] | yes | Interactive elements: "Users interact", "In-experience purchases". |
| `data.places` | number | yes | Places in the experience (Worlds), 1 for anything else. |
| `data.serverBrowser` | boolean | yes | The Servers tab: public servers can be listed and joined one by one (Worlds). |
| `data.store` | GetWorldGameByGameResponseDataStore[] | yes |  |
| `data.store.id` | string | yes |  |
| `data.store.kind` | string | yes | One of: `product` \| `pass` \| `subscription` \| `private_server` \| `paid_access`. |
| `data.store.name` | string | yes |  |
| `data.store.description` | string | yes |  |
| `data.store.iconUrl` | string | no |  |
| `data.store.priceCents` | number | yes |  |
| `data.store.currency` | string | yes |  |
| `data.store.recurring` | boolean | yes |  |
| `data.store.paidRandom` | boolean | yes | A paid random item: its odds are on the checkout sheet before paying. |
| `data.store.owned` | boolean | yes | Signed in: you already own it (passes, subscriptions, entry). |
| `data.updates` | GetWorldGameByGameResponseDataUpdates[] | yes |  |
| `data.updates.number` | number | yes |  |
| `data.updates.notes` | string | yes |  |
| `data.updates.at` | string | yes |  |
| `data.appLink` | string | no | Opens it in the Crossly World app (Worlds only). |
| `data.showcase` | GetWorldExperienceShowcaseResponseDataShowcase[] | no | Listings the creator showcases on the game's page (1193, Carnival Studio › Details › Showcase): their own live Crossly listings, in their order; `href` opens the shop page. Optional: Classic games and older clients have none. |
| `data.showcase.id` | string | yes |  |
| `data.showcase.title` | string | yes |  |
| `data.showcase.price` | string | yes |  |
| `data.showcase.imageUrl` | string | no |  |
| `data.showcase.href` | string | yes |  |
| `data.gallery` | GetWorldGameByGameResponseDataGallery[] | yes | The creator's gallery (screenshots and videos uploaded in Carnival Studio, shown once a person approved them; api services/worlds/gallery), in the creator's order. Approved screenshots also lead `media`, so a client that only reads `media` still shows them. |
| `data.gallery.id` | string | yes |  |
| `data.gallery.kind` | string | yes | One of: `image` \| `video`. |
| `data.gallery.url` | string | yes | The file on Crossly's CDN. |
| `data.gallery.posterUrl` | string | no | A video's still (null: none; show the game's art). |
| `data.gallery.caption` | string | yes |  |
| `data.gallery.role` | string | no | Where it shows (1176): the gallery, or the game's icon / thumbnail / trailer (@crosslister/shared/carnival media.ts). One of: `trailer` \| `thumbnail` \| `icon` \| `gallery`. |
| `data.gallery.external` | object | no | A YouTube / Vimeo trailer link (`url` is its canonical watch address): play `embedUrl` in a sandboxed iframe, only after a click. |
| `data.art` | object | no | The game's art by role (1176; |
| `data.art.icon` | string | no |  |
| `data.art.thumbnail` | string | no |  |
| `data.art.trailer` | object | no | `external`: a YouTube / Vimeo trailer (its privacy-enhanced player, loaded only on a click); null: our own clip. |

```json
{
  "data": {
    "key": "string",
    "experienceId": "string",
    "tile": {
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
    "description": "string",
    "tags": [
      "string"
    ],
    "genreLabel": "string",
    "creator": {
      "name": "string",
      "href": "string",
      "house": true
    },
    "media": [
      "string"
    ],
    "visits": 0,
    "createdAt": "string",
    "updatedAt": "string",
    "rating": {
      "rating": "everyone",
      "label": "string",
      "descriptors": [
        "string"
      ],
      "notices": [
        "string"
      ]
    },
    "places": 0,
    "serverBrowser": true,
    "store": [
      {
        "id": "string",
        "kind": "product",
        "name": "string",
        "description": "string",
        "iconUrl": "string",
        "priceCents": 0,
        "currency": "string",
        "recurring": true,
        "paidRandom": true,
        "owned": true
      }
    ],
    "updates": [
      {
        "number": 0,
        "notes": "string",
        "at": "string"
      }
    ],
    "appLink": "string",
    "showcase": [
      {
        "id": "string",
        "title": "string",
        "price": "string",
        "imageUrl": "string",
        "href": "string"
      }
    ],
    "gallery": [
      {
        "id": "string",
        "kind": "image",
        "url": "string",
        "posterUrl": "string",
        "caption": "string",
        "role": "trailer",
        "external": {
          "embedUrl": "string",
          "provider": "youtube",
          "id": "string"
        }
      }
    ],
    "art": {
      "icon": "string",
      "thumbnail": "string",
      "trailer": {
        "url": "string",
        "posterUrl": "string",
        "external": {
          "embedUrl": "string",
          "provider": "youtube",
          "id": "string"
        }
      }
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
curl -X GET "https://crossly.net/api/v1/worlds/games/{game}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/games/{game}', {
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
    "https://crossly.net/api/v1/worlds/games/{game}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/games/{game}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/games/{game}');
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

uri = URI('https://crossly.net/api/v1/worlds/games/{game}')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/games/{game}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldgamebygame](https://crossly.net/docs/ref-getworldgamebygame). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
