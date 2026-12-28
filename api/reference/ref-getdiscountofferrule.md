<!-- Synced from https://crossly.net/docs/ref-getdiscountofferrule.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your "send offers to interested buyers" rules: price bands, exclusions, per-marketplace switches and minimums, follow-ups.

> Read this page on crossly.net: **[crossly.net/docs/ref-getdiscountofferrule](https://crossly.net/docs/ref-getdiscountofferrule)**, the always-current version.

## Your "send offers to interested buyers" rules: price bands, exclusions, per-marketplace switches and minimums, follow-ups.

**`GET https://crossly.net/api/v1/discounts/offer-rules`** — Your "send offers to interested buyers" rules: price bands, exclusions, per-marketplace switches and minimums, follow-ups.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.rules` | object | yes |  |
| `data.rules.bands` | GetDiscountOfferRuleResponseDataRulesBands[] | yes |  |
| `data.rules.exclusions` | object | yes |  |
| `data.rules.platforms` | GetDiscountOfferRuleResponseDataRulesPlatforms[] | yes |  |
| `data.rules.followUps` | GetDiscountOfferRuleResponseDataRulesFollowUps[] | yes |  |
| `data.rules.minInterested` | number | yes | Send once a listing has this many likes (watchers on watcher marketplaces). |
| `data.workflows` | GetDiscountOfferRuleResponseDataWorkflows[] | yes | One row per marketplace: whether its workflow runs, and which workflow it is (null = never saved). |
| `data.workflows.platform` | string | yes | One of: `ebay` \| `crossly` \| `poshmark` \| `mercari` \| `depop` \| `grailed` \| `vestiaire`. |
| `data.workflows.workflowId` | string | no |  |
| `data.workflows.active` | boolean | yes |  |
| `data.updatedAt` | string | no |  |

```json
{
  "data": {
    "rules": {
      "bands": [
        {
          "minCents": 0,
          "maxCents": 0,
          "percentOff": 0
        }
      ],
      "exclusions": {
        "nwt": true,
        "categories": [
          "string"
        ],
        "listedUnderHours": 0,
        "labels": [
          "string"
        ],
        "skus": [
          "string"
        ]
      },
      "platforms": [
        {
          "platform": "ebay",
          "enabled": true,
          "minPercent": 0
        }
      ],
      "followUps": [
        {
          "afterDays": 0,
          "extraPercent": 0
        }
      ],
      "minInterested": 0
    },
    "workflows": [
      {
        "platform": "ebay",
        "workflowId": "string",
        "active": true
      }
    ],
    "updatedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/discounts/offer-rules" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/discounts/offer-rules', {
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
    "https://crossly.net/api/v1/discounts/offer-rules",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/discounts/offer-rules", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/discounts/offer-rules');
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

uri = URI('https://crossly.net/api/v1/discounts/offer-rules')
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
    .uri(URI.create("https://crossly.net/api/v1/discounts/offer-rules"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getdiscountofferrule](https://crossly.net/docs/ref-getdiscountofferrule). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
