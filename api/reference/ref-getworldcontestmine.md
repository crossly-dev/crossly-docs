<!-- Synced from https://crossly.net/docs/ref-getworldcontestmine.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your contest entries (best score, attempts used, payment state) and prizes (granted, or owed until their gate opens).

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldcontestmine](https://crossly.net/docs/ref-getworldcontestmine)**, the always-current version.

## Your contest entries (best score, attempts used, payment state) and prizes (granted, or owed until their gate opens).

**`GET https://crossly.net/api/v1/world/contests/mine`** — Your contest entries (best score, attempts used, payment state) and prizes (granted, or owed until their gate opens).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.entries` | GetWorldContestMineResponseDataEntries[] | yes |  |
| `data.entries.id` | string | yes |  |
| `data.entries.createdAt` | string | yes |  |
| `data.entries.userId` | string | yes |  |
| `data.entries.attempts` | number | yes |  |
| `data.entries.stripePaymentIntentId` | string | no |  |
| `data.entries.contestId` | string | yes |  |
| `data.entries.bestScore` | number | no |  |
| `data.entries.bestAt` | string | no |  |
| `data.entries.paymentState` | string | yes | One of: `pending` \| `none` \| `failed` \| `paid` \| `refunded`. |
| `data.prizes` | GetWorldContestMineResponseDataPrizes[] | yes |  |
| `data.prizes.status` | string | yes | One of: `failed` \| `granted` \| `owed_cbx` \| `owed_cosm` \| `owed_item` \| `owed_pin`. |
| `data.prizes.note` | string | no |  |
| `data.prizes.id` | string | yes |  |
| `data.prizes.kind` | string | yes |  |
| `data.prizes.ref` | string | no |  |
| `data.prizes.createdAt` | string | yes |  |
| `data.prizes.userId` | string | yes |  |
| `data.prizes.amount` | number | yes |  |
| `data.prizes.place` | number | yes |  |
| `data.prizes.contestId` | string | yes |  |

```json
{
  "data": {
    "entries": [
      {
        "id": "string",
        "createdAt": "2024-01-01T00:00:00Z",
        "userId": "string",
        "attempts": 0,
        "stripePaymentIntentId": "string",
        "contestId": "string",
        "bestScore": 0,
        "bestAt": "2024-01-01T00:00:00Z",
        "paymentState": "pending"
      }
    ],
    "prizes": [
      {
        "status": "failed",
        "note": "string",
        "id": "string",
        "kind": "string",
        "ref": "string",
        "createdAt": "2024-01-01T00:00:00Z",
        "userId": "string",
        "amount": 0,
        "place": 0,
        "contestId": "string"
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/world/contests/mine" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/contests/mine', {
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
    "https://crossly.net/api/v1/world/contests/mine",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/contests/mine", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/contests/mine');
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

uri = URI('https://crossly.net/api/v1/world/contests/mine')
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
    .uri(URI.create("https://crossly.net/api/v1/world/contests/mine"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldcontestmine](https://crossly.net/docs/ref-getworldcontestmine). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
