<!-- Synced from https://crossly.net/docs/ref-createvaultmarketp2poffertake.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Borrow: take an offer against one of your stored vault units (`vaultItemId`). The unit is pledged (no listing, lending or withdrawal) and the principal is paid into your custodian account. Interest accrues by the second; repay any time. Pass `requestId` to make a retry safe.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketp2poffertake](https://crossly.net/docs/ref-createvaultmarketp2poffertake)**, the always-current version.

## Borrow: take an offer against one of your stored vault units (`vaultItemId`). The unit is pledged (no listing, lending or withdrawal) and the principal is paid into your custodian account. Interest accrues by the second; repay any time. Pass `requestId` to make a retry safe.

**`POST https://crossly.net/api/v1/vault-markets/p2p/offers/{id}/take`** — Borrow: take an offer against one of your stored vault units (`vaultItemId`). The unit is pledged (no listing, lending or withdrawal) and the principal is paid into your custodian account. Interest accrues by the second; repay any time. Pass `requestId` to make a retry safe.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `vaultItemId` | string | yes |  |
| `requestId` | string | no |  |

```json
{
  "vaultItemId": "string",
  "requestId": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `events` | GetVaultMarketP2pLoanResponseEvents[] | yes |  |
| `events.createdAt` | string | yes |  |
| `events.bookedAt` | string | no |  |
| `events.id` | string | yes |  |
| `events.kind` | string | yes | One of: `fund` \| `repay` \| `refinance`. |
| `events.cents` | number | yes |  |
| `events.interestCents` | number | yes |  |
| `events.status` | string | yes |  |
| `events.note` | string | no |  |
| `name` | string | no |  |
| `label` | string | no |  |
| `imageUrl` | string | no |  |
| `id` | string | yes |  |
| `role` | string | yes | One of: `viewer` \| `borrower` \| `lender`. |
| `status` | string | yes | One of: `active` \| `cancelled` \| `funding` \| `auction` \| `repaid` \| `foreclosed` \| `repaying` \| `refinancing` \| `refi_pending` \| `refinanced`. |
| `closeReason` | string | no |  |
| `bookKey` | string | yes |  |
| `vaultItemId` | string | yes |  |
| `principalCents` | number | yes |  |
| `aprBps` | number | yes |  |
| `dailyInterestCents` | number | yes |  |
| `owed` | object | no |  |
| `owed.principalCents` | number | yes |  |
| `owed.interestCents` | number | yes |  |
| `owed.totalCents` | number | yes |  |
| `payoffCents` | number | no |  |
| `interestPaidCents` | number | yes |  |
| `principalRepaidCents` | number | yes |  |
| `minRepayCents` | number | no |  |
| `startedAt` | string | no |  |
| `closedAt` | string | no |  |
| `createdAt` | string | yes |  |
| `auction` | object | no |  |
| `auction.payoffNowCents` | number | no |  |
| `auction.phase` | string | yes | One of: `running` \| `none` \| `ended`. |
| `auction.rateBps` | number | no |  |
| `auction.startAprBps` | number | no |  |
| `auction.ceilingBps` | number | yes |  |
| `auction.calledAt` | string | no |  |
| `auction.endsAt` | string | no |  |
| `auction.msLeft` | number | no |  |
| `refiAuction` | object | no |  |
| `refiAuction.payoffNowCents` | number | no |  |
| `refiAuction.phase` | string | yes | One of: `running` \| `none` \| `ended`. |
| `refiAuction.rateBps` | number | no |  |
| `refiAuction.startAprBps` | number | no |  |
| `refiAuction.ceilingBps` | number | yes |  |
| `refiAuction.calledAt` | string | no |  |
| `refiAuction.endsAt` | string | no |  |
| `refiAuction.msLeft` | number | no |  |
| `refinancedFromLoanId` | string | no |  |
| `refinancedToLoanId` | string | no |  |
| `markCents` | number | no |  |
| `markQuality` | string | no |  |
| `ltvBps` | number | no |  |

```json
{
  "events": [
    {
      "createdAt": "string",
      "bookedAt": "string",
      "id": "string",
      "kind": "fund",
      "cents": 0,
      "interestCents": 0,
      "status": "string",
      "note": "string"
    }
  ],
  "name": "string",
  "label": "string",
  "imageUrl": "string",
  "id": "string",
  "role": "viewer",
  "status": "active",
  "closeReason": "string",
  "bookKey": "string",
  "vaultItemId": "string",
  "principalCents": 0,
  "aprBps": 0,
  "dailyInterestCents": 0,
  "owed": {
    "principalCents": 0,
    "interestCents": 0,
    "totalCents": 0
  },
  "payoffCents": 0,
  "interestPaidCents": 0,
  "principalRepaidCents": 0,
  "minRepayCents": 0,
  "startedAt": "string",
  "closedAt": "string",
  "createdAt": "string",
  "auction": {
    "payoffNowCents": 0,
    "phase": "running",
    "rateBps": 0,
    "startAprBps": 0,
    "ceilingBps": 0,
    "calledAt": "string",
    "endsAt": "string",
    "msLeft": 0
  },
  "refiAuction": {
    "payoffNowCents": 0,
    "phase": "running",
    "rateBps": 0,
    "startAprBps": 0,
    "ceilingBps": 0,
    "calledAt": "string",
    "endsAt": "string",
    "msLeft": 0
  },
  "refinancedFromLoanId": "string",
  "refinancedToLoanId": "string",
  "markCents": 0,
  "markQuality": "string",
  "ltvBps": 0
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
curl -X POST "https://crossly.net/api/v1/vault-markets/p2p/offers/{id}/take" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"vaultItemId":"string","requestId":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/p2p/offers/{id}/take', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"vaultItemId":"string","requestId":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/p2p/offers/{id}/take",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"vaultItemId": "string", "requestId": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/p2p/offers/{id}/take", strings.NewReader(`{"vaultItemId":"string","requestId":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/p2p/offers/{id}/take');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"vaultItemId":"string","requestId":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/p2p/offers/{id}/take')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"vaultItemId":"string","requestId":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/p2p/offers/{id}/take"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"vaultItemId\":\"string\",\"requestId\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketp2poffertake](https://crossly.net/docs/ref-createvaultmarketp2poffertake). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
