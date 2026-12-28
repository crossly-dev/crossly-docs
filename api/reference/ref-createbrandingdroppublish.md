<!-- Synced from https://crossly.net/docs/ref-createbrandingdroppublish.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Publish: scheduled, or pending_review for a brand partner without self-publish. Brand partners need a verified business on Stripe (403 business_verification_required).

> Read this page on crossly.net: **[crossly.net/docs/ref-createbrandingdroppublish](https://crossly.net/docs/ref-createbrandingdroppublish)**, the always-current version.

## Publish: scheduled, or pending_review for a brand partner without self-publish. Brand partners need a verified business on Stripe (403 business_verification_required).

**`POST https://crossly.net/api/v1/branding/drops/{id}/publish`** — Publish: scheduled, or pending_review for a brand partner without self-publish. Brand partners need a verified business on Stripe (403 business_verification_required).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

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
        "bundle": {},
        "mysteryBox": {},
        "nftTwin": {}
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
        "raffle": {},
        "auction": {},
        "dutch": {},
        "waves": [
          {}
        ],
        "preorder": {},
        "units": 0
      },
      "access": {
        "modes": [
          "public"
        ],
        "earlyAccess": true,
        "loyaltyTierMin": "string",
        "tokenGate": {},
        "inviteCode": "string",
        "regionsAllowed": [
          "string"
        ],
        "regionsBlocked": [
          "string"
        ]
      },
      "limits": {
        "botProtection": {},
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
        "notify": {},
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
        "preorderWindow": {}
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
        "avatarGate": {},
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
curl -X POST "https://crossly.net/api/v1/branding/drops/{id}/publish" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/branding/drops/{id}/publish', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/branding/drops/{id}/publish",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/branding/drops/{id}/publish", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/branding/drops/{id}/publish');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/branding/drops/{id}/publish')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/branding/drops/{id}/publish"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createbrandingdroppublish](https://crossly.net/docs/ref-createbrandingdroppublish). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
