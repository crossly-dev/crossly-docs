<!-- Synced from https://crossly.net/docs/ref-getvaultmarketsetgoalbasketplan.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What a basket bid would place now, without placing it: one leg per missing piece (cheapest first, the mark plus maxBpsOverMark as the limit), the pieces skipped and why, and the most it can cost (limits plus the worst-case buyer fee), never more than budgetCents.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketsetgoalbasketplan](https://crossly.net/docs/ref-getvaultmarketsetgoalbasketplan)**, the always-current version.

## What a basket bid would place now, without placing it: one leg per missing piece (cheapest first, the mark plus maxBpsOverMark as the limit), the pieces skipped and why, and the most it can cost (limits plus the worst-case buyer fee), never more than budgetCents.

**`GET https://crossly.net/api/v1/vault-markets/set-goals/{id}/basket-plan`** — What a basket bid would place now, without placing it: one leg per missing piece (cheapest first, the mark plus maxBpsOverMark as the limit), the pieces skipped and why, and the most it can cost (limits plus the worst-case buyer fee), never more than budgetCents.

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
| `budgetCents` | number | yes |  |
| `maxBpsOverMark` | number | yes |  |
| `feeBoundBps` | number | yes |  |
| `legs` | GetVaultMarketSetGoalBasketPlanResponseLegs[] | yes |  |
| `legs.skuId` | string | yes |  |
| `legs.number` | number | yes |  |
| `legs.title` | string | yes |  |
| `legs.bookKey` | string | yes |  |
| `legs.markCents` | number | yes |  |
| `legs.limitCents` | number | yes |  |
| `legs.costCents` | number | yes |  |
| `skipped` | GetVaultMarketSetGoalBasketPlanResponseSkipped[] | yes |  |
| `skipped.skuId` | string | yes |  |
| `skipped.number` | number | yes |  |
| `skipped.title` | string | yes |  |
| `skipped.reason` | string | yes | One of: `no_price` \| `too_many` \| `over_budget` \| `not_chosen`. |
| `skipped.text` | string | yes |  |
| `committedCents` | number | yes | Every leg's cost added up: never more than the budget. |
| `leftCents` | number | yes |  |
| `missing` | number | yes |  |
| `goalId` | string | yes |  |
| `complete` | boolean | yes |  |
| `held` | number | yes |  |
| `total` | number | yes |  |

```json
{
  "budgetCents": 0,
  "maxBpsOverMark": 0,
  "feeBoundBps": 0,
  "legs": [
    {
      "skuId": "string",
      "number": 0,
      "title": "string",
      "bookKey": "string",
      "markCents": 0,
      "limitCents": 0,
      "costCents": 0
    }
  ],
  "skipped": [
    {
      "skuId": "string",
      "number": 0,
      "title": "string",
      "reason": "no_price",
      "text": "string"
    }
  ],
  "committedCents": 0,
  "leftCents": 0,
  "missing": 0,
  "goalId": "string",
  "complete": true,
  "held": 0,
  "total": 0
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
curl -X GET "https://crossly.net/api/v1/vault-markets/set-goals/{id}/basket-plan" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/set-goals/{id}/basket-plan', {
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
    "https://crossly.net/api/v1/vault-markets/set-goals/{id}/basket-plan",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/set-goals/{id}/basket-plan", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/set-goals/{id}/basket-plan');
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

uri = URI('https://crossly.net/api/v1/vault-markets/set-goals/{id}/basket-plan')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/set-goals/{id}/basket-plan"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketsetgoalbasketplan](https://crossly.net/docs/ref-getvaultmarketsetgoalbasketplan). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
