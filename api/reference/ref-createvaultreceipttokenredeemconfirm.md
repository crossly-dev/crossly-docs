<!-- Synced from https://crossly.net/docs/ref-createvaultreceipttokenredeemconfirm.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# After your wallet sent the redeem: read the chain; once the token is burned the unit moves into your vault (if it was not yours already). Pass the `signature` to record it.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultreceipttokenredeemconfirm](https://crossly.net/docs/ref-createvaultreceipttokenredeemconfirm)**, the always-current version.

## After your wallet sent the redeem: read the chain; once the token is burned the unit moves into your vault (if it was not yours already). Pass the `signature` to record it.

**`POST https://crossly.net/api/v1/vault/receipt-tokens/{id}/redeem/confirm`** — After your wallet sent the redeem: read the chain; once the token is burned the unit moves into your vault (if it was not yours already). Pass the `signature` to record it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `signature` | string | no | The signature the wallet returned, recorded only when it landed. The chain state decides either way. |

```json
{
  "signature": "string"
}
```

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
| `redeemed` | boolean | yes |  |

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
  "redeemed": true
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
curl -X POST "https://crossly.net/api/v1/vault/receipt-tokens/{id}/redeem/confirm" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"signature":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault/receipt-tokens/{id}/redeem/confirm', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"signature":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault/receipt-tokens/{id}/redeem/confirm",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"signature": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault/receipt-tokens/{id}/redeem/confirm", strings.NewReader(`{"signature":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault/receipt-tokens/{id}/redeem/confirm');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"signature":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault/receipt-tokens/{id}/redeem/confirm')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"signature":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault/receipt-tokens/{id}/redeem/confirm"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"signature\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultreceipttokenredeemconfirm](https://crossly.net/docs/ref-createvaultreceipttokenredeemconfirm). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
