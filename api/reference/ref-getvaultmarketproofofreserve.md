<!-- Synced from https://crossly.net/docs/ref-getvaultmarketproofofreserve.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Proof of reserves: the latest daily Merkle root over every unit in custody (leaf count, stored / listed / grading / withdrawing, pledged, on loan, open loans, receipts, insured value), its Solana memo anchor when VAULT_POR_ANCHOR_KEY is set, the last `days` roots, and the exact hashing method.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketproofofreserve](https://crossly.net/docs/ref-getvaultmarketproofofreserve)**, the always-current version.

## Proof of reserves: the latest daily Merkle root over every unit in custody (leaf count, stored / listed / grading / withdrawing, pledged, on loan, open loans, receipts, insured value), its Solana memo anchor when VAULT_POR_ANCHOR_KEY is set, the last `days` roots, and the exact hashing method.

**`GET https://crossly.net/api/v1/vault-markets/proof-of-reserves`** — Proof of reserves: the latest daily Merkle root over every unit in custody (leaf count, stored / listed / grading / withdrawing, pledged, on loan, open loans, receipts, insured value), its Solana memo anchor when VAULT_POR_ANCHOR_KEY is set, the last `days` roots, and the exact hashing method.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `latest` | object | no |  |
| `latest.day` | string | yes |  |
| `latest.root` | string | yes |  |
| `latest.leafCount` | number | yes |  |
| `latest.methodVersion` | number | yes |  |
| `latest.builtAt` | string | yes |  |
| `latest.units` | object | yes |  |
| `latest.units.stored` | number | yes |  |
| `latest.units.listed` | number | yes |  |
| `latest.units.grading` | number | yes |  |
| `latest.units.withdrawing` | number | yes |  |
| `latest.units.pledged` | number | yes |  |
| `latest.units.onLoan` | number | yes |  |
| `latest.units.withReceipt` | number | yes |  |
| `latest.loansOpen` | number | yes |  |
| `latest.totalInsuredCents` | number | yes |  |
| `latest.memo` | string | yes |  |
| `latest.anchor` | object | yes |  |
| `latest.anchor.anchored` | boolean | yes |  |
| `latest.anchor.signature` | string | no |  |
| `latest.anchor.signer` | string | no |  |
| `latest.anchor.cluster` | string | no |  |
| `latest.anchor.at` | string | no |  |
| `latest.anchor.explorerUrl` | string | no |  |
| `latest.anchor.reason` | string | no | One of: `off` \| `pending` \| `retrying`. |
| `history` | GetVaultMarketProofOfReserveResponseHistory[] | yes |  |
| `history.day` | string | yes |  |
| `history.root` | string | yes |  |
| `history.leafCount` | number | yes |  |
| `history.methodVersion` | number | yes |  |
| `history.builtAt` | string | yes |  |
| `history.units` | object | yes |  |
| `history.units.stored` | number | yes |  |
| `history.units.listed` | number | yes |  |
| `history.units.grading` | number | yes |  |
| `history.units.withdrawing` | number | yes |  |
| `history.units.pledged` | number | yes |  |
| `history.units.onLoan` | number | yes |  |
| `history.units.withReceipt` | number | yes |  |
| `history.loansOpen` | number | yes |  |
| `history.totalInsuredCents` | number | yes |  |
| `history.memo` | string | yes |  |
| `anchoring` | object | yes |  |
| `anchoring.on` | boolean | yes |  |
| `anchoring.signer` | string | no |  |
| `anchoring.memoFormat` | string | yes |  |
| `method` | object | yes |  |
| `method.version` | number | yes |  |
| `method.leaf` | string | yes |  |
| `method.node` | string | yes |  |
| `method.ownerCommitment` | string | yes |  |
| `method.hash` | string | yes |  |

```json
{
  "latest": {
    "day": "string",
    "root": "string",
    "leafCount": 0,
    "methodVersion": 0,
    "builtAt": "string",
    "units": {
      "stored": 0,
      "listed": 0,
      "grading": 0,
      "withdrawing": 0,
      "pledged": 0,
      "onLoan": 0,
      "withReceipt": 0
    },
    "loansOpen": 0,
    "totalInsuredCents": 0,
    "memo": "string",
    "anchor": {
      "anchored": true,
      "signature": "string",
      "signer": "string",
      "cluster": "string",
      "at": "string",
      "explorerUrl": "string",
      "reason": "off"
    }
  },
  "history": [
    {
      "day": "string",
      "root": "string",
      "leafCount": 0,
      "methodVersion": 0,
      "builtAt": "string",
      "units": {
        "stored": 0,
        "listed": 0,
        "grading": 0,
        "withdrawing": 0,
        "pledged": 0,
        "onLoan": 0,
        "withReceipt": 0
      },
      "loansOpen": 0,
      "totalInsuredCents": 0,
      "memo": "string"
    }
  ],
  "anchoring": {
    "on": true,
    "signer": "string",
    "memoFormat": "string"
  },
  "method": {
    "version": 0,
    "leaf": "string",
    "node": "string",
    "ownerCommitment": "string",
    "hash": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/proof-of-reserves" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/proof-of-reserves', {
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
    "https://crossly.net/api/v1/vault-markets/proof-of-reserves",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/proof-of-reserves", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/proof-of-reserves');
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

uri = URI('https://crossly.net/api/v1/vault-markets/proof-of-reserves')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/proof-of-reserves"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketproofofreserve](https://crossly.net/docs/ref-getvaultmarketproofofreserve). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
