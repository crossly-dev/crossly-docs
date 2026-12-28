<!-- Synced from https://crossly.net/docs/ref-getcreatorcreation.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One creation: its status timeline and review history, the files it uses, where it sells, its sales, its buyer reviews and its mint status.

> Read this page on crossly.net: **[crossly.net/docs/ref-getcreatorcreation](https://crossly.net/docs/ref-getcreatorcreation)**, the always-current version.

## One creation: its status timeline and review history, the files it uses, where it sells, its sales, its buyer reviews and its mint status.

**`GET https://crossly.net/api/v1/creator/creations/{format}/{id}`** — One creation: its status timeline and review history, the files it uses, where it sells, its sales, its buyer reviews and its mint status.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `format` | path | string | yes |  |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.creation` | object | yes |  |
| `data.creation.ref` | string | yes |  |
| `data.creation.format` | string | yes | One of: `wearable` \| `model` \| `decor` \| `interactive` \| `card` \| `classic_game` \| `card_game`. |
| `data.creation.kind` | string | yes | One of: `item` \| `decor` \| `interactive` \| `card` \| `game`. |
| `data.creation.id` | string | yes |  |
| `data.creation.name` | string | yes |  |
| `data.creation.status` | string | yes | One of: `draft` \| `live` \| `paused` \| `rejected` \| `in_review` \| `changes_requested` \| `retired`. |
| `data.creation.collection` | object | no | A card → its set; any creation → a launch that uses it. |
| `data.creation.rail` | string | no | One of: `cash` \| `cosm`. |
| `data.creation.priceCents` | number | no |  |
| `data.creation.priceBaseUnits` | string | no |  |
| `data.creation.previewImageUrl` | string | no |  |
| `data.creation.reviewNote` | string | no |  |
| `data.creation.createdAt` | string | yes |  |
| `data.creation.updatedAt` | string | yes |  |
| `data.creation.earnings` | ListCreatorCreationsItemEarnings[] | yes |  |
| `data.creation.rating` | object | no | Buyer reviews (creation_reviews; games: world_game_ratings). null = none yet. |
| `data.creation.mint` | object | yes |  |
| `data.creation.canPause` | boolean | yes | The source has an active flag (wearable / decor cosmetics), so it can be paused and resumed. |
| `data.creation.listingId` | string | no | The buyer-side catalogue id when it differs from `id` (a template wearable's on-sale colourway). |
| `data.timeline` | GetCreatorCollectionResponseDataSteps[] | yes |  |
| `data.timeline.key` | string | yes |  |
| `data.timeline.label` | string | yes |  |
| `data.timeline.state` | string | yes | One of: `skipped` \| `upcoming` \| `current` \| `failed` \| `done`. |
| `data.timeline.at` | string | no |  |
| `data.timeline.detail` | string | no |  |
| `data.timeline.progress` | number | no | 0..1, the current step only. |
| `data.history` | ListCreatorReviewsItem[] | yes |  |
| `data.history.kind` | string | yes | One of: `item` \| `model` \| `interactive` \| `classic_game` \| `card_game` \| `toolbox` \| `notification` \| `game_media`. |
| `data.history.reviewId` | string | yes | The id the matching admin decision route takes (cosmetic id, MML version id, card game version id). |
| `data.history.subjectId` | string | yes |  |
| `data.history.subjectName` | string | yes |  |
| `data.history.version` | string | no |  |
| `data.history.state` | string | yes | One of: `approved` \| `rejected` \| `in_review` \| `withdrawn` \| `superseded`. |
| `data.history.note` | string | no |  |
| `data.history.submittedAt` | string | yes |  |
| `data.history.decidedAt` | string | no |  |
| `data.files` | GetCreatorCreationResponseDataFiles[] | yes |  |
| `data.files.sha256` | string | no |  |
| `data.files.kind` | string | yes | One of: `image` \| `glb` \| `png` \| `wav` \| `mml`. |
| `data.files.bytes` | number | no |  |
| `data.files.path` | string | yes |  |
| `data.files.reviewed` | boolean | yes |  |
| `data.files.copyPath` | string | no | "Copy path" for MML references (./assets/<file>). |
| `data.files.createdAt` | string | no |  |
| `data.soldIn` | object | yes |  |
| `data.soldIn.stores` | GetCreatorCreationResponseDataSoldInStores[] | yes |  |
| `data.soldIn.worlds` | GetCreatorCreationResponseDataSoldInStores[] | yes |  |
| `data.soldIn.packs` | GetCreatorCreationResponseDataSoldInStores[] | yes |  |
| `data.soldIn.drops` | GetCreatorCreationResponseDataSoldInStores[] | yes |  |
| `data.soldIn.loyaltyPerks` | GetCreatorCreationResponseDataSoldInStores[] | yes |  |
| `data.sales` | object | yes |  |
| `data.sales.count` | number | yes |  |
| `data.sales.earnings` | ListCreatorCreationsItemEarnings[] | yes |  |
| `data.sales.note` | string | no | Cards sold only in boosters earn at set level (risk §8.4): said here, never a fake zero. |
| `data.reviews` | object | yes |  |
| `data.reviews.summary` | object | yes |  |
| `data.reviews.recent` | ListCreatorCreationReviewsItem[] | yes |  |
| `data.mint` | object | yes |  |
| `data.mint.eligible` | boolean | yes |  |
| `data.mint.stage` | string | yes | One of: `live` \| `eligible` \| `designed` \| `drafted` \| `deploying` \| `ended`. |
| `data.mint.steps` | GetCreatorCollectionResponseDataSteps[] | yes |  |
| `data.mint.collectionId` | string | no |  |

```json
{
  "data": {
    "creation": {
      "ref": "string",
      "format": "wearable",
      "kind": "item",
      "id": "string",
      "name": "string",
      "status": "draft",
      "collection": {
        "name": "string"
      },
      "rail": "cash",
      "priceCents": 0,
      "priceBaseUnits": "string",
      "previewImageUrl": "string",
      "reviewNote": "string",
      "createdAt": "string",
      "updatedAt": "string",
      "earnings": [
        {
          "unit": "string",
          "amount": "string",
          "count": 0
        }
      ],
      "rating": {
        "average": 0,
        "count": 0
      },
      "mint": {
        "eligible": true,
        "stage": "live"
      },
      "canPause": true,
      "listingId": "string"
    },
    "timeline": [
      {
        "key": "string",
        "label": "string",
        "state": "skipped",
        "at": "string",
        "detail": "string",
        "progress": 0
      }
    ],
    "history": [
      {
        "kind": "item",
        "reviewId": "string",
        "subjectId": "string",
        "subjectName": "string",
        "version": "string",
        "state": "approved",
        "note": "string",
        "submittedAt": "string",
        "decidedAt": "string"
      }
    ],
    "files": [
      {
        "sha256": "string",
        "kind": "image",
        "bytes": 0,
        "path": "string",
        "reviewed": true,
        "copyPath": "string",
        "createdAt": "string"
      }
    ],
    "soldIn": {
      "stores": [
        {
          "id": "string",
          "name": "string",
          "href": "string"
        }
      ],
      "worlds": [
        {
          "id": "string",
          "name": "string",
          "href": "string"
        }
      ],
      "packs": [
        {
          "id": "string",
          "name": "string",
          "href": "string"
        }
      ],
      "drops": [
        {
          "id": "string",
          "name": "string",
          "href": "string"
        }
      ],
      "loyaltyPerks": [
        {
          "id": "string",
          "name": "string",
          "href": "string"
        }
      ]
    },
    "sales": {
      "count": 0,
      "earnings": [
        {
          "unit": "string",
          "amount": "string",
          "count": 0
        }
      ],
      "note": "string"
    },
    "reviews": {
      "summary": {
        "average": 0,
        "count": 0,
        "breakdown": [
          0
        ]
      },
      "recent": [
        {
          "id": "string",
          "rating": 0,
          "body": "string",
          "buyerName": "string",
          "creatorReply": "string",
          "creatorRepliedAt": "string",
          "hidden": true,
          "reported": true,
          "createdAt": "string"
        }
      ]
    },
    "mint": {
      "eligible": true,
      "stage": "live",
      "steps": [
        {
          "key": "string",
          "label": "string",
          "state": "skipped",
          "at": "string",
          "detail": "string",
          "progress": 0
        }
      ],
      "collectionId": "string"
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
curl -X GET "https://crossly.net/api/v1/creator/creations/{format}/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/creations/{format}/{id}', {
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
    "https://crossly.net/api/v1/creator/creations/{format}/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/creator/creations/{format}/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/creations/{format}/{id}');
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

uri = URI('https://crossly.net/api/v1/creator/creations/{format}/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/creator/creations/{format}/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getcreatorcreation](https://crossly.net/docs/ref-getcreatorcreation). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
