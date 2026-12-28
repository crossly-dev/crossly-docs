<!-- Synced from https://crossly.net/docs/ref-createvaultmarketloanunitrelease.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Free one pledged unit, if what is owed still fits inside the other units' limit.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketloanunitrelease](https://crossly.net/docs/ref-createvaultmarketloanunitrelease)**, the always-current version.

## Free one pledged unit, if what is owed still fits inside the other units' limit.

**`POST https://crossly.net/api/v1/vault-markets/loans/{id}/units/{vaultItemId}/release`** — Free one pledged unit, if what is owed still fits inside the other units' limit.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |
| `vaultItemId` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/vault-markets/credit/{id}`.

```json
{
  "events": [
    {
      "createdAt": "string",
      "bookedAt": "string",
      "kind": "string",
      "cents": 0,
      "status": "string",
      "note": "string"
    }
  ],
  "id": "string",
  "kind": "loan",
  "status": "string",
  "closeReason": "string",
  "principalCents": 0,
  "outstandingCents": 0,
  "interestAccruedCents": 0,
  "interestPaidCents": 0,
  "owedCents": 0,
  "aprBps": 0,
  "poolAprBps": 0,
  "memberDiscountBps": 0,
  "collateralCents": 0,
  "ltvBps": 0,
  "maxLtvBps": 0,
  "liquidationLtvBps": 0,
  "liquidationAtCents": 0,
  "calledAt": "string",
  "callReason": "string",
  "sellFromAt": "string",
  "interestFreeUntil": "string",
  "dueAt": "string",
  "shortfallCents": 0,
  "writedownCents": 0,
  "openedAt": "string",
  "closedAt": "string",
  "createdAt": "string",
  "units": [
    {
      "vaultItemId": "string",
      "bookKey": "string",
      "tier": "string",
      "status": "string",
      "markCents": 0,
      "markCentsAtPledge": 0,
      "selloffPriceCents": {},
      "sellingInRounds": true,
      "saleCents": 0,
      "proceedsCents": 0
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
curl -X POST "https://crossly.net/api/v1/vault-markets/loans/{id}/units/{vaultItemId}/release" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/loans/{id}/units/{vaultItemId}/release', {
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
    "https://crossly.net/api/v1/vault-markets/loans/{id}/units/{vaultItemId}/release",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/loans/{id}/units/{vaultItemId}/release", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/loans/{id}/units/{vaultItemId}/release');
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

uri = URI('https://crossly.net/api/v1/vault-markets/loans/{id}/units/{vaultItemId}/release')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/loans/{id}/units/{vaultItemId}/release"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketloanunitrelease](https://crossly.net/docs/ref-createvaultmarketloanunitrelease). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
