<!-- Synced from https://crossly.net/docs/ref-getworldrewardtopup.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One card top-up: its status (open, paying, paid, cancelled, expired, refused), amounts and the pool it funds.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldrewardtopup](https://crossly.net/docs/ref-getworldrewardtopup)**, the always-current version.

## One card top-up: its status (open, paying, paid, cancelled, expired, refused), amounts and the pool it funds.

**`GET https://crossly.net/api/v1/worlds/rewards/topups/{topupId}`** — One card top-up: its status (open, paying, paid, cancelled, expired, refused), amounts and the pool it funds.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `topupId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.experienceId` | string | yes |  |
| `data.status` | string | yes | One of: `expired` \| `open` \| `cancelled` \| `paid` \| `refused` \| `paying`. |
| `data.amountCents` | number | yes |  |
| `data.feeCents` | number | yes |  |
| `data.totalCents` | number | yes |  |
| `data.currency` | string | yes |  |
| `data.expiresAt` | string | yes |  |
| `data.paidAt` | string | no |  |
| `data.returnedCents` | number | yes |  |
| `data.reversedCents` | number | yes |  |
| `data.checkoutPath` | string | yes |  |
| `data.checkoutUrl` | string | yes |  |
| `data.experienceName` | string | yes |  |
| `data.pool` | object | no |  |
| `data.pool.experienceId` | string | yes |  |
| `data.pool.status` | string | yes | One of: `active` \| `closed`. |
| `data.pool.balanceCents` | number | yes |  |
| `data.pool.owedCents` | number | yes |  |
| `data.pool.depositedCents` | number | yes |  |
| `data.pool.grantedCents` | number | yes |  |
| `data.pool.refundedCents` | number | yes |  |
| `data.pool.dailyCapCents` | number | yes |  |
| `data.pool.playerDailyCents` | number | yes |  |
| `data.pool.playerDailyGrants` | number | yes |  |
| `data.pool.closedAt` | string | no |  |

```json
{
  "data": {
    "id": "string",
    "experienceId": "string",
    "status": "expired",
    "amountCents": 0,
    "feeCents": 0,
    "totalCents": 0,
    "currency": "string",
    "expiresAt": "string",
    "paidAt": "string",
    "returnedCents": 0,
    "reversedCents": 0,
    "checkoutPath": "string",
    "checkoutUrl": "string",
    "experienceName": "string",
    "pool": {
      "experienceId": "string",
      "status": "active",
      "balanceCents": 0,
      "owedCents": 0,
      "depositedCents": 0,
      "grantedCents": 0,
      "refundedCents": 0,
      "dailyCapCents": 0,
      "playerDailyCents": 0,
      "playerDailyGrants": 0,
      "closedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/worlds/rewards/topups/{topupId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/rewards/topups/{topupId}', {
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
    "https://crossly.net/api/v1/worlds/rewards/topups/{topupId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/rewards/topups/{topupId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/rewards/topups/{topupId}');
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

uri = URI('https://crossly.net/api/v1/worlds/rewards/topups/{topupId}')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/rewards/topups/{topupId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldrewardtopup](https://crossly.net/docs/ref-getworldrewardtopup). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
