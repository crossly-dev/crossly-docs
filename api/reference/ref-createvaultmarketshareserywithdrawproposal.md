<!-- Synced from https://crossly.net/docs/ref-createvaultmarketshareserywithdrawproposal.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Withdraw your own proposal before its offering opens.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketshareserywithdrawproposal](https://crossly.net/docs/ref-createvaultmarketshareserywithdrawproposal)**, the always-current version.

## Withdraw your own proposal before its offering opens.

**`POST https://crossly.net/api/v1/vault-markets/shares/series/{id}/withdraw-proposal`** — Withdraw your own proposal before its offering opens.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/vault-markets/shares/series`.

```json
{
  "id": "string",
  "code": "string",
  "status": "trading",
  "statusText": "string",
  "venue": "string",
  "practice": true,
  "bookKey": "string",
  "vaultItemId": "string",
  "title": "string",
  "label": "string",
  "imageUrl": "string",
  "issuer": "string",
  "offeringRef": "string",
  "totalShares": 0,
  "priceCents": 0,
  "retainedShares": 0,
  "offeredShares": 0,
  "minRaiseShares": 0,
  "soldShares": 0,
  "reserveCents": 0,
  "markAtOfferingCents": 0,
  "markQuality": "string",
  "tier": "string",
  "valuationStatementId": "string",
  "valuationHash": "string",
  "offeringOpensAt": "string",
  "offeringDeadline": "string",
  "closedAt": "string",
  "lockupEndsAt": "string",
  "tradingSince": "string",
  "lastPriceCents": 0,
  "lastTradeAt": "string",
  "impliedItemValueCents": 0,
  "quality": "string",
  "usableForRisk": true,
  "impliedLabel": "string",
  "halted": true,
  "storageAccruedCents": 0,
  "insuranceAccruedCents": 0,
  "exitKind": "string",
  "exitCents": 0,
  "woundUpAt": "string",
  "failedReason": "string",
  "mine": {
    "shares": 0,
    "bps": 0,
    "pctText": "string"
  },
  "rights": {
    "collateral": true,
    "lendable": true,
    "shortable": true
  },
  "href": "string",
  "dropAt": "string",
  "allocationMode": "fcfs",
  "perPersonCapShares": 0,
  "allocationWindowEndsAt": "string",
  "allocatedAt": "string",
  "tradingMode": "continuous",
  "holderCount": 0,
  "isOriginator": true,
  "canPostUpdates": true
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
curl -X POST "https://crossly.net/api/v1/vault-markets/shares/series/{id}/withdraw-proposal" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/shares/series/{id}/withdraw-proposal', {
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
    "https://crossly.net/api/v1/vault-markets/shares/series/{id}/withdraw-proposal",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/shares/series/{id}/withdraw-proposal", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/shares/series/{id}/withdraw-proposal');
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

uri = URI('https://crossly.net/api/v1/vault-markets/shares/series/{id}/withdraw-proposal')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/shares/series/{id}/withdraw-proposal"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketshareserywithdrawproposal](https://crossly.net/docs/ref-createvaultmarketshareserywithdrawproposal). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
