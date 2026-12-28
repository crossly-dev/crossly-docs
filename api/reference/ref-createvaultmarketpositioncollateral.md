<!-- Synced from https://crossly.net/docs/ref-createvaultmarketpositioncollateral.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Answer a margin call: a short posts more collateral (USD, or CBX at half value); a leveraged long pays down its pool loan. Returns the position.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketpositioncollateral](https://crossly.net/docs/ref-createvaultmarketpositioncollateral)**, the always-current version.

## Answer a margin call: a short posts more collateral (USD, or CBX at half value); a leveraged long pays down its pool loan. Returns the position.

**`POST https://crossly.net/api/v1/vault-markets/positions/{id}/collateral`** — Answer a margin call: a short posts more collateral (USD, or CBX at half value); a leveraged long pays down its pool loan. Returns the position.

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
| `topUp` | object | yes |  |
| `topUp.status` | string | yes |  |
| `id` | string | yes |  |
| `kind` | string | yes | One of: `short` \| `long`. |
| `status` | string | yes |  |
| `bookKey` | string | yes |  |
| `variantId` | string | yes |  |
| `condition` | string | yes |  |
| `gradeKey` | string | no |  |
| `units` | number | yes |  |
| `entryCents` | number | no |  |
| `exitCents` | number | no |  |
| `limitCents` | number | no |  |
| `leverageX100` | number | yes |  |
| `collateralUsdCents` | number | yes |  |
| `collateralCbxValueCents` | number | yes |  |
| `collateralCbxBaseUnits` | string | yes |  |
| `loanCents` | number | yes |  |
| `proceedsCents` | number | yes |  |
| `feesOwedCents` | number | yes |  |
| `feesPaidCents` | number | yes |  |
| `interestOwedCents` | number | yes |  |
| `interestPaidCents` | number | yes |  |
| `tier` | string | no |  |
| `markCents` | number | no |  |
| `healthBps` | number | no |  |
| `calledAt` | string | no |  |
| `unrealisedPnlCents` | number | no |  |
| `realizedPnlCents` | number | no |  |
| `collateralState` | string | yes | 'pending' while the custodian is still taking the collateral (the order is not on the book yet). |
| `settled` | boolean | yes |  |
| `needsOps` | boolean | yes |  |
| `shortfallUnpaidCents` | number | yes |  |
| `openedAt` | string | no |  |
| `closedAt` | string | no |  |
| `createdAt` | string | yes |  |

```json
{
  "topUp": {
    "status": "string"
  },
  "id": "string",
  "kind": "short",
  "status": "string",
  "bookKey": "string",
  "variantId": "string",
  "condition": "string",
  "gradeKey": "string",
  "units": 0,
  "entryCents": 0,
  "exitCents": 0,
  "limitCents": 0,
  "leverageX100": 0,
  "collateralUsdCents": 0,
  "collateralCbxValueCents": 0,
  "collateralCbxBaseUnits": "string",
  "loanCents": 0,
  "proceedsCents": 0,
  "feesOwedCents": 0,
  "feesPaidCents": 0,
  "interestOwedCents": 0,
  "interestPaidCents": 0,
  "tier": "string",
  "markCents": 0,
  "healthBps": 0,
  "calledAt": "string",
  "unrealisedPnlCents": 0,
  "realizedPnlCents": 0,
  "collateralState": "string",
  "settled": true,
  "needsOps": true,
  "shortfallUnpaidCents": 0,
  "openedAt": "string",
  "closedAt": "string",
  "createdAt": "string"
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
curl -X POST "https://crossly.net/api/v1/vault-markets/positions/{id}/collateral" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/positions/{id}/collateral', {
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
    "https://crossly.net/api/v1/vault-markets/positions/{id}/collateral",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/positions/{id}/collateral", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/positions/{id}/collateral');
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

uri = URI('https://crossly.net/api/v1/vault-markets/positions/{id}/collateral')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/positions/{id}/collateral"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketpositioncollateral](https://crossly.net/docs/ref-createvaultmarketpositioncollateral). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
