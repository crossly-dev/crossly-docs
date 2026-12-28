<!-- Synced from https://crossly.net/docs/ref-listvaultreceipttokens.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your vault units with their warehouse receipt and receipt-token state (not exported, waiting for a signature, in a wallet, frozen, redeemed), whether each can be exported now and why not. meta.state is the gate (open, missing envs, program id, authority, terms version, cluster); meta.history is your last 50 exports.

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultreceipttokens](https://crossly.net/docs/ref-listvaultreceipttokens)**, the always-current version.

## Your vault units with their warehouse receipt and receipt-token state (not exported, waiting for a signature, in a wallet, frozen, redeemed), whether each can be exported now and why not. meta.state is the gate (open, missing envs, program id, authority, terms version, cluster); meta.history is your last 50 exports.

**`GET https://crossly.net/api/v1/vault/receipt-tokens`** — Your vault units with their warehouse receipt and receipt-token state (not exported, waiting for a signature, in a wallet, frozen, redeemed), whether each can be exported now and why not. meta.state is the gate (open, missing envs, program id, authority, terms version, cluster); meta.history is your last 50 exports.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultReceiptTokensItem[] | yes | The rows. |
| `data.vaultItemId` | string | yes |  |
| `data.title` | string | no |  |
| `data.imageUrl` | string | no |  |
| `data.bookKey` | string | no |  |
| `data.status` | string | yes |  |
| `data.receiptNo` | string | no |  |
| `data.receiptStatus` | string | no |  |
| `data.pledged` | boolean | yes |  |
| `data.onLoan` | boolean | yes |  |
| `data.token` | object | no |  |
| `data.token.id` | string | yes |  |
| `data.token.vaultItemId` | string | yes |  |
| `data.token.receiptNo` | string | yes |  |
| `data.token.status` | string | yes | One of: `expired` \| `live` \| `pending` \| `conflict` \| `frozen` \| `burned`. |
| `data.token.statusText` | string | yes |  |
| `data.token.frozen` | boolean | yes |  |
| `data.token.wallet` | string | yes |  |
| `data.token.holder` | string | no |  |
| `data.token.mint` | string | yes |  |
| `data.token.tokenAccount` | string | yes |  |
| `data.token.programId` | string | yes |  |
| `data.token.cluster` | string | yes |  |
| `data.token.explorerUrl` | string | yes |  |
| `data.token.mintSignature` | string | no |  |
| `data.token.burnSignature` | string | no |  |
| `data.token.burnReason` | string | no |  |
| `data.token.conflictReason` | string | no |  |
| `data.token.termsVersion` | string | yes |  |
| `data.token.mine` | boolean | yes |  |
| `data.token.createdAt` | string | yes |  |
| `data.token.liveAt` | string | no |  |
| `data.token.closedAt` | string | no |  |
| `data.exportable` | boolean | yes | Whether "Send to my wallet" can start now (the gate open and the unit free). |
| `data.blocker` | string | no | Why not, in plain words (null when exportable, or when the gate is closed: see state). |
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
      "vaultItemId": "string",
      "title": "string",
      "imageUrl": "string",
      "bookKey": "string",
      "status": "string",
      "receiptNo": "string",
      "receiptStatus": "string",
      "pledged": true,
      "onLoan": true,
      "token": {
        "id": "string",
        "vaultItemId": "string",
        "receiptNo": "string",
        "status": "expired",
        "statusText": "string",
        "frozen": true,
        "wallet": "string",
        "holder": "string",
        "mint": "string",
        "tokenAccount": "string",
        "programId": "string",
        "cluster": "string",
        "explorerUrl": "string",
        "mintSignature": "string",
        "burnSignature": "string",
        "burnReason": "string",
        "conflictReason": "string",
        "termsVersion": "string",
        "mine": true,
        "createdAt": "string",
        "liveAt": "string",
        "closedAt": "string"
      },
      "exportable": true,
      "blocker": "string"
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
curl -X GET "https://crossly.net/api/v1/vault/receipt-tokens" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault/receipt-tokens', {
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
    "https://crossly.net/api/v1/vault/receipt-tokens",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault/receipt-tokens", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault/receipt-tokens');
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

uri = URI('https://crossly.net/api/v1/vault/receipt-tokens')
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
    .uri(URI.create("https://crossly.net/api/v1/vault/receipt-tokens"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultreceipttokens](https://crossly.net/docs/ref-listvaultreceipttokens). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
