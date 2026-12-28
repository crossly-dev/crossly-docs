<!-- Synced from https://crossly.net/docs/ref-createmarketplaceadrulerun.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Run an auto-enrol rule now. dryRun=true returns the plan (create / remove / skip with the reason) and changes nothing.

> Read this page on crossly.net: **[crossly.net/docs/ref-createmarketplaceadrulerun](https://crossly.net/docs/ref-createmarketplaceadrulerun)**, the always-current version.

## Run an auto-enrol rule now. dryRun=true returns the plan (create / remove / skip with the reason) and changes nothing.

**`POST https://crossly.net/api/v1/marketplace-ads/rules/{id}/run`** — Run an auto-enrol rule now. dryRun=true returns the plan (create / remove / skip with the reason) and changes nothing.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `dryRun` | boolean | no |  |

```json
{
  "dryRun": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.dryRun` | boolean | yes |  |
| `data.summary` | object | yes |  |
| `data.summary.matched` | number | yes |  |
| `data.summary.enrolled` | number | yes |  |
| `data.summary.removed` | number | yes |  |
| `data.summary.skippedMargin` | number | yes |  |
| `data.summary.failed` | number | yes |  |
| `data.summary.error` | string | no |  |
| `data.plan` | CreateMarketplaceAdCampaignEnrolResponseDataPlan[] | yes |  |
| `data.plan.platformListingId` | string | yes |  |
| `data.plan.listingId` | string | yes |  |
| `data.plan.title` | string | no |  |
| `data.plan.change` | string | yes | One of: `remove` \| `skip` \| `unchanged` \| `create` \| `edit`. |
| `data.plan.fromRatePct` | number | no | The rate it is in at now (edit / remove), percent. |
| `data.plan.ratePct` | number | no | The rate it would get (create / edit), percent; null = the campaign's default or a program with no rate. |
| `data.plan.priceCents` | number | no |  |
| `data.plan.adFeeCents` | number | yes | The ad fee one sale at `ratePct` would cost, cents. |
| `data.plan.lowered` | boolean | no | The guard lowered the rate to what the margin allows. |
| `data.plan.reason` | string | no | One of: `no_price` \| `not_supported` \| `below_floor` \| `other_campaign`. |
| `data.plan.maxRatePct` | number | no | below_floor: the highest rate that would clear the floor (null = none does). |
| `data.plan.floorCents` | number | no |  |

```json
{
  "data": {
    "dryRun": true,
    "summary": {
      "matched": 0,
      "enrolled": 0,
      "removed": 0,
      "skippedMargin": 0,
      "failed": 0,
      "error": "string"
    },
    "plan": [
      {
        "platformListingId": "string",
        "listingId": "string",
        "title": "string",
        "change": "remove",
        "fromRatePct": 0,
        "ratePct": 0,
        "priceCents": 0,
        "adFeeCents": 0,
        "lowered": true,
        "reason": "no_price",
        "maxRatePct": 0,
        "floorCents": 0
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
curl -X POST "https://crossly.net/api/v1/marketplace-ads/rules/{id}/run" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"dryRun":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/marketplace-ads/rules/{id}/run', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"dryRun":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/marketplace-ads/rules/{id}/run",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"dryRun": True},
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
	"strings"
)

func main() {
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/marketplace-ads/rules/{id}/run", strings.NewReader(`{"dryRun":true}`))
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
	req.Header.Set("Content-Type", "application/json")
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/marketplace-ads/rules/{id}/run');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"dryRun":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/marketplace-ads/rules/{id}/run')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"dryRun":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/marketplace-ads/rules/{id}/run"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"dryRun\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createmarketplaceadrulerun](https://crossly.net/docs/ref-createmarketplaceadrulerun). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
