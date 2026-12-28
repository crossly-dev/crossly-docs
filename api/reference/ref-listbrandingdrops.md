<!-- Synced from https://crossly.net/docs/ref-listbrandingdrops.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your drops, newest first, with config, waves, counts (entries, holding, sold, buyers) and phase. ?scope=upcoming|live|past|drafts|all.

> Read this page on crossly.net: **[crossly.net/docs/ref-listbrandingdrops](https://crossly.net/docs/ref-listbrandingdrops)**, the always-current version.

## Your drops, newest first, with config, waves, counts (entries, holding, sold, buyers) and phase. ?scope=upcoming|live|past|drafts|all.

**`GET https://crossly.net/api/v1/branding/drops`** — Your drops, newest first, with config, waves, counts (entries, holding, sold, buyers) and phase. ?scope=upcoming|live|past|drafts|all.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `scope` | query | string | no |  |
| `limit` | query | number | no |  |
| `cursor` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListBrandingDropsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.description` | string | no |  |
| `data.coverImageUrl` | string | no |  |
| `data.storefrontId` | string | no |  |
| `data.status` | string | yes |  |
| `data.phase` | string | yes | One of: `live` \| `paused` \| `over` \| `hidden` \| `announced` \| `countdown`. |
| `data.format` | string | yes |  |
| `data.placements` | string[] | yes |  |
| `data.announceAt` | string | no |  |
| `data.countdownAt` | string | no |  |
| `data.dropAt` | string | yes |  |
| `data.endsAt` | string | no |  |
| `data.pausedAt` | string | no |  |
| `data.timezone` | string | no |  |
| `data.liveStreamId` | string | no |  |
| `data.eventId` | string | no |  |
| `data.spatialDropId` | string | no |  |
| `data.featuredStatus` | string | no |  |
| `data.partnerId` | string | no |  |
| `data.reviewNote` | string | no |  |
| `data.config` | object | yes |  |
| `data.config.what` | object | yes |  |
| `data.config.where` | object | yes |  |
| `data.config.format` | object | yes |  |
| `data.config.access` | object | yes |  |
| `data.config.limits` | object | yes |  |
| `data.config.pricing` | object | yes |  |
| `data.config.schedule` | object | yes |  |
| `data.config.promotion` | object | yes |  |
| `data.config.fulfilment` | object | yes |  |
| `data.config.after` | object | yes |  |
| `data.config.release` | object | yes | Drop everywhere: the other marketplaces it releases on (shared branding/drop-release.ts). |
| `data.config.world` | object | no |  |
| `data.waves` | ListBrandingDropsItemWaves[] | yes |  |
| `data.waves.position` | number | yes |  |
| `data.waves.releaseAt` | string | yes |  |
| `data.waves.units` | number | yes |  |
| `data.waves.releasedAt` | string | no |  |
| `data.waves.sold` | number | yes |  |
| `data.counts` | object | yes |  |
| `data.counts.entries` | number | yes |  |
| `data.counts.holding` | number | yes |  |
| `data.counts.sold` | number | yes |  |
| `data.counts.buyers` | number | yes |  |
| `data.unitsAvailable` | number | no | Units on offer now (released waves, else the format's units), null = the listings' stock. |
| `data.currentPriceCents` | number | no | The dutch price right now, else the configured price. |
| `data.href` | string | yes |  |
| `data.linkedGroupBuy` | object | no | E5: only set by getSellerDrop (null when the drop has no restock run). |
| `data.linkedGroupBuy.id` | string | yes |  |
| `data.linkedGroupBuy.status` | string | yes |  |
| `data.linkedGroupBuy.goal` | number | yes |  |
| `data.linkedGroupBuy.committed` | number | yes |  |
| `data.linkedGroupBuy.buyers` | number | yes |  |
| `data.linkedGroupBuy.percent` | number | yes | committed / goal, 0..100. |
| `data.linkedGroupBuy.closesAt` | string | yes |  |
| `data.linkedGroupBuy.priorityUntil` | string | no | Until then only the drop's entrants may join. |
| `data.linkedGroupBuy.finalPriceCents` | number | no |  |
| `data.linkedGroupBuy.sharePath` | string | yes | The buyer link the seller shares. |
| `data.restockListings` | ListBrandingDropsItemRestockListings[] | no | E5: the drop's Crossly listings with their stock now; only set by getSellerDrop. |
| `data.restockListings.platformListingId` | string | yes |  |
| `data.restockListings.title` | string | yes |  |
| `data.restockListings.quantity` | number | yes |  |
| `data.restockListings.active` | boolean | yes |  |
| `data.releasePlatforms` | string[] | yes | Drop everywhere: the other marketplaces the drop releases on (config.release.platforms). |
| `data.releases` | ListBrandingDropsItemReleases[] | no | Drop everywhere: each marketplace's release state from the publish results; only set by getSellerDrop. |
| `data.releases.platform` | string | yes |  |
| `data.releases.state` | string | yes | One of: `published` \| `failed` \| `scheduled` \| `delisted` \| `publishing` \| `not_released`. |
| `data.releases.releaseAt` | string | yes | When the marketplace publishes (or published). |
| `data.releases.listings` | number | yes |  |
| `data.releases.published` | number | yes |  |
| `data.releases.publishing` | number | yes |  |
| `data.releases.failed` | number | yes |  |
| `data.releases.delisted` | number | yes |  |
| `data.releases.error` | string | no | The first publish error the marketplace returned, when one failed. |
| `data.releases.retryable` | boolean | yes | The seller may retry the failed publishes now. |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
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
      "name": "string",
      "description": "string",
      "coverImageUrl": "string",
      "storefrontId": "string",
      "status": "string",
      "phase": "live",
      "format": "string",
      "placements": [
        "string"
      ],
      "announceAt": "string",
      "countdownAt": "string",
      "dropAt": "string",
      "endsAt": "string",
      "pausedAt": "string",
      "timezone": "string",
      "liveStreamId": "string",
      "eventId": "string",
      "spatialDropId": "string",
      "featuredStatus": "string",
      "partnerId": "string",
      "reviewNote": "string",
      "config": {
        "what": {
          "kinds": [
            "listings"
          ],
          "listingIds": [
            "string"
          ],
          "variantIds": [
            "string"
          ],
          "bundle": {
            "listingIds": [
              "string"
            ],
            "priceCents": 0
          },
          "mysteryBox": {
            "poolListingIds": [
              "string"
            ],
            "revealAt": "string"
          },
          "nftTwin": {
            "launchId": "string"
          }
        },
        "where": {
          "placements": [
            "storefront"
          ],
          "liveStreamId": "string",
          "embedIds": [
            "string"
          ],
          "wholesaleOnly": true
        },
        "format": {
          "kind": "timed",
          "raffle": {
            "entryOpensAt": "string",
            "entryClosesAt": "string",
            "drawAt": "string",
            "winners": 0,
            "holdMinutes": 0
          },
          "auction": {
            "startCents": 0,
            "preBids": true,
            "endsAt": "string"
          },
          "dutch": {
            "startCents": 0,
            "floorCents": 0,
            "stepCents": 0,
            "stepMinutes": 0
          },
          "waves": [
            {}
          ],
          "preorder": {
            "shipBy": "string",
            "depositBps": 0
          },
          "units": 0
        },
        "access": {
          "modes": [
            "public"
          ],
          "earlyAccess": true,
          "loyaltyTierMin": "string",
          "tokenGate": {
            "chain": "string",
            "contract": "string",
            "minBalance": 0
          },
          "inviteCode": "string",
          "regionsAllowed": [
            "string"
          ],
          "regionsBlocked": [
            "string"
          ]
        },
        "limits": {
          "botProtection": {
            "queue": true,
            "captcha": true,
            "ratePerMinute": 0
          },
          "cartHoldMinutes": 0,
          "perBuyer": 0,
          "perHousehold": 0,
          "perPaymentMethod": 0
        },
        "pricing": {
          "discountCodesAllowed": true,
          "cbxAccepted": true,
          "priceCents": 0,
          "memberPriceCents": 0,
          "rewardsMultiplierBps": 0
        },
        "schedule": {
          "timezone": "string",
          "goLiveAt": "string",
          "leftovers": "close",
          "announceAt": "string",
          "countdownAt": "string",
          "endsAt": "string"
        },
        "promotion": {
          "featuredRequest": true,
          "countdownPage": true,
          "notify": {
            "followers": true,
            "subscribers": true,
            "email": true,
            "push": true
          },
          "adsCampaignId": "string",
          "shareImageUrl": "string",
          "pressKitAssetIds": [
            "string"
          ]
        },
        "fulfilment": {
          "vaultHeld": true,
          "localPickup": true,
          "shipBy": "string",
          "preorderWindow": {
            "from": "string",
            "to": "string"
          }
        },
        "after": {
          "exportBuyers": true
        },
        "release": {
          "platforms": [
            "string"
          ],
          "crosslyLeadMinutes": 0,
          "endRule": "delist",
          "repriceCents": 0
        },
        "world": {
          "purchaseFlow": "handoff",
          "countdownObject": true,
          "worldId": "string",
          "placeSlug": "string",
          "boothSpotIndex": 0,
          "displayModelId": "string",
          "avatarGate": {
            "minLevel": 0,
            "wearableIds": [
              "string"
            ]
          },
          "eventTieId": "string",
          "rewardItemIds": [
            "string"
          ]
        }
      },
      "waves": [
        {
          "position": 0,
          "releaseAt": "string",
          "units": 0,
          "releasedAt": "string",
          "sold": 0
        }
      ],
      "counts": {
        "entries": 0,
        "holding": 0,
        "sold": 0,
        "buyers": 0
      },
      "unitsAvailable": 0,
      "currentPriceCents": 0,
      "href": "string",
      "linkedGroupBuy": {
        "id": "string",
        "status": "string",
        "goal": 0,
        "committed": 0,
        "buyers": 0,
        "percent": 0,
        "closesAt": "string",
        "priorityUntil": "string",
        "finalPriceCents": 0,
        "sharePath": "string"
      },
      "restockListings": [
        {
          "platformListingId": "string",
          "title": "string",
          "quantity": 0,
          "active": true
        }
      ],
      "releasePlatforms": [
        "string"
      ],
      "releases": [
        {
          "platform": "string",
          "state": "published",
          "releaseAt": "string",
          "listings": 0,
          "published": 0,
          "publishing": 0,
          "failed": 0,
          "delisted": 0,
          "error": "string",
          "retryable": true
        }
      ],
      "createdAt": "string",
      "updatedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/branding/drops" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/branding/drops', {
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
    "https://crossly.net/api/v1/branding/drops",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/branding/drops", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/branding/drops');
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

uri = URI('https://crossly.net/api/v1/branding/drops')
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
    .uri(URI.create("https://crossly.net/api/v1/branding/drops"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listbrandingdrops](https://crossly.net/docs/ref-listbrandingdrops). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
