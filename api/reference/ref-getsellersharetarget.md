<!-- Synced from https://crossly.net/docs/ref-getsellersharetarget.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What a public seller profile can be shared as: its shown stats and earned milestones, each with its share page and card image.

> Read this page on crossly.net: **[crossly.net/docs/ref-getsellersharetarget](https://crossly.net/docs/ref-getsellersharetarget)**, the always-current version.

## What a public seller profile can be shared as: its shown stats and earned milestones, each with its share page and card image.

**`GET https://crossly.net/api/v1/sellers/{handle}/share-targets`** — What a public seller profile can be shared as: its shown stats and earned milestones, each with its share page and card image.

Only what the seller shows publicly. `text` is the public display text ("$100k+"); a rounded or tier stat never carries its real number. `verified` is true only when the number comes from sales Crossly recorded through connected marketplaces. A private or unknown profile is a 404.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `handle` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.handle` | string | yes |  |
| `data.profile` | object | yes |  |
| `data.profile.pageUrl` | string | yes |  |
| `data.profile.imageUrl` | string | yes |  |
| `data.stats` | GetSellerShareTargetResponseDataStats[] | yes |  |
| `data.stats.pageUrl` | string | yes |  |
| `data.stats.imageUrl` | string | yes |  |
| `data.stats.key` | string | yes | One of: `orders` \| `net_profit` \| `rating` \| `gmv` \| `items_sold` \| `avg_sale_price` \| `best_sale` \| `best_month` \| `sell_through_rate` \| `median_days_to_sale` \| `repeat_buyers` \| `repeat_buyer_rate` \| `feedback_count` \| `top_categories` \| `top_brands` \| `platform_split` \| `marketplaces` \| `sales_streak_current` \| `sales_streak_longest` \| `active_listings` \| `vault_value` \| `vault_items` \| `graded_items` \| `wholesale_gmv` \| `countries_shipped` \| `followers` \| `response_time` \| `member_since` \| `years_selling`. |
| `data.stats.text` | string | yes | Public display text ("$100k+"). |
| `data.stats.verified` | boolean | yes |  |
| `data.stats.label` | string | no |  |
| `data.milestones` | GetSellerShareTargetResponseDataMilestones[] | yes |  |
| `data.milestones.pageUrl` | string | yes |  |
| `data.milestones.imageUrl` | string | yes |  |
| `data.milestones.key` | string | yes |  |
| `data.milestones.label` | string | yes |  |
| `data.milestones.tier` | string | yes |  |
| `data.milestones.achievedAt` | string | yes |  |
| `data.milestones.verified` | boolean | yes |  |

```json
{
  "data": {
    "handle": "string",
    "profile": {
      "pageUrl": "string",
      "imageUrl": "string"
    },
    "stats": [
      {
        "pageUrl": "string",
        "imageUrl": "string",
        "key": "orders",
        "text": "string",
        "verified": true,
        "label": "string"
      }
    ],
    "milestones": [
      {
        "pageUrl": "string",
        "imageUrl": "string",
        "key": "string",
        "label": "string",
        "tier": "string",
        "achievedAt": "string",
        "verified": true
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
curl -X GET "https://crossly.net/api/v1/sellers/{handle}/share-targets" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/sellers/{handle}/share-targets', {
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
    "https://crossly.net/api/v1/sellers/{handle}/share-targets",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/sellers/{handle}/share-targets", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/sellers/{handle}/share-targets');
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

uri = URI('https://crossly.net/api/v1/sellers/{handle}/share-targets')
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
    .uri(URI.create("https://crossly.net/api/v1/sellers/{handle}/share-targets"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getsellersharetarget](https://crossly.net/docs/ref-getsellersharetarget). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
