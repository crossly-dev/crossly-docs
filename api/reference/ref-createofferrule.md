<!-- Synced from https://crossly.net/docs/ref-createofferrule.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Make offer rules for a marketplace.

> Read this page on crossly.net: **[crossly.net/docs/ref-createofferrule](https://crossly.net/docs/ref-createofferrule)**, the always-current version.

## Make offer rules for a marketplace.

**`POST https://crossly.net/api/v1/offer-rules`** — Make offer rules for a marketplace.

Bands are price ranges in cents (`toCents` exclusive, null = unlimited on the last band) with a discount each; `basis` "original" prices the band and the offer off the listing's first recorded price. Every offer respects the seller's offer floor. 400 with the reason when bands overlap, a follow-up comes sooner than the marketplace allows or the total discount is too deep; 409 `offer_rule_set_exists` when the marketplace already has rules in this store; 402 at the plan's automation limit.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `platform` | string | yes |  |
| `config` | object | yes |  |
| `config.bands` | CreateOfferRuleRequestConfigBands[] | yes |  |
| `config.bands.fromCents` | number | yes |  |
| `config.bands.toCents` | number | yes | Exclusive; null = no upper bound (only the last band). |
| `config.bands.discountPercent` | number | yes |  |
| `config.basis` | string | no | One of: `current` \| `original`. |
| `config.exclusions` | object | no |  |
| `config.exclusions.conditions` | CreateOfferRuleRequestConfigExclusionsConditionsItem[] | no |  |
| `config.exclusions.categories` | string[] | no | Category names (the listing's categoryName), case-insensitive. |
| `config.exclusions.labels` | string[] | no | Item labels, case-insensitive. |
| `config.exclusions.listedWithinHours` | number | no | Never offer on a listing that went live less than this many hours ago. |
| `config.exclusions.skuContains` | string[] | no |  |
| `config.exclusions.titleContains` | string[] | no |  |
| `config.delayMinutes` | number | no |  |
| `config.followUps` | CreateOfferRuleRequestConfigFollowUps[] | no |  |
| `config.followUps.afterHours` | number | yes |  |
| `config.followUps.extraPercent` | number | yes |  |
| `config.shippingFree` | boolean | no | Likers only: discounted shipping on the offer, where the platform lets the seller cover it. |
| `name` | string | no |  |
| `active` | boolean | no |  |

```json
{
  "platform": "string",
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
  "name": "string",
  "active": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.platform` | string | yes |  |
| `data.mode` | string | yes | One of: `watchers` \| `likers`. |
| `data.name` | string | yes |  |
| `data.active` | boolean | yes | The workflow's own `active` flag. |
| `data.config` | object | yes |  |
| `data.config.bands` | object[] | yes |  |
| `data.config.basis` | string | yes | One of: `current` \| `original`. |
| `data.config.exclusions` | object | yes |  |
| `data.config.delayMinutes` | number | yes |  |
| `data.config.followUps` | object[] | yes |  |
| `data.config.shippingFree` | boolean | yes | Likers only: discounted shipping on the offer, where the platform lets the seller cover it. |
| `data.workflowId` | string | yes |  |
| `data.storefrontId` | string | no |  |
| `data.lastRunAt` | string | no |  |
| `data.runCount` | number | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "platform": "string",
    "mode": "watchers",
    "name": "string",
    "active": true,
    "config": {
      "bands": [
        {}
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
        {}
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
curl -X POST "https://crossly.net/api/v1/offer-rules" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"platform":"string","config":{"bands":[{"fromCents":0,"toCents":0,"discountPercent":0}],"basis":"current","exclusions":{"conditions":["new"],"categories":["string"],"labels":["string"],"listedWithinHours":0,"skuContains":["string"],"titleContains":["string"]},"delayMinutes":0,"followUps":[{"afterHours":0,"extraPercent":0}],"shippingFree":true},"name":"string","active":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/offer-rules', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"platform":"string","config":{"bands":[{"fromCents":0,"toCents":0,"discountPercent":0}],"basis":"current","exclusions":{"conditions":["new"],"categories":["string"],"labels":["string"],"listedWithinHours":0,"skuContains":["string"],"titleContains":["string"]},"delayMinutes":0,"followUps":[{"afterHours":0,"extraPercent":0}],"shippingFree":true},"name":"string","active":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/offer-rules",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"platform": "string", "config": {"bands": [{"fromCents": 0, "toCents": 0, "discountPercent": 0}], "basis": "current", "exclusions": {"conditions": ["new"], "categories": ["string"], "labels": ["string"], "listedWithinHours": 0, "skuContains": ["string"], "titleContains": ["string"]}, "delayMinutes": 0, "followUps": [{"afterHours": 0, "extraPercent": 0}], "shippingFree": True}, "name": "string", "active": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/offer-rules", strings.NewReader(`{"platform":"string","config":{"bands":[{"fromCents":0,"toCents":0,"discountPercent":0}],"basis":"current","exclusions":{"conditions":["new"],"categories":["string"],"labels":["string"],"listedWithinHours":0,"skuContains":["string"],"titleContains":["string"]},"delayMinutes":0,"followUps":[{"afterHours":0,"extraPercent":0}],"shippingFree":true},"name":"string","active":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/offer-rules');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"platform":"string","config":{"bands":[{"fromCents":0,"toCents":0,"discountPercent":0}],"basis":"current","exclusions":{"conditions":["new"],"categories":["string"],"labels":["string"],"listedWithinHours":0,"skuContains":["string"],"titleContains":["string"]},"delayMinutes":0,"followUps":[{"afterHours":0,"extraPercent":0}],"shippingFree":true},"name":"string","active":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/offer-rules')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"platform":"string","config":{"bands":[{"fromCents":0,"toCents":0,"discountPercent":0}],"basis":"current","exclusions":{"conditions":["new"],"categories":["string"],"labels":["string"],"listedWithinHours":0,"skuContains":["string"],"titleContains":["string"]},"delayMinutes":0,"followUps":[{"afterHours":0,"extraPercent":0}],"shippingFree":true},"name":"string","active":true}'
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
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"platform\":\"string\",\"config\":{\"bands\":[{\"fromCents\":0,\"toCents\":0,\"discountPercent\":0}],\"basis\":\"current\",\"exclusions\":{\"conditions\":[\"new\"],\"categories\":[\"string\"],\"labels\":[\"string\"],\"listedWithinHours\":0,\"skuContains\":[\"string\"],\"titleContains\":[\"string\"]},\"delayMinutes\":0,\"followUps\":[{\"afterHours\":0,\"extraPercent\":0}],\"shippingFree\":true},\"name\":\"string\",\"active\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createofferrule](https://crossly.net/docs/ref-createofferrule). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
