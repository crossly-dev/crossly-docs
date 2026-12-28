<!-- Synced from https://crossly.net/docs/ref-getvaultmarketproofofreserveme.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your inclusion proofs for a day (latest by default): each of your units' leaf fields, salt, owner commitment, leaf hash and sibling path. Verify with your OWN user id: commitment = SHA-256(JSON["crossly-por-owner-v1", userId, salt]); then the leaf; then climb the path to the published root.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketproofofreserveme](https://crossly.net/docs/ref-getvaultmarketproofofreserveme)**, the always-current version.

## Your inclusion proofs for a day (latest by default): each of your units' leaf fields, salt, owner commitment, leaf hash and sibling path. Verify with your OWN user id: commitment = SHA-256(JSON["crossly-por-owner-v1", userId, salt]); then the leaf; then climb the path to the published root.

**`GET https://crossly.net/api/v1/vault-markets/proof-of-reserves/me`** — Your inclusion proofs for a day (latest by default): each of your units' leaf fields, salt, owner commitment, leaf hash and sibling path. Verify with your OWN user id: commitment = SHA-256(JSON["crossly-por-owner-v1", userId, salt]); then the leaf; then climb the path to the published root.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `snapshot` | object | yes |  |
| `snapshot.day` | string | yes |  |
| `snapshot.root` | string | yes |  |
| `snapshot.leafCount` | number | yes |  |
| `snapshot.methodVersion` | number | yes |  |
| `snapshot.builtAt` | string | yes |  |
| `snapshot.units` | object | yes |  |
| `snapshot.units.stored` | number | yes |  |
| `snapshot.units.listed` | number | yes |  |
| `snapshot.units.grading` | number | yes |  |
| `snapshot.units.withdrawing` | number | yes |  |
| `snapshot.units.pledged` | number | yes |  |
| `snapshot.units.onLoan` | number | yes |  |
| `snapshot.units.withReceipt` | number | yes |  |
| `snapshot.loansOpen` | number | yes |  |
| `snapshot.totalInsuredCents` | number | yes |  |
| `snapshot.memo` | string | yes |  |
| `snapshot.anchor` | object | yes |  |
| `snapshot.anchor.anchored` | boolean | yes |  |
| `snapshot.anchor.signature` | string | no |  |
| `snapshot.anchor.signer` | string | no |  |
| `snapshot.anchor.cluster` | string | no |  |
| `snapshot.anchor.at` | string | no |  |
| `snapshot.anchor.explorerUrl` | string | no |  |
| `snapshot.anchor.reason` | string | no | One of: `off` \| `pending` \| `retrying`. |
| `treeIntact` | boolean | no |  |
| `entries` | GetVaultMarketProofOfReserveMeResponseEntries[] | yes |  |
| `entries.leafIndex` | number | yes |  |
| `entries.receiptNo` | string | no |  |
| `entries.fields` | object | yes |  |
| `entries.fields.unitId` | string | yes |  |
| `entries.fields.bookKey` | string | yes |  |
| `entries.fields.certNo` | string | no |  |
| `entries.fields.status` | string | yes |  |
| `entries.fields.liened` | boolean | yes |  |
| `entries.fields.loaned` | boolean | yes |  |
| `entries.salt` | string | yes |  |
| `entries.ownerCommitment` | string | yes |  |
| `entries.leafHash` | string | yes |  |
| `entries.proof` | object[] | yes |  |

```json
{
  "snapshot": {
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
  "treeIntact": true,
  "entries": [
    {
      "leafIndex": 0,
      "receiptNo": "string",
      "fields": {
        "unitId": "string",
        "bookKey": "string",
        "certNo": "string",
        "status": "string",
        "liened": true,
        "loaned": true
      },
      "salt": "string",
      "ownerCommitment": "string",
      "leafHash": "string",
      "proof": [
        {}
      ]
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
curl -X GET "https://crossly.net/api/v1/vault-markets/proof-of-reserves/me" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/proof-of-reserves/me', {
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
    "https://crossly.net/api/v1/vault-markets/proof-of-reserves/me",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/proof-of-reserves/me", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/proof-of-reserves/me');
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

uri = URI('https://crossly.net/api/v1/vault-markets/proof-of-reserves/me')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/proof-of-reserves/me"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketproofofreserveme](https://crossly.net/docs/ref-getvaultmarketproofofreserveme). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
