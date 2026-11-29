<!-- Synced from https://crossly.net/docs/ref-createvaultreceipttokenredeem.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Redeem a receipt token held in one of your verified Solana wallets (`wallet`): returns an unsigned base64 burn your wallet signs and sends (it also closes the token account and returns its rent to you). Once it lands, call redeem/confirm and the unit is yours in the vault. Refused while the token is frozen.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultreceipttokenredeem](https://crossly.net/docs/ref-createvaultreceipttokenredeem)**, the always-current version.

## Redeem a receipt token held in one of your verified Solana wallets (`wallet`): returns an unsigned base64 burn your wallet signs and sends (it also closes the token account and returns its rent to you). Once it lands, call redeem/confirm and the unit is yours in the vault. Refused while the token is frozen.

**`POST https://crossly.net/api/v1/vault/receipt-tokens/{id}/redeem`** — Redeem a receipt token held in one of your verified Solana wallets (`wallet`): returns an unsigned base64 burn your wallet signs and sends (it also closes the token account and returns its rent to you). Once it lands, call redeem/confirm and the unit is yours in the vault. Refused while the token is frozen.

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
| `token.status` | string | yes |  |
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
| `transactionBase64` | string | yes |  |
| `recentBlockhash` | string | yes |  |
| `lastValidBlockHeight` | number | yes |  |

```json
{
  "token": {
    "id": "string",
    "vaultItemId": "string",
    "receiptNo": "string",
    "status": "pending",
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
  "transactionBase64": "string",
  "recentBlockhash": "string",
  "lastValidBlockHeight": 0
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/vault/receipt-tokens/{id}/redeem" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault/receipt-tokens/{id}/redeem', {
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
    "https://crossly.net/api/v1/vault/receipt-tokens/{id}/redeem",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault/receipt-tokens/{id}/redeem", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault/receipt-tokens/{id}/redeem');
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

uri = URI('https://crossly.net/api/v1/vault/receipt-tokens/{id}/redeem')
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
    .uri(URI.create("https://crossly.net/api/v1/vault/receipt-tokens/{id}/redeem"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultreceipttokenredeem](https://crossly.net/docs/ref-createvaultreceipttokenredeem). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
