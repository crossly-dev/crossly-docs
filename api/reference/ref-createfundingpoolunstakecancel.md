<!-- Synced from https://crossly.net/docs/ref-createfundingpoolunstakecancel.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Cancel a queued unstake that has not been paid yet.

> Read this page on crossly.net: **[crossly.net/docs/ref-createfundingpoolunstakecancel](https://crossly.net/docs/ref-createfundingpoolunstakecancel)**, the always-current version.

## Cancel a queued unstake that has not been paid yet.

**`POST https://crossly.net/api/v1/funding/pool/unstake/{id}/cancel`** — Cancel a queued unstake that has not been paid yet.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/funding/pool/stake`.

```json
{
  "data": {
    "pool": {
      "live": true,
      "reason": "no_mint",
      "capacityCents": 0,
      "lineCapCents": 0,
      "poolValueCents": 0,
      "outstandingCents": 0,
      "utilisationBps": 0,
      "reserveRatioBps": 0,
      "maxUtilisationBps": 0,
      "defaultReserveCents": 0,
      "sourceLabel": "string",
      "stakingOpen": true,
      "drawableBaseUnits": "string",
      "stakedBaseUnits": "string",
      "allowedUses": [
        "string"
      ],
      "supplierAllowlist": [
        "string"
      ],
      "centsPerToken": 0,
      "asOf": "string"
    },
    "message": "string",
    "disclosure": [
      "string"
    ],
    "apyBps": 0,
    "apyWindowDays": 0,
    "lockupOptions": [
      0
    ],
    "position": {
      "shares": "string",
      "principalBaseUnits": "string",
      "lockupDays": 0,
      "lockedUntil": "string",
      "createdAt": "string"
    },
    "unstakeRequests": [
      {
        "id": "string",
        "shares": "string",
        "status": "cancelled",
        "requestedAt": "string",
        "paidBaseUnits": "string",
        "paidAt": "string"
      }
    ],
    "history": [
      {
        "id": "string",
        "kind": "treasury_allocation",
        "deltaBaseUnits": "string",
        "memo": "string",
        "createdAt": "string"
      }
    ],
    "waitlist": {
      "position": 0,
      "joinedAt": "string"
    }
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
curl -X POST "https://crossly.net/api/v1/funding/pool/unstake/{id}/cancel" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/funding/pool/unstake/{id}/cancel', {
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
    "https://crossly.net/api/v1/funding/pool/unstake/{id}/cancel",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/funding/pool/unstake/{id}/cancel", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/funding/pool/unstake/{id}/cancel');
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

uri = URI('https://crossly.net/api/v1/funding/pool/unstake/{id}/cancel')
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
    .uri(URI.create("https://crossly.net/api/v1/funding/pool/unstake/{id}/cancel"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createfundingpoolunstakecancel](https://crossly.net/docs/ref-createfundingpoolunstakecancel). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
