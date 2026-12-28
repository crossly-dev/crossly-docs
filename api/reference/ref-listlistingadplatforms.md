<!-- Synced from https://crossly.net/docs/ref-listlistingadplatforms.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The ads registry: each marketplace that sells promotion, its programs (kind, scope, campaign and listing fields), which verbs are wired / need a capture / are unsupported, and whether you are connected there.

> Read this page on crossly.net: **[crossly.net/docs/ref-listlistingadplatforms](https://crossly.net/docs/ref-listlistingadplatforms)**, the always-current version.

## The ads registry: each marketplace that sells promotion, its programs (kind, scope, campaign and listing fields), which verbs are wired / need a capture / are unsupported, and whether you are connected there.

**`GET https://crossly.net/api/v1/listing-ads/platforms`** — The ads registry: each marketplace that sells promotion, its programs (kind, scope, campaign and listing fields), which verbs are wired / need a capture / are unsupported, and whether you are connected there.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListListingAdPlatformsItem[] | yes | The rows. |
| `data.platform` | string | yes |  |
| `data.connected` | boolean | yes |  |
| `data.supported` | boolean | yes |  |
| `data.track` | string | yes | `native` = Crossly's own engine (/api/sponsored-ads), never the dispatcher. One of: `cookie` \| `api` \| `native`. |
| `data.programs` | ListListingAdPlatformsItemPrograms[] | yes |  |
| `data.programs.kind` | string | yes | One of: `none` \| `bump` \| `boost` \| `promoted_listing_rate` \| `cpc_campaign`. |
| `data.programs.label` | string | yes |  |
| `data.programs.scope` | string | yes | `listing` = each listing is added on its own; `shop` = one shop-wide program the seller turns on (Poshmark Recurring Boost). One of: `listing` \| `shop`. |
| `data.programs.fundingModel` | string | yes | How the marketplace charges: a % of the sale, per click, a flat boost or a paid bump. One of: `bump` \| `boost` \| `cps` \| `cpc`. |
| `data.programs.campaignFields` | object[] | yes |  |
| `data.programs.listingFields` | object[] | yes |  |
| `data.verbs` | object | yes |  |
| `data.verbs.listAdCampaigns` | string | yes | One of: `unsupported` \| `wired` \| `needs_har`. |
| `data.verbs.createAdCampaign` | string | yes | One of: `unsupported` \| `wired` \| `needs_har`. |
| `data.verbs.addToCampaign` | string | yes | One of: `unsupported` \| `wired` \| `needs_har`. |
| `data.verbs.removeFromCampaign` | string | yes | One of: `unsupported` \| `wired` \| `needs_har`. |
| `data.verbs.setAdRate` | string | yes | One of: `unsupported` \| `wired` \| `needs_har`. |
| `data.verbs.getAdStatus` | string | yes | One of: `unsupported` \| `wired` \| `needs_har`. |
| `data.uxPath` | string | no | Where the seller manages it on the marketplace itself, shown beside "coming soon". |
| `data.note` | string | no |  |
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
      "platform": "string",
      "connected": true,
      "supported": true,
      "track": "cookie",
      "programs": [
        {
          "kind": "none",
          "label": "string",
          "scope": "listing",
          "fundingModel": "bump",
          "campaignFields": [
            {}
          ],
          "listingFields": [
            {}
          ]
        }
      ],
      "verbs": {
        "listAdCampaigns": "unsupported",
        "createAdCampaign": "unsupported",
        "addToCampaign": "unsupported",
        "removeFromCampaign": "unsupported",
        "setAdRate": "unsupported",
        "getAdStatus": "unsupported"
      },
      "uxPath": "string",
      "note": "string"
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
curl -X GET "https://crossly.net/api/v1/listing-ads/platforms" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listing-ads/platforms', {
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
    "https://crossly.net/api/v1/listing-ads/platforms",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/listing-ads/platforms", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listing-ads/platforms');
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

uri = URI('https://crossly.net/api/v1/listing-ads/platforms')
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
    .uri(URI.create("https://crossly.net/api/v1/listing-ads/platforms"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listlistingadplatforms](https://crossly.net/docs/ref-listlistingadplatforms). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
