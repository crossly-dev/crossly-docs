<!-- Synced from https://crossly.net/docs/ref-getvaultreceipttoken.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One receipt token (yours, or on a unit you own now) with its chain log: built, minted, frozen, thawed, new holder seen, redeem built, burned, with explorer links.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultreceipttoken](https://crossly.net/docs/ref-getvaultreceipttoken)**, the always-current version.

## One receipt token (yours, or on a unit you own now) with its chain log: built, minted, frozen, thawed, new holder seen, redeem built, burned, with explorer links.

**`GET https://crossly.net/api/v1/vault/receipt-tokens/{id}`** — One receipt token (yours, or on a unit you own now) with its chain log: built, minted, frozen, thawed, new holder seen, redeem built, burned, with explorer links.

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
| `token` | object | yes |  |
| `token.id` | string | yes |  |
| `token.vaultItemId` | string | yes |  |
| `token.receiptNo` | string | yes |  |
| `token.status` | string | yes | One of: `expired` \| `live` \| `pending` \| `conflict` \| `frozen` \| `burned`. |
| `token.statusText` | string | yes |  |
| `token.frozen` | boolean | yes |  |
| `token.wallet` | string | yes |  |
| `token.holder` | string | no |  |
| `token.mint` | string | yes |  |
| `token.tokenAccount` | string | yes |  |
| `token.programId` | string | yes |  |
| `token.cluster` | string | yes |  |
| `token.explorerUrl` | string | yes |  |
| `token.mintSignature` | string | no |  |
| `token.burnSignature` | string | no |  |
| `token.burnReason` | string | no |  |
| `token.conflictReason` | string | no |  |
| `token.termsVersion` | string | yes |  |
| `token.mine` | boolean | yes |  |
| `token.createdAt` | string | yes |  |
| `token.liveAt` | string | no |  |
| `token.closedAt` | string | no |  |
| `events` | GetVaultReceiptTokenResponseEvents[] | yes |  |
| `events.kind` | string | yes |  |
| `events.signature` | string | no |  |
| `events.actor` | string | yes |  |
| `events.at` | string | yes |  |
| `events.explorerUrl` | string | no |  |

```json
{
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
  "events": [
    {
      "kind": "string",
      "signature": "string",
      "actor": "string",
      "at": "string",
      "explorerUrl": "string"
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
curl -X GET "https://crossly.net/api/v1/vault/receipt-tokens/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault/receipt-tokens/{id}', {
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
    "https://crossly.net/api/v1/vault/receipt-tokens/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault/receipt-tokens/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault/receipt-tokens/{id}');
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

uri = URI('https://crossly.net/api/v1/vault/receipt-tokens/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault/receipt-tokens/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultreceipttoken](https://crossly.net/docs/ref-getvaultreceipttoken). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
