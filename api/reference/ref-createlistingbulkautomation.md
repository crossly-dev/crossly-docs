<!-- Synced from https://crossly.net/docs/ref-createlistingbulkautomation.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Run a one-click bulk automation (offers, share, relist, price drop) on a selection.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingbulkautomation](https://crossly.net/docs/ref-createlistingbulkautomation)**, the always-current version.

## Run a one-click bulk automation (offers, share, relist, price drop) on a selection.

**`POST https://crossly.net/api/v1/listings/bulk-automation`** — Run a one-click bulk automation (offers, share, relist, price drop) on a selection.

Body `{ verb, listingIds, params, filters? }`. `verb`: `offer_likers` (params `{ percent | amountCents, base?: "current" | "original", shippingDiscount?, message?, platforms? }`: a private offer to likers, and to eBay watchers; each marketplace's minimum discount, cooldown and per-listing count apply, and no offer goes below the seller's offer floor or break-even), `share` (`{ platforms? }`), `relist` (`{ platforms?, minAgeDays? }`) or `price_drop` (`{ percent | amountCents, floorCents?, platforms? }`). Up to 500 listings. Each listing comes back with `eligible`, the `platforms` it runs on and why any copy was `skipped`; `skippedWhy` counts the reasons. Starts one workflow run per kind of step (listed in `runs`, visible in the seller's Automation run history); the automation guardrails and plan limits apply to every step.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.runs` | CreateListingBulkAutomationResponseDataRuns[] | yes |  |
| `data.runs.runId` | string | yes |  |
| `data.runs.workflowId` | string | yes |  |
| `data.runs.items` | number | yes |  |
| `data.verb` | string | yes | One of: `share` \| `relist` \| `bump` \| `price_drop` \| `offer_likers` \| `share_party` \| `follow_back` \| `like_back`. |
| `data.eligible` | number | yes |  |
| `data.skipped` | number | yes |  |
| `data.skippedWhy` | CreateListingBulkAutomationResponseDataSkippedWhy[] | yes | Each reason a whole listing was left out, with how many: the "M skipped: why" line. |
| `data.skippedWhy.reason` | string | yes |  |
| `data.skippedWhy.count` | number | yes |  |
| `data.rows` | CreateListingBulkAutomationResponseDataRows[] | yes |  |
| `data.rows.listingId` | string | yes |  |
| `data.rows.title` | string | no |  |
| `data.rows.eligible` | boolean | yes | At least one marketplace copy will be acted on. |
| `data.rows.platforms` | string[] | yes | The marketplaces it runs on. |
| `data.rows.skipped` | object[] | yes | Why a copy (or the whole listing) is left out. |
| `data.rows.percentOff` | number | no | offer_likers: the discount sent, in percent off the price now. |
| `data.rows.priceCents` | number | no | offer_likers: the offer price; price_drop: the new price (cents, on the listing's own price). |

```json
{
  "data": {
    "runs": [
      {
        "runId": "string",
        "workflowId": "string",
        "items": 0
      }
    ],
    "verb": "share",
    "eligible": 0,
    "skipped": 0,
    "skippedWhy": [
      {
        "reason": "string",
        "count": 0
      }
    ],
    "rows": [
      {
        "listingId": "string",
        "title": "string",
        "eligible": true,
        "platforms": [
          "string"
        ],
        "skipped": [
          {}
        ],
        "percentOff": 0,
        "priceCents": 0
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
curl -X POST "https://crossly.net/api/v1/listings/bulk-automation" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/bulk-automation', {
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
    "https://crossly.net/api/v1/listings/bulk-automation",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/bulk-automation", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/bulk-automation');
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

uri = URI('https://crossly.net/api/v1/listings/bulk-automation')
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
    .uri(URI.create("https://crossly.net/api/v1/listings/bulk-automation"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingbulkautomation](https://crossly.net/docs/ref-createlistingbulkautomation). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
