<!-- Synced from https://crossly.net/docs/ref-getweb3launchstat.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A launch’s phase timeline, mint progress, proceeds (gross, Crossly’s cut, yours; airdrops excluded), allowlist and art counts, and recent mints.

> Read this page on crossly.net: **[crossly.net/docs/ref-getweb3launchstat](https://crossly.net/docs/ref-getweb3launchstat)**, the always-current version.

## A launch’s phase timeline, mint progress, proceeds (gross, Crossly’s cut, yours; airdrops excluded), allowlist and art counts, and recent mints.

**`GET https://crossly.net/api/v1/web3/launches/{id}/stats`** — A launch’s phase timeline, mint progress, proceeds (gross, Crossly’s cut, yours; airdrops excluded), allowlist and art counts, and recent mints.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.launch` | object | yes |  |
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
| `data.timeline` | GetCreatorCollectionResponseDataLaunchStatsTimeline[] | yes |  |
| `data.timeline.key` | string | yes | One of: `draft` \| `public` \| `closed` \| `holder` \| `deployed`. |
| `data.timeline.label` | string | yes |  |
| `data.timeline.at` | string | no |  |
| `data.timeline.state` | string | yes | One of: `skipped` \| `upcoming` \| `current` \| `done`. |
| `data.proceeds` | object | yes |  |
| `data.proceeds.paidMints` | number | yes | Mints that were paid for (airdrops are free). |
| `data.proceeds.grossWei` | string | yes |  |
| `data.proceeds.platformWei` | string | yes | Crossly's cut, taken by the contract inside each mint. |
| `data.proceeds.creatorWei` | string | yes | What reached (or waits in the contract for) the creator. |
| `data.progressPct` | number | yes |  |
| `data.allowlistCount` | number | yes |  |
| `data.artCount` | number | yes |  |
| `data.airdropped` | number | yes |  |
| `data.recentMints` | GetCreatorCollectionResponseDataLaunchStatsRecentMints[] | yes |  |
| `data.recentMints.at` | string | yes |  |
| `data.recentMints.to` | string | yes |  |
| `data.recentMints.quantity` | number | yes |  |
| `data.recentMints.airdrop` | boolean | yes |  |
| `data.recentMints.tx` | string | no |  |

```json
{
  "data": {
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
curl -X GET "https://crossly.net/api/v1/web3/launches/{id}/stats" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/launches/{id}/stats', {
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
    "https://crossly.net/api/v1/web3/launches/{id}/stats",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/web3/launches/{id}/stats", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/launches/{id}/stats');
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

uri = URI('https://crossly.net/api/v1/web3/launches/{id}/stats')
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
    .uri(URI.create("https://crossly.net/api/v1/web3/launches/{id}/stats"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getweb3launchstat](https://crossly.net/docs/ref-getweb3launchstat). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
