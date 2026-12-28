<!-- Synced from https://crossly.net/docs/ref-updateofferrule.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change offer rules (name, the whole config) or turn them on / off with `active`.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateofferrule](https://crossly.net/docs/ref-updateofferrule)**, the always-current version.

## Change offer rules (name, the whole config) or turn them on / off with `active`.

**`PATCH https://crossly.net/api/v1/offer-rules/{id}`** — Change offer rules (name, the whole config) or turn them on / off with `active`.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | no |  |
| `config` | object | no |  |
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
| `active` | boolean | no |  |

```json
{
  "name": "string",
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
  "active": true
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/offer-rules`.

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
curl -X PATCH "https://crossly.net/api/v1/offer-rules/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","config":{"bands":[{"fromCents":0,"toCents":0,"discountPercent":0}],"basis":"current","exclusions":{"conditions":["new"],"categories":["string"],"labels":["string"],"listedWithinHours":0,"skuContains":["string"],"titleContains":["string"]},"delayMinutes":0,"followUps":[{"afterHours":0,"extraPercent":0}],"shippingFree":true},"active":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/offer-rules/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","config":{"bands":[{"fromCents":0,"toCents":0,"discountPercent":0}],"basis":"current","exclusions":{"conditions":["new"],"categories":["string"],"labels":["string"],"listedWithinHours":0,"skuContains":["string"],"titleContains":["string"]},"delayMinutes":0,"followUps":[{"afterHours":0,"extraPercent":0}],"shippingFree":true},"active":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/offer-rules/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "config": {"bands": [{"fromCents": 0, "toCents": 0, "discountPercent": 0}], "basis": "current", "exclusions": {"conditions": ["new"], "categories": ["string"], "labels": ["string"], "listedWithinHours": 0, "skuContains": ["string"], "titleContains": ["string"]}, "delayMinutes": 0, "followUps": [{"afterHours": 0, "extraPercent": 0}], "shippingFree": True}, "active": True},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/offer-rules/{id}", strings.NewReader(`{"name":"string","config":{"bands":[{"fromCents":0,"toCents":0,"discountPercent":0}],"basis":"current","exclusions":{"conditions":["new"],"categories":["string"],"labels":["string"],"listedWithinHours":0,"skuContains":["string"],"titleContains":["string"]},"delayMinutes":0,"followUps":[{"afterHours":0,"extraPercent":0}],"shippingFree":true},"active":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/offer-rules/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","config":{"bands":[{"fromCents":0,"toCents":0,"discountPercent":0}],"basis":"current","exclusions":{"conditions":["new"],"categories":["string"],"labels":["string"],"listedWithinHours":0,"skuContains":["string"],"titleContains":["string"]},"delayMinutes":0,"followUps":[{"afterHours":0,"extraPercent":0}],"shippingFree":true},"active":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/offer-rules/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","config":{"bands":[{"fromCents":0,"toCents":0,"discountPercent":0}],"basis":"current","exclusions":{"conditions":["new"],"categories":["string"],"labels":["string"],"listedWithinHours":0,"skuContains":["string"],"titleContains":["string"]},"delayMinutes":0,"followUps":[{"afterHours":0,"extraPercent":0}],"shippingFree":true},"active":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/offer-rules/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"name\":\"string\",\"config\":{\"bands\":[{\"fromCents\":0,\"toCents\":0,\"discountPercent\":0}],\"basis\":\"current\",\"exclusions\":{\"conditions\":[\"new\"],\"categories\":[\"string\"],\"labels\":[\"string\"],\"listedWithinHours\":0,\"skuContains\":[\"string\"],\"titleContains\":[\"string\"]},\"delayMinutes\":0,\"followUps\":[{\"afterHours\":0,\"extraPercent\":0}],\"shippingFree\":true},\"active\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateofferrule](https://crossly.net/docs/ref-updateofferrule). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
