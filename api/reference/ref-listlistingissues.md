<!-- Synced from https://crossly.net/docs/ref-listlistingissues.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# List listing issues: what needs attention across the inventory, each with a one-click fix.

> Read this page on crossly.net: **[crossly.net/docs/ref-listlistingissues](https://crossly.net/docs/ref-listlistingissues)**, the always-current version.

## List listing issues: what needs attention across the inventory, each with a one-click fix.

**`GET https://crossly.net/api/v1/listings/issues`** — List listing issues: what needs attention across the inventory, each with a one-click fix.

Open (not dismissed) issues, most severe first. Each: `key`, `type` (one of sold_but_live, partially_delisted, qty_mismatch, price_drift, missing_sku, publish_failed, stale_sync, unlinked_live, platform_hidden, ebay_multi_variation), `severity`, `listingId`, `listingTitle`, `platform`, `accountSlot`, `reason`, `fix` ({ verb, label }), and for qty_mismatch `listedQuantity` / `expectedQuantity`, for price_drift `listedPrice` / `suggestedPrice` / `currency`. `meta.counts` holds the open issues per type whatever `type` filter is on. Fix one with POST /api/v1/listings/issues/:key/fix, set one aside with POST /api/v1/listings/issues/:key/dismiss.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `type` | query | string | no |  |
| `listingId` | query | string | no | Only this listing's issues. |
| `page` | query | integer | no |  |
| `limit` | query | integer | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListListingIssuesItem[] | yes | The rows. |
| `data.key` | string | yes |  |
| `data.type` | string | yes | One of: `sold_but_live` \| `partially_delisted` \| `qty_mismatch` \| `price_drift` \| `missing_sku` \| `publish_failed` \| `stale_sync` \| `unlinked_live` \| `platform_hidden` \| `ebay_multi_variation`. |
| `data.severity` | string | yes | One of: `warning` \| `info` \| `danger`. |
| `data.listingId` | string | yes |  |
| `data.listingTitle` | string | no |  |
| `data.listingImage` | string | no |  |
| `data.platform` | string | no | The marketplace the issue is about (null: the listing itself, e.g. missing_sku). |
| `data.accountSlot` | number | no |  |
| `data.platformListingDbId` | string | no | platform_listings.id (null for listing-level issues and publish_failed). |
| `data.platformListingUrl` | string | no |  |
| `data.reason` | string | yes | What is wrong, in the seller's words. Never a raw error. |
| `data.fix` | object | yes |  |
| `data.fix.verb` | string | yes | One of: `delist` \| `push_quantity` \| `apply_price` \| `add_sku` \| `retry_publish` \| `check_status` \| `link_inventory` \| `resolve_variations`. |
| `data.fix.label` | string | yes |  |
| `data.listedQuantity` | number | no | qty_mismatch: what the marketplace shows and what it should. |
| `data.expectedQuantity` | number | no |  |
| `data.listedPrice` | number | no | price_drift: what the marketplace shows and what the rules expect (the suggested price), in `currency`. |
| `data.suggestedPrice` | number | no |  |
| `data.currency` | string | no |  |
| `data.since` | string | no | When the condition started or was last seen, when known (ISO). |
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
      "key": "string",
      "type": "sold_but_live",
      "severity": "warning",
      "listingId": "string",
      "listingTitle": "string",
      "listingImage": "string",
      "platform": "string",
      "accountSlot": 0,
      "platformListingDbId": "string",
      "platformListingUrl": "string",
      "reason": "string",
      "fix": {
        "verb": "delist",
        "label": "string"
      },
      "listedQuantity": 0,
      "expectedQuantity": 0,
      "listedPrice": 0,
      "suggestedPrice": 0,
      "currency": "string",
      "since": "string"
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
curl -X GET "https://crossly.net/api/v1/listings/issues" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/issues', {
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
    "https://crossly.net/api/v1/listings/issues",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/listings/issues", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/issues');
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

uri = URI('https://crossly.net/api/v1/listings/issues')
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
    .uri(URI.create("https://crossly.net/api/v1/listings/issues"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listlistingissues](https://crossly.net/docs/ref-listlistingissues). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
