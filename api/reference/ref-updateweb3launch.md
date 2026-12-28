<!-- Synced from https://crossly.net/docs/ref-updateweb3launch.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit a launch draft (or a failed deploy) before it deploys: any creation field except chain and owner. The schedule is re-checked; 409 once live.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateweb3launch](https://crossly.net/docs/ref-updateweb3launch)**, the always-current version.

## Edit a launch draft (or a failed deploy) before it deploys: any creation field except chain and owner. The schedule is re-checked; 409 once live.

**`PATCH https://crossly.net/api/v1/web3/launches/{id}`** — Edit a launch draft (or a failed deploy) before it deploys: any creation field except chain and owner. The schedule is re-checked; 409 once live.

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
| `data.id` | string | yes |  |
| `data.chain` | string | yes | One of: `ethereum` \| `base` \| `polygon` \| `arbitrum` \| `optimism` \| `solana`. |
| `data.contract` | string | no |  |
| `data.status` | string | yes | One of: `draft` \| `live` \| `failed` \| `deploying`. |
| `data.name` | string | yes |  |
| `data.symbol` | string | yes |  |
| `data.description` | string | no |  |
| `data.imageUrl` | string | no |  |
| `data.maxSupply` | number | yes |  |
| `data.minted` | number | yes |  |
| `data.priceWei` | string | yes |  |
| `data.holderStart` | string | no |  |
| `data.publicStart` | string | yes |  |
| `data.endTime` | string | no |  |
| `data.holderGate` | object | no |  |
| `data.holderGate.contract` | string | yes |  |
| `data.holderGate.name` | string | no |  |
| `data.maxPerWallet` | number | yes |  |
| `data.royaltyBps` | number | yes |  |
| `data.platformBps` | number | yes |  |
| `data.phase` | string | yes | One of: `upcoming` \| `public` \| `ended` \| `holder` \| `sold_out`. |
| `data.creator` | object | yes |  |
| `data.creator.name` | string | no |  |
| `data.card` | boolean | yes | Card checkout (Crossmint) is set up and the collection is verified there. |
| `data.allowlist` | boolean | yes | The creator set an early-phase allowlist (check a wallet with /launch/:id/allowlist/:address). |
| `data.revealed` | boolean | yes | Per-token art has been revealed. |
| `data.cardSetId` | string | no | Creator Studio (migration 1163): the card set this collection takes on chain, and the creations it mints. |
| `data.creationRefs` | string[] | no |  |
| `data.holderPerks` | ListWeb3LaunchesItemHolderPerksItem[] | no | Migration 1178 (R-studio-15): what holding a token gets you, decided at mint (shared/creator/holder-perks). |
| `data.holderPerks.type` | string | yes |  |
| `data.holderPerks.percent` | number | no |  |
| `data.holderPerks.note` | string | no |  |
| `data.holderPerks.hours` | number | no |  |
| `data.holderPerks.creationRef` | string | no |  |
| `data.holderPerks.name` | string | no | The item's name as the creator picked it (shown to holders). |
| `data.holderPerks.tierId` | string | no |  |
| `data.holderPerks.tierName` | string | no | The tier's name when it was picked (shown to holders). |

```json
{
  "data": {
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
      {
        "type": "string",
        "percent": 0,
        "note": "string",
        "hours": 0,
        "creationRef": "string",
        "name": "string",
        "tierId": "string",
        "tierName": "string"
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
curl -X PATCH "https://crossly.net/api/v1/web3/launches/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/launches/{id}', {
  method: 'PATCH',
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
    "PATCH",
    "https://crossly.net/api/v1/web3/launches/{id}",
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/web3/launches/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/launches/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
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

uri = URI('https://crossly.net/api/v1/web3/launches/{id}')
req = Net::HTTP::Patch.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/web3/launches/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("PATCH", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateweb3launch](https://crossly.net/docs/ref-updateweb3launch). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
