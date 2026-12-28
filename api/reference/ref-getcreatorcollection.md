<!-- Synced from https://crossly.net/docs/ref-getcreatorcollection.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One collection (a card set, a launch or a claimed contract): its six-stage road to the chain, the launch (phase timeline, proceeds, recent mints), sales by marketplace, royalty estimate, holders, its cards or creations with their earnings, holder perks set at mint, and which actions apply.

> Read this page on crossly.net: **[crossly.net/docs/ref-getcreatorcollection](https://crossly.net/docs/ref-getcreatorcollection)**, the always-current version.

## One collection (a card set, a launch or a claimed contract): its six-stage road to the chain, the launch (phase timeline, proceeds, recent mints), sales by marketplace, royalty estimate, holders, its cards or creations with their earnings, holder perks set at mint, and which actions apply.

**`GET https://crossly.net/api/v1/creator/collections/{collectionId}`** — One collection (a card set, a launch or a claimed contract): its six-stage road to the chain, the launch (phase timeline, proceeds, recent mints), sales by marketplace, royalty estimate, holders, its cards or creations with their earnings, holder perks set at mint, and which actions apply.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `collectionId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.kind` | string | yes | One of: `card_set` \| `launch` \| `claim`. |
| `data.name` | string | yes |  |
| `data.imageUrl` | string | no |  |
| `data.chain` | string | no |  |
| `data.contract` | string | no |  |
| `data.launchId` | string | no |  |
| `data.cardSetId` | string | no |  |
| `data.stage` | string | yes | One of: `live` \| `eligible` \| `designed` \| `drafted` \| `deploying` \| `ended`. |
| `data.steps` | GetCreatorCollectionResponseDataSteps[] | yes |  |
| `data.steps.key` | string | yes |  |
| `data.steps.label` | string | yes |  |
| `data.steps.state` | string | yes | One of: `skipped` \| `upcoming` \| `current` \| `failed` \| `done`. |
| `data.steps.at` | string | no |  |
| `data.steps.detail` | string | no |  |
| `data.steps.progress` | number | no | 0..1, the current step only. |
| `data.launch` | object | no |  |
| `data.launch.id` | string | yes |  |
| `data.launch.chain` | string | yes | One of: `ethereum` \| `base` \| `polygon` \| `arbitrum` \| `optimism` \| `solana`. |
| `data.launch.contract` | string | no |  |
| `data.launch.status` | string | yes | One of: `draft` \| `live` \| `failed` \| `deploying`. |
| `data.launch.name` | string | yes |  |
| `data.launch.symbol` | string | yes |  |
| `data.launch.description` | string | no |  |
| `data.launch.imageUrl` | string | no |  |
| `data.launch.maxSupply` | number | yes |  |
| `data.launch.minted` | number | yes |  |
| `data.launch.priceWei` | string | yes |  |
| `data.launch.holderStart` | string | no |  |
| `data.launch.publicStart` | string | yes |  |
| `data.launch.endTime` | string | no |  |
| `data.launch.holderGate` | object | no |  |
| `data.launch.maxPerWallet` | number | yes |  |
| `data.launch.royaltyBps` | number | yes |  |
| `data.launch.platformBps` | number | yes |  |
| `data.launch.phase` | string | yes | One of: `upcoming` \| `public` \| `ended` \| `holder` \| `sold_out`. |
| `data.launch.creator` | object | yes |  |
| `data.launch.card` | boolean | yes | Card checkout (Crossmint) is set up and the collection is verified there. |
| `data.launch.allowlist` | boolean | yes | The creator set an early-phase allowlist (check a wallet with /launch/:id/allowlist/:address). |
| `data.launch.revealed` | boolean | yes | Per-token art has been revealed. |
| `data.launch.cardSetId` | string | no | Creator Studio (migration 1163): the card set this collection takes on chain, and the creations it mints. |
| `data.launch.creationRefs` | string[] | no |  |
| `data.launch.holderPerks` | object[] | no | Migration 1178 (R-studio-15): what holding a token gets you, decided at mint (shared/creator/holder-perks). |
| `data.launchStats` | object | no |  |
| `data.launchStats.timeline` | GetCreatorCollectionResponseDataLaunchStatsTimeline[] | yes |  |
| `data.launchStats.proceeds` | object | yes |  |
| `data.launchStats.progressPct` | number | yes |  |
| `data.launchStats.allowlistCount` | number | yes |  |
| `data.launchStats.artCount` | number | yes |  |
| `data.launchStats.airdropped` | number | yes |  |
| `data.launchStats.recentMints` | GetCreatorCollectionResponseDataLaunchStatsRecentMints[] | yes |  |
| `data.dashboard` | object | no |  |
| `data.dashboard.chain` | string | yes |  |
| `data.dashboard.contract` | string | yes |  |
| `data.dashboard.name` | string | no |  |
| `data.dashboard.currency` | string | yes |  |
| `data.dashboard.royaltyBps` | number | no |  |
| `data.dashboard.royaltyEstimateWei` | string | yes |  |
| `data.dashboard.sales` | object | yes |  |
| `data.dashboard.daily` | GetCreatorCollectionResponseDataDashboardDaily[] | yes |  |
| `data.dashboard.recent` | GetCreatorCollectionResponseDataDashboardRecent[] | yes |  |
| `data.dashboard.holders` | object | no |  |
| `data.dashboard.mint` | object | no |  |
| `data.cardSet` | object | no |  |
| `data.cardSet.id` | string | yes |  |
| `data.cardSet.name` | string | yes |  |
| `data.cardSet.setCode` | string | yes |  |
| `data.cardSet.gameId` | string | yes |  |
| `data.cardSet.progress` | object | no |  |
| `data.creations` | GetCreatorCollectionResponseDataCreations[] | yes | The creations in it: a card set's cards, or the creations a launch mints. |
| `data.creations.ref` | string | yes |  |
| `data.creations.format` | string | yes | One of: `wearable` \| `model` \| `decor` \| `interactive` \| `card` \| `classic_game` \| `card_game`. |
| `data.creations.kind` | string | yes | One of: `item` \| `decor` \| `interactive` \| `card` \| `game`. |
| `data.creations.id` | string | yes |  |
| `data.creations.name` | string | yes |  |
| `data.creations.status` | string | yes | One of: `draft` \| `live` \| `paused` \| `rejected` \| `in_review` \| `changes_requested` \| `retired`. |
| `data.creations.collection` | object | no | A card → its set; any creation → a launch that uses it. |
| `data.creations.rail` | string | no | One of: `cash` \| `cosm`. |
| `data.creations.priceCents` | number | no |  |
| `data.creations.priceBaseUnits` | string | no |  |
| `data.creations.previewImageUrl` | string | no |  |
| `data.creations.reviewNote` | string | no |  |
| `data.creations.createdAt` | string | yes |  |
| `data.creations.updatedAt` | string | yes |  |
| `data.creations.earnings` | object[] | yes |  |
| `data.creations.rating` | object | no | Buyer reviews (creation_reviews; games: world_game_ratings). null = none yet. |
| `data.creations.mint` | object | yes |  |
| `data.creations.canPause` | boolean | yes | The source has an active flag (wearable / decor cosmetics), so it can be paused and resumed. |
| `data.creations.listingId` | string | no | The buyer-side catalogue id when it differs from `id` (a template wearable's on-sale colourway). |
| `data.earnings` | ListCreatorCreationsItemEarnings[] | yes | Earnings of those creations, summed per unit (COSM/cash sales; on-chain mint revenue is `dashboard.mint`). |
| `data.earnings.unit` | string | yes |  |
| `data.earnings.amount` | string | yes |  |
| `data.earnings.count` | number | yes |  |
| `data.holderPerks` | GetCreatorCollectionResponseDataHolderPerks[] | yes |  |
| `data.holderPerks.id` | string | yes |  |
| `data.holderPerks.type` | string | yes | e.g. percent_off, early_access, world_item, loyalty_tier |
| `data.holderPerks.label` | string | yes |  |
| `data.holderPerks.detail` | string | no |  |
| `data.actions` | object | yes | Which header actions apply. |
| `data.actions.deploy` | boolean | yes |  |
| `data.actions.withdraw` | boolean | yes |  |
| `data.actions.deleteDraft` | boolean | yes |  |
| `data.actions.removeClaim` | boolean | yes |  |
| `data.actions.editDraft` | boolean | yes |  |
| `data.actions.tools` | boolean | yes |  |
| `data.actions.startLaunch` | boolean | yes |  |
| `data.actions.publicPage` | boolean | yes |  |
| `data.problems` | GetCreatorCollectionResponseDataProblems[] | yes | Parts that could not be read, with why (the page shows each as a status line). |
| `data.problems.part` | string | yes | One of: `dashboard` \| `launchStats` \| `progress` \| `perks`. |
| `data.problems.message` | string | yes |  |

```json
{
  "data": {
    "kind": "card_set",
    "name": "string",
    "imageUrl": "string",
    "chain": "string",
    "contract": "string",
    "launchId": "string",
    "cardSetId": "string",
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
    "launch": {
      "id": "string",
      "chain": "ethereum",
      "contract": "string",
      "status": "draft",
      "name": "string",
      "symbol": "string",
      "description": "string",
      "imageUrl": "string",
      "maxSupply": 0,
      "minted": 0,
      "priceWei": "string",
      "holderStart": "string",
      "publicStart": "string",
      "endTime": "string",
      "holderGate": {
        "contract": "string",
        "name": "string"
      },
      "maxPerWallet": 0,
      "royaltyBps": 0,
      "platformBps": 0,
      "phase": "upcoming",
      "creator": {
        "name": "string"
      },
      "card": true,
      "allowlist": true,
      "revealed": true,
      "cardSetId": "string",
      "creationRefs": [
        "string"
      ],
      "holderPerks": [
        {}
      ]
    },
    "launchStats": {
      "timeline": [
        {
          "key": "draft",
          "label": "string",
          "at": "string",
          "state": "skipped"
        }
      ],
      "proceeds": {
        "paidMints": 0,
        "grossWei": "string",
        "platformWei": "string",
        "creatorWei": "string"
      },
      "progressPct": 0,
      "allowlistCount": 0,
      "artCount": 0,
      "airdropped": 0,
      "recentMints": [
        {
          "at": "string",
          "to": "string",
          "quantity": 0,
          "airdrop": true,
          "tx": "string"
        }
      ]
    },
    "dashboard": {
      "chain": "string",
      "contract": "string",
      "name": "string",
      "currency": "string",
      "royaltyBps": 0,
      "royaltyEstimateWei": "string",
      "sales": {
        "count": 0,
        "volumeWei": "string",
        "byMarketplace": [
          {}
        ]
      },
      "daily": [
        {
          "day": "string",
          "sales": 0,
          "volumeWei": "string"
        }
      ],
      "recent": [
        {
          "tokenId": "string",
          "priceWei": "string",
          "marketplace": "string",
          "at": "string",
          "txHash": "string"
        }
      ],
      "holders": {
        "owners": 0,
        "top": [
          {}
        ]
      },
      "mint": {
        "minted": 0,
        "maxSupply": 0,
        "revenueWei": "string",
        "withdrawableWei": "string",
        "platformBps": 0
      }
    },
    "cardSet": {
      "id": "string",
      "name": "string",
      "setCode": "string",
      "gameId": "string",
      "progress": {
        "gameId": "string",
        "live": true,
        "steps": [
          {}
        ],
        "stage": "cosm",
        "popularity": {
          "holders": 0,
          "packsOpened": 0,
          "resales": 0
        },
        "fundingCents": 0,
        "printRun": {
          "edition": 0,
          "landedCents": 0,
          "unitLandedCents": 0,
          "minMoq": 0
        },
        "production": {
          "candidateId": "string",
          "status": "string"
        }
      }
    },
    "creations": [
      {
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
          {}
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
      }
    ],
    "earnings": [
      {
        "unit": "string",
        "amount": "string",
        "count": 0
      }
    ],
    "holderPerks": [
      {
        "id": "string",
        "type": "string",
        "label": "string",
        "detail": "string"
      }
    ],
    "actions": {
      "deploy": true,
      "withdraw": true,
      "deleteDraft": true,
      "removeClaim": true,
      "editDraft": true,
      "tools": true,
      "startLaunch": true,
      "publicPage": true
    },
    "problems": [
      {
        "part": "dashboard",
        "message": "string"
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
curl -X GET "https://crossly.net/api/v1/creator/collections/{collectionId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/collections/{collectionId}', {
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
    "https://crossly.net/api/v1/creator/collections/{collectionId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/creator/collections/{collectionId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/collections/{collectionId}');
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

uri = URI('https://crossly.net/api/v1/creator/collections/{collectionId}')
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
    .uri(URI.create("https://crossly.net/api/v1/creator/collections/{collectionId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getcreatorcollection](https://crossly.net/docs/ref-getcreatorcollection). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
