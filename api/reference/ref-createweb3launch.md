<!-- Synced from https://crossly.net/docs/ref-createweb3launch.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Draft a launchpad collection: name, symbol, supply, mint price (wei of the chain’s native currency), schedule, optional holder phase and royalty. Crossly takes 5% of each mint inside the contract.

> Read this page on crossly.net: **[crossly.net/docs/ref-createweb3launch](https://crossly.net/docs/ref-createweb3launch)**, the always-current version.

## Draft a launchpad collection: name, symbol, supply, mint price (wei of the chain’s native currency), schedule, optional holder phase and royalty. Crossly takes 5% of each mint inside the contract.

**`POST https://crossly.net/api/v1/web3/launches`** — Draft a launchpad collection: name, symbol, supply, mint price (wei of the chain’s native currency), schedule, optional holder phase and royalty. Crossly takes 5% of each mint inside the contract.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `chain` | string | yes | One of: `ethereum` \| `base` \| `polygon` \| `arbitrum` \| `optimism` \| `solana`. |
| `name` | string | yes |  |
| `symbol` | string | yes |  |
| `maxSupply` | number | yes |  |
| `priceWei` | string | yes |  |
| `publicStart` | string | yes |  |
| `ownerAddress` | string | no |  |
| `description` | string | no |  |
| `imageUrl` | string | no |  |
| `holderStart` | string | no |  |
| `endTime` | string | no |  |
| `holderGate` | string | no |  |
| `maxPerWallet` | number | no |  |
| `royaltyBps` | number | no |  |
| `cardSetId` | string | no | Creator Studio (migration 1163): the card set this collection takes on chain, or the creations it mints. |
| `creationRefs` | string[] | no |  |
| `holderPerks` | CreateWeb3LaunchRequestHolderPerksItem[] | no | Migration 1178 (R-studio-15): the mint flow's Holder perks step. Changed later on its own route. |
| `holderPerks.type` | string | yes |  |
| `holderPerks.percent` | number | no |  |
| `holderPerks.note` | string | no |  |
| `holderPerks.hours` | number | no |  |
| `holderPerks.creationRef` | string | no |  |
| `holderPerks.name` | string | no | The item's name as the creator picked it (shown to holders). |
| `holderPerks.tierId` | string | no |  |
| `holderPerks.tierName` | string | no | The tier's name when it was picked (shown to holders). |

```json
{
  "chain": "ethereum",
  "name": "string",
  "symbol": "string",
  "maxSupply": 0,
  "priceWei": "string",
  "publicStart": "string",
  "ownerAddress": "string",
  "description": "string",
  "imageUrl": "string",
  "holderStart": "string",
  "endTime": "string",
  "holderGate": "string",
  "maxPerWallet": 0,
  "royaltyBps": 0,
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
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `chain` | string | yes | One of: `ethereum` \| `base` \| `polygon` \| `arbitrum` \| `optimism` \| `solana`. |
| `contract` | string | no |  |
| `status` | string | yes | One of: `draft` \| `live` \| `failed` \| `deploying`. |
| `name` | string | yes |  |
| `symbol` | string | yes |  |
| `description` | string | no |  |
| `imageUrl` | string | no |  |
| `maxSupply` | number | yes |  |
| `minted` | number | yes |  |
| `priceWei` | string | yes |  |
| `holderStart` | string | no |  |
| `publicStart` | string | yes |  |
| `endTime` | string | no |  |
| `holderGate` | object | no |  |
| `holderGate.contract` | string | yes |  |
| `holderGate.name` | string | no |  |
| `maxPerWallet` | number | yes |  |
| `royaltyBps` | number | yes |  |
| `platformBps` | number | yes |  |
| `phase` | string | yes | One of: `upcoming` \| `public` \| `ended` \| `holder` \| `sold_out`. |
| `creator` | object | yes |  |
| `creator.name` | string | no |  |
| `card` | boolean | yes | Card checkout (Crossmint) is set up and the collection is verified there. |
| `allowlist` | boolean | yes | The creator set an early-phase allowlist (check a wallet with /launch/:id/allowlist/:address). |
| `revealed` | boolean | yes | Per-token art has been revealed. |
| `cardSetId` | string | no | Creator Studio (migration 1163): the card set this collection takes on chain, and the creations it mints. |
| `creationRefs` | string[] | no |  |
| `holderPerks` | ListWeb3LaunchesItemHolderPerksItem[] | no | Migration 1178 (R-studio-15): what holding a token gets you, decided at mint (shared/creator/holder-perks). |
| `holderPerks.type` | string | yes |  |
| `holderPerks.percent` | number | no |  |
| `holderPerks.note` | string | no |  |
| `holderPerks.hours` | number | no |  |
| `holderPerks.creationRef` | string | no |  |
| `holderPerks.name` | string | no | The item's name as the creator picked it (shown to holders). |
| `holderPerks.tierId` | string | no |  |
| `holderPerks.tierName` | string | no | The tier's name when it was picked (shown to holders). |

```json
{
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
curl -X POST "https://crossly.net/api/v1/web3/launches" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"chain":"ethereum","name":"string","symbol":"string","maxSupply":0,"priceWei":"string","publicStart":"string","ownerAddress":"string","description":"string","imageUrl":"string","holderStart":"string","endTime":"string","holderGate":"string","maxPerWallet":0,"royaltyBps":0,"cardSetId":"string","creationRefs":["string"],"holderPerks":[{"type":"string","percent":0,"note":"string","hours":0,"creationRef":"string","name":"string","tierId":"string","tierName":"string"}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/launches', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"chain":"ethereum","name":"string","symbol":"string","maxSupply":0,"priceWei":"string","publicStart":"string","ownerAddress":"string","description":"string","imageUrl":"string","holderStart":"string","endTime":"string","holderGate":"string","maxPerWallet":0,"royaltyBps":0,"cardSetId":"string","creationRefs":["string"],"holderPerks":[{"type":"string","percent":0,"note":"string","hours":0,"creationRef":"string","name":"string","tierId":"string","tierName":"string"}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/web3/launches",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"chain": "ethereum", "name": "string", "symbol": "string", "maxSupply": 0, "priceWei": "string", "publicStart": "string", "ownerAddress": "string", "description": "string", "imageUrl": "string", "holderStart": "string", "endTime": "string", "holderGate": "string", "maxPerWallet": 0, "royaltyBps": 0, "cardSetId": "string", "creationRefs": ["string"], "holderPerks": [{"type": "string", "percent": 0, "note": "string", "hours": 0, "creationRef": "string", "name": "string", "tierId": "string", "tierName": "string"}]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/web3/launches", strings.NewReader(`{"chain":"ethereum","name":"string","symbol":"string","maxSupply":0,"priceWei":"string","publicStart":"string","ownerAddress":"string","description":"string","imageUrl":"string","holderStart":"string","endTime":"string","holderGate":"string","maxPerWallet":0,"royaltyBps":0,"cardSetId":"string","creationRefs":["string"],"holderPerks":[{"type":"string","percent":0,"note":"string","hours":0,"creationRef":"string","name":"string","tierId":"string","tierName":"string"}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/launches');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"chain":"ethereum","name":"string","symbol":"string","maxSupply":0,"priceWei":"string","publicStart":"string","ownerAddress":"string","description":"string","imageUrl":"string","holderStart":"string","endTime":"string","holderGate":"string","maxPerWallet":0,"royaltyBps":0,"cardSetId":"string","creationRefs":["string"],"holderPerks":[{"type":"string","percent":0,"note":"string","hours":0,"creationRef":"string","name":"string","tierId":"string","tierName":"string"}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/web3/launches')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"chain":"ethereum","name":"string","symbol":"string","maxSupply":0,"priceWei":"string","publicStart":"string","ownerAddress":"string","description":"string","imageUrl":"string","holderStart":"string","endTime":"string","holderGate":"string","maxPerWallet":0,"royaltyBps":0,"cardSetId":"string","creationRefs":["string"],"holderPerks":[{"type":"string","percent":0,"note":"string","hours":0,"creationRef":"string","name":"string","tierId":"string","tierName":"string"}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/web3/launches"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"chain\":\"ethereum\",\"name\":\"string\",\"symbol\":\"string\",\"maxSupply\":0,\"priceWei\":\"string\",\"publicStart\":\"string\",\"ownerAddress\":\"string\",\"description\":\"string\",\"imageUrl\":\"string\",\"holderStart\":\"string\",\"endTime\":\"string\",\"holderGate\":\"string\",\"maxPerWallet\":0,\"royaltyBps\":0,\"cardSetId\":\"string\",\"creationRefs\":[\"string\"],\"holderPerks\":[{\"type\":\"string\",\"percent\":0,\"note\":\"string\",\"hours\":0,\"creationRef\":\"string\",\"name\":\"string\",\"tierId\":\"string\",\"tierName\":\"string\"}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createweb3launch](https://crossly.net/docs/ref-createweb3launch). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
