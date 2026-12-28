<!-- Synced from https://crossly.net/docs/ref-getvaultmarketsupplyroundup.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your seller round-up: the share of each payout that sets a vault buy's budget, the budget so far and what it is doing. `roundUp` is null when none is set.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketsupplyroundup](https://crossly.net/docs/ref-getvaultmarketsupplyroundup)**, the always-current version.

## Your seller round-up: the share of each payout that sets a vault buy's budget, the budget so far and what it is doing. `roundUp` is null when none is set.

**`GET https://crossly.net/api/v1/vault-markets/supply/round-up`** — Your seller round-up: the share of each payout that sets a vault buy's budget, the budget so far and what it is doing. `roundUp` is null when none is set.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `roundUp` | object | no |  |
| `roundUp.shareBps` | number | yes |  |
| `roundUp.bookKey` | string | yes |  |
| `roundUp.key` | object | no |  |
| `roundUp.key.variantId` | string | yes |  |
| `roundUp.key.condition` | string | yes |  |
| `roundUp.key.gradeKey` | string | no |  |
| `roundUp.active` | boolean | yes |  |
| `roundUp.name` | string | no |  |
| `roundUp.variantLabel` | string | no |  |
| `roundUp.imageUrl` | string | no |  |
| `roundUp.budgetCents` | number | yes |  |
| `roundUp.armedRecurringBuyId` | string | no |  |
| `roundUp.stateNote` | string | no |  |
| `roundUp.countingPayoutsFrom` | string | yes |  |
| `roundUp.entries` | GetVaultMarketSupplyRoundUpResponseRoundUpEntries[] | yes |  |
| `roundUp.entries.id` | string | yes |  |
| `roundUp.entries.kind` | string | yes |  |
| `roundUp.entries.cents` | number | yes |  |
| `roundUp.entries.createdAt` | string | yes |  |

```json
{
  "roundUp": {
    "shareBps": 0,
    "bookKey": "string",
    "key": {
      "variantId": "string",
      "condition": "string",
      "gradeKey": "string"
    },
    "active": true,
    "name": "string",
    "variantLabel": "string",
    "imageUrl": "string",
    "budgetCents": 0,
    "armedRecurringBuyId": "string",
    "stateNote": "string",
    "countingPayoutsFrom": "string",
    "entries": [
      {
        "id": "string",
        "kind": "string",
        "cents": 0,
        "createdAt": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/supply/round-up" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/supply/round-up', {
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
    "https://crossly.net/api/v1/vault-markets/supply/round-up",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/supply/round-up", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/supply/round-up');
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

uri = URI('https://crossly.net/api/v1/vault-markets/supply/round-up')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/supply/round-up"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketsupplyroundup](https://crossly.net/docs/ref-getvaultmarketsupplyroundup). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
