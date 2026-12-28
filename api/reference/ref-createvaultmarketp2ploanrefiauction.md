<!-- Synced from https://crossly.net/docs/ref-createvaultmarketp2ploanrefiauction.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Borrower: look for a cheaper lender. A refinancing auction runs for `hours` (1-72, default 24); the rate a new lender gets climbs from `startAprBps` (default half the loan rate) to just under the loan rate now. The first lender to take it pays your lender off and the loan carries on at that lower rate. Nobody by the end: nothing changes.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketp2ploanrefiauction](https://crossly.net/docs/ref-createvaultmarketp2ploanrefiauction)**, the always-current version.

## Borrower: look for a cheaper lender. A refinancing auction runs for `hours` (1-72, default 24); the rate a new lender gets climbs from `startAprBps` (default half the loan rate) to just under the loan rate now. The first lender to take it pays your lender off and the loan carries on at that lower rate. Nobody by the end: nothing changes.

**`POST https://crossly.net/api/v1/vault-markets/p2p/loans/{id}/refi-auction`** — Borrower: look for a cheaper lender. A refinancing auction runs for `hours` (1-72, default 24); the rate a new lender gets climbs from `startAprBps` (default half the loan rate) to just under the loan rate now. The first lender to take it pays your lender off and the loan carries on at that lower rate. Nobody by the end: nothing changes.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `startAprBps` | number | no |  |
| `hours` | number | no |  |

```json
{
  "startAprBps": 0,
  "hours": 0
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/vault-markets/p2p/offers/{id}/take`.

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
curl -X POST "https://crossly.net/api/v1/vault-markets/p2p/loans/{id}/refi-auction" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"startAprBps":0,"hours":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/p2p/loans/{id}/refi-auction', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"startAprBps":0,"hours":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/p2p/loans/{id}/refi-auction",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"startAprBps": 0, "hours": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/p2p/loans/{id}/refi-auction", strings.NewReader(`{"startAprBps":0,"hours":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/p2p/loans/{id}/refi-auction');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"startAprBps":0,"hours":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/p2p/loans/{id}/refi-auction')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"startAprBps":0,"hours":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/p2p/loans/{id}/refi-auction"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"startAprBps\":0,\"hours\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketp2ploanrefiauction](https://crossly.net/docs/ref-createvaultmarketp2ploanrefiauction). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
