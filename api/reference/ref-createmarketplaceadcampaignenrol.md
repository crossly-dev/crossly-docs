<!-- Synced from https://crossly.net/docs/ref-createmarketplaceadcampaignenrol.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Add and remove listings in a marketplace campaign as one reviewed change: add / remove (Crossly platform-listing ids), ratePct, marginGuard (default on: skip a listing whose price minus the ad fee falls below its break-even floor), lowerRateToMargin, dryRun. Returns the plan (create / edit / remove / unchanged / skip) and, unless dryRun, one outcome per change.

> Read this page on crossly.net: **[crossly.net/docs/ref-createmarketplaceadcampaignenrol](https://crossly.net/docs/ref-createmarketplaceadcampaignenrol)**, the always-current version.

## Add and remove listings in a marketplace campaign as one reviewed change: add / remove (Crossly platform-listing ids), ratePct, marginGuard (default on: skip a listing whose price minus the ad fee falls below its break-even floor), lowerRateToMargin, dryRun. Returns the plan (create / edit / remove / unchanged / skip) and, unless dryRun, one outcome per change.

**`POST https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}/enrol`** — Add and remove listings in a marketplace campaign as one reviewed change: add / remove (Crossly platform-listing ids), ratePct, marginGuard (default on: skip a listing whose price minus the ad fee falls below its break-even floor), lowerRateToMargin, dryRun. Returns the plan (create / edit / remove / unchanged / skip) and, unless dryRun, one outcome per change.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `platform` | path | string | yes |  |
| `campaignId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `add` | string[] | no |  |
| `remove` | string[] | no |  |
| `ratePct` | number | no |  |
| `marginGuard` | boolean | no | Skip a listing whose price minus the ad fee falls below its break-even offer floor (default on). |
| `lowerRateToMargin` | boolean | no | With the guard: lower the rate per listing to what its margin allows instead of skipping it. |
| `dryRun` | boolean | no |  |

```json
{
  "add": [
    "string"
  ],
  "remove": [
    "string"
  ],
  "ratePct": 0,
  "marginGuard": true,
  "lowerRateToMargin": true,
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
| `data.counts` | object | yes |  |
| `data.counts.remove` | number | yes |  |
| `data.counts.skip` | number | yes |  |
| `data.counts.unchanged` | number | yes |  |
| `data.counts.create` | number | yes |  |
| `data.counts.edit` | number | yes |  |
| `data.outcomes` | CreateMarketplaceAdCampaignEnrolResponseDataOutcomes[] | yes | Applied runs only: one outcome per create / edit / remove. |
| `data.outcomes.platformListingId` | string | yes |  |
| `data.outcomes.change` | string | yes | One of: `remove` \| `create` \| `edit`. |
| `data.outcomes.ok` | boolean | yes |  |
| `data.outcomes.status` | string | no |  |
| `data.outcomes.error` | string | no |  |
| `data.failed` | number | yes |  |

```json
{
  "data": {
    "dryRun": true,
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
    ],
    "counts": {
      "remove": 0,
      "skip": 0,
      "unchanged": 0,
      "create": 0,
      "edit": 0
    },
    "outcomes": [
      {
        "platformListingId": "string",
        "change": "remove",
        "ok": true,
        "status": "string",
        "error": "string"
      }
    ],
    "failed": 0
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
curl -X POST "https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}/enrol" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"add":["string"],"remove":["string"],"ratePct":0,"marginGuard":true,"lowerRateToMargin":true,"dryRun":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}/enrol', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"add":["string"],"remove":["string"],"ratePct":0,"marginGuard":true,"lowerRateToMargin":true,"dryRun":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}/enrol",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"add": ["string"], "remove": ["string"], "ratePct": 0, "marginGuard": True, "lowerRateToMargin": True, "dryRun": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}/enrol", strings.NewReader(`{"add":["string"],"remove":["string"],"ratePct":0,"marginGuard":true,"lowerRateToMargin":true,"dryRun":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}/enrol');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"add":["string"],"remove":["string"],"ratePct":0,"marginGuard":true,"lowerRateToMargin":true,"dryRun":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}/enrol')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"add":["string"],"remove":["string"],"ratePct":0,"marginGuard":true,"lowerRateToMargin":true,"dryRun":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}/enrol"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"add\":[\"string\"],\"remove\":[\"string\"],\"ratePct\":0,\"marginGuard\":true,\"lowerRateToMargin\":true,\"dryRun\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createmarketplaceadcampaignenrol](https://crossly.net/docs/ref-createmarketplaceadcampaignenrol). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
