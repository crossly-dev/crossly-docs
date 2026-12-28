<!-- Synced from https://crossly.net/docs/ref-createvaultmarketsharesery.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Propose a Vault Shares series for one of your units (`vaultItemId`), keeping `retainedShares` (0-50%), with an optional minimum raise, offering length (7-60 days) and reserve. Ops then qualify it, attach the offering circular and open the offering. With no venue it is a practice series. Pass `requestId` to make a retry safe.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketsharesery](https://crossly.net/docs/ref-createvaultmarketsharesery)**, the always-current version.

## Propose a Vault Shares series for one of your units (`vaultItemId`), keeping `retainedShares` (0-50%), with an optional minimum raise, offering length (7-60 days) and reserve. Ops then qualify it, attach the offering circular and open the offering. With no venue it is a practice series. Pass `requestId` to make a retry safe.

**`POST https://crossly.net/api/v1/vault-markets/shares/series`** — Propose a Vault Shares series for one of your units (`vaultItemId`), keeping `retainedShares` (0-50%), with an optional minimum raise, offering length (7-60 days) and reserve. Ops then qualify it, attach the offering circular and open the offering. With no venue it is a practice series. Pass `requestId` to make a retry safe.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `vaultItemId` | string | yes |  |
| `retainedShares` | number | no |  |
| `minRaiseShares` | number | no |  |
| `days` | number | no |  |
| `reserveCents` | number | no |  |
| `requestId` |  | no |  |

```json
{
  "vaultItemId": "string",
  "retainedShares": 0,
  "minRaiseShares": 0,
  "days": 0,
  "reserveCents": 0,
  "requestId": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `code` | string | yes |  |
| `status` | string | yes | One of: `trading` \| `failed` \| `proposed` \| `qualifying` \| `offering` \| `closing` \| `lockup` \| `exit_pending` \| `wound_up`. |
| `statusText` | string | yes |  |
| `venue` | string | yes |  |
| `practice` | boolean | yes |  |
| `bookKey` | string | yes |  |
| `vaultItemId` | string | no |  |
| `title` | string | no |  |
| `label` | string | no |  |
| `imageUrl` | string | no |  |
| `issuer` | string | no |  |
| `offeringRef` | string | no |  |
| `totalShares` | number | yes |  |
| `priceCents` | number | yes |  |
| `retainedShares` | number | yes |  |
| `offeredShares` | number | yes |  |
| `minRaiseShares` | number | yes |  |
| `soldShares` | number | yes |  |
| `reserveCents` | number | yes |  |
| `markAtOfferingCents` | number | yes |  |
| `markQuality` | string | no |  |
| `tier` | string | no |  |
| `valuationStatementId` | string | no |  |
| `valuationHash` | string | no |  |
| `offeringOpensAt` | string | no |  |
| `offeringDeadline` | string | no |  |
| `closedAt` | string | no |  |
| `lockupEndsAt` | string | no |  |
| `tradingSince` | string | no |  |
| `lastPriceCents` | number | no |  |
| `lastTradeAt` | string | no |  |
| `impliedItemValueCents` | number | no |  |
| `quality` | string | yes |  |
| `usableForRisk` | boolean | yes |  |
| `impliedLabel` | string | yes |  |
| `halted` | boolean | yes |  |
| `storageAccruedCents` | number | yes |  |
| `insuranceAccruedCents` | number | yes |  |
| `exitKind` | string | no |  |
| `exitCents` | number | no |  |
| `woundUpAt` | string | no |  |
| `failedReason` | string | no |  |
| `mine` | object | no |  |
| `mine.shares` | number | yes |  |
| `mine.bps` | number | yes |  |
| `mine.pctText` | string | yes |  |
| `rights` | object | yes |  |
| `rights.collateral` | boolean | yes |  |
| `rights.lendable` | boolean | yes |  |
| `rights.shortable` | boolean | yes |  |
| `href` | string | yes |  |
| `dropAt` | string | no |  |
| `allocationMode` | string | yes | One of: `fcfs` \| `pro_rata` \| `lottery`. |
| `perPersonCapShares` | number | no |  |
| `allocationWindowEndsAt` | string | no |  |
| `allocatedAt` | string | no |  |
| `tradingMode` | string | yes | One of: `continuous` \| `windows`. |
| `holderCount` | number | no |  |
| `isOriginator` | boolean | yes |  |
| `canPostUpdates` | boolean | yes |  |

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
curl -X POST "https://crossly.net/api/v1/vault-markets/shares/series" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"vaultItemId":"string","retainedShares":0,"minRaiseShares":0,"days":0,"reserveCents":0,"requestId":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/shares/series', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"vaultItemId":"string","retainedShares":0,"minRaiseShares":0,"days":0,"reserveCents":0,"requestId":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/shares/series",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"vaultItemId": "string", "retainedShares": 0, "minRaiseShares": 0, "days": 0, "reserveCents": 0, "requestId": {}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/shares/series", strings.NewReader(`{"vaultItemId":"string","retainedShares":0,"minRaiseShares":0,"days":0,"reserveCents":0,"requestId":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/shares/series');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"vaultItemId":"string","retainedShares":0,"minRaiseShares":0,"days":0,"reserveCents":0,"requestId":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/shares/series')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"vaultItemId":"string","retainedShares":0,"minRaiseShares":0,"days":0,"reserveCents":0,"requestId":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/shares/series"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"vaultItemId\":\"string\",\"retainedShares\":0,\"minRaiseShares\":0,\"days\":0,\"reserveCents\":0,\"requestId\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketsharesery](https://crossly.net/docs/ref-createvaultmarketsharesery). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
