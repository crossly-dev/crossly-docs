<!-- Synced from https://crossly.net/docs/ref-createbrandingdropcontrol.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Live controls: pause, resume, extend (body endsAt), release-wave, end, draw (raffle).

> Read this page on crossly.net: **[crossly.net/docs/ref-createbrandingdropcontrol](https://crossly.net/docs/ref-createbrandingdropcontrol)**, the always-current version.

## Live controls: pause, resume, extend (body endsAt), release-wave, end, draw (raffle).

**`POST https://crossly.net/api/v1/branding/drops/{id}/controls/{control}`** — Live controls: pause, resume, extend (body endsAt), release-wave, end, draw (raffle).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |
| `control` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `endsAt` | string | no |  |

```json
{
  "endsAt": "string"
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/branding/drops/{id}`.

```json
{
  "data": {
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
curl -X POST "https://crossly.net/api/v1/branding/drops/{id}/controls/{control}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"endsAt":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/branding/drops/{id}/controls/{control}', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"endsAt":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/branding/drops/{id}/controls/{control}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"endsAt": "string"},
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
	"strings"
)

func main() {
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/branding/drops/{id}/controls/{control}", strings.NewReader(`{"endsAt":"string"}`))
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
	req.Header.Set("Content-Type", "application/json")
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/branding/drops/{id}/controls/{control}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"endsAt":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/branding/drops/{id}/controls/{control}')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"endsAt":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/branding/drops/{id}/controls/{control}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"endsAt\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createbrandingdropcontrol](https://crossly.net/docs/ref-createbrandingdropcontrol). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
