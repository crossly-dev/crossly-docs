<!-- Synced from https://crossly.net/docs/ref-getvaultmarketdcmposition.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The partner exchange account linked to your account (or to the firm sub-account `subaccountId`) and its positions, read-only (cached 15 seconds); index futures on category indexes count as portfolio-margin hedges for that account: contracts, side, entry and mark price, unrealised P&L and margin in cents, liquidation price and notional in cents. Not linked: `linked: false`.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketdcmposition](https://crossly.net/docs/ref-getvaultmarketdcmposition)**, the always-current version.

## The partner exchange account linked to your account (or to the firm sub-account `subaccountId`) and its positions, read-only (cached 15 seconds); index futures on category indexes count as portfolio-margin hedges for that account: contracts, side, entry and mark price, unrealised P&L and margin in cents, liquidation price and notional in cents. Not linked: `linked: false`.

**`GET https://crossly.net/api/v1/vault-markets/dcm/positions`** — The partner exchange account linked to your account (or to the firm sub-account `subaccountId`) and its positions, read-only (cached 15 seconds); index futures on category indexes count as portfolio-margin hedges for that account: contracts, side, entry and mark price, unrealised P&L and margin in cents, liquidation price and notional in cents. Not linked: `linked: false`.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `linked` | boolean | yes |  |
| `accountRef` |  | yes |  |
| `linkedAt` |  | yes |  |
| `hedgesReportedAt` |  | no |  |
| `positions` | CreateVaultMarketDcmLinkResponseOneOfPositions[] | yes |  |
| `positions.symbol` | string | yes |  |
| `positions.side` | string | yes | One of: `short` \| `long`. |
| `positions.contracts` | number | yes |  |
| `positions.entryPrice` | number | no |  |
| `positions.markPrice` | number | no |  |
| `positions.unrealizedPnlCents` | number | no |  |
| `positions.marginCents` | number | no |  |
| `positions.liquidationPrice` | number | no |  |
| `positions.kind` | string | no |  |
| `positions.indexSlug` | string | no |  |
| `positions.notionalCents` | number | no |  |
| `dcm` | string | no |  |
| `open` | boolean | yes |  |
| `missing` | string[] | yes |  |
| `readOnly` | string | yes |  |
| `account` | object | yes |  |
| `account.accountId` | string | yes |  |
| `account.kind` | string | yes | One of: `individual` \| `subaccount`. |
| `account.label` | string | yes |  |
| `account.subaccountId` | string | no |  |

```json
{
  "linked": true,
  "accountRef": {},
  "linkedAt": {},
  "hedgesReportedAt": {},
  "positions": [
    {
      "symbol": "string",
      "side": "short",
      "contracts": 0,
      "entryPrice": 0,
      "markPrice": 0,
      "unrealizedPnlCents": 0,
      "marginCents": 0,
      "liquidationPrice": 0,
      "kind": "string",
      "indexSlug": "string",
      "notionalCents": 0
    }
  ],
  "dcm": "string",
  "open": true,
  "missing": [
    "string"
  ],
  "readOnly": "string",
  "account": {
    "accountId": "string",
    "kind": "individual",
    "label": "string",
    "subaccountId": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/dcm/positions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/dcm/positions', {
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
    "https://crossly.net/api/v1/vault-markets/dcm/positions",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/dcm/positions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/dcm/positions');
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

uri = URI('https://crossly.net/api/v1/vault-markets/dcm/positions')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/dcm/positions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketdcmposition](https://crossly.net/docs/ref-getvaultmarketdcmposition). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
