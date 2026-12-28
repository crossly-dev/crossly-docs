<!-- Synced from https://crossly.net/docs/ref-listofferrules.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# List offer rules: one rule set per marketplace with its price bands, exclusions, delay and follow-ups.

> Read this page on crossly.net: **[crossly.net/docs/ref-listofferrules](https://crossly.net/docs/ref-listofferrules)**, the always-current version.

## List offer rules: one rule set per marketplace with its price bands, exclusions, delay and follow-ups.

**`GET https://crossly.net/api/v1/offer-rules`** — List offer rules: one rule set per marketplace with its price bands, exclusions, delay and follow-ups.

`active` is the rule set's workflow switch. `meta.platforms` lists the marketplaces a rule set can be made for, who it offers to there (`likers` or `watchers`), the shortest follow-up gap and the deepest total discount.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListOfferRulesItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.platform` | string | yes |  |
| `data.mode` | string | yes | One of: `watchers` \| `likers`. |
| `data.name` | string | yes |  |
| `data.active` | boolean | yes | The workflow's own `active` flag. |
| `data.config` | object | yes |  |
| `data.config.bands` | ListOfferRulesItemConfigBands[] | yes |  |
| `data.config.basis` | string | yes | One of: `current` \| `original`. |
| `data.config.exclusions` | object | yes |  |
| `data.config.delayMinutes` | number | yes |  |
| `data.config.followUps` | CreateOfferRuleRequestConfigFollowUps[] | yes |  |
| `data.config.shippingFree` | boolean | yes | Likers only: discounted shipping on the offer, where the platform lets the seller cover it. |
| `data.workflowId` | string | yes |  |
| `data.storefrontId` | string | no |  |
| `data.lastRunAt` | string | no |  |
| `data.runCount` | number | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "id": "string",
      "platform": "string",
      "mode": "watchers",
      "name": "string",
      "active": true,
      "config": {
        "bands": [
          {
            "fromCents": 0,
            "toCents": 0,
            "discountPercent": 0
          }
        ],
        "basis": "current",
        "exclusions": {
          "conditions": [
            "new"
          ],
          "categories": [
            "string"
          ],
          "labels": [
            "string"
          ],
          "listedWithinHours": 0,
          "skuContains": [
            "string"
          ],
          "titleContains": [
            "string"
          ]
        },
        "delayMinutes": 0,
        "followUps": [
          {
            "afterHours": 0,
            "extraPercent": 0
          }
        ],
        "shippingFree": true
      },
      "workflowId": "string",
      "storefrontId": "string",
      "lastRunAt": "string",
      "runCount": 0,
      "createdAt": "string",
      "updatedAt": "string"
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/offer-rules" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/offer-rules', {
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
    "https://crossly.net/api/v1/offer-rules",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/offer-rules", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/offer-rules');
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

uri = URI('https://crossly.net/api/v1/offer-rules')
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
    .uri(URI.create("https://crossly.net/api/v1/offer-rules"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listofferrules](https://crossly.net/docs/ref-listofferrules). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
