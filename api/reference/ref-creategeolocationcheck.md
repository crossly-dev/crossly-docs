<!-- Synced from https://crossly.net/docs/ref-creategeolocationcheck.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Check whether a shipping policy ships to an address.

> Read this page on crossly.net: **[crossly.net/docs/ref-creategeolocationcheck](https://crossly.net/docs/ref-creategeolocationcheck)**, the always-current version.

## Check whether a shipping policy ships to an address.

**`POST https://crossly.net/api/v1/geo/location-check`** — Check whether a shipping policy ships to an address.

Pass an unsaved `policy` draft or a `presetId` (neither = your default shipping policy), an `address`, and optionally `consolidateVia` (a ship-together hub). Returns `ships`, and when it does not: `reason`, `stage` (buyer | hub), `message` and the deciding `rule`. `partial` means a fuller address (state, ZIP) could change the answer. A draft that is not a valid shipping policy is a 422; a presetId that is not yours is a 404.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `address` | object | yes |  |
| `address.country` | string | yes |  |
| `address.state` | string | no |  |
| `address.zip` | string | no |  |
| `address.street1` | string | no |  |
| `address.street2` | string | no |  |
| `presetId` | string | no |  |
| `policy` | object | no |  |
| `consolidateVia` | object | no |  |
| `consolidateVia.country` | string | yes |  |
| `consolidateVia.state` | string | no |  |
| `consolidateVia.zip` | string | no |  |
| `consolidateVia.street1` | string | no |  |
| `consolidateVia.street2` | string | no |  |

```json
{
  "address": {
    "country": "string",
    "state": "string",
    "zip": "string",
    "street1": "string",
    "street2": "string"
  },
  "presetId": "string",
  "policy": {},
  "consolidateVia": {
    "country": "string",
    "state": "string",
    "zip": "string",
    "street1": "string",
    "street2": "string"
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `ships` | boolean | yes |  |
| `reason` | string | no | One of: `embargoed` \| `listing_restricted` \| `not_offered` \| `excluded` \| `not_in_ship_to` \| `excluded_location` \| `outside_ship_area` \| `postal_required`. |
| `stage` | string | no | Which address decided a refusal: the buyer's, or the ship-together hub. One of: `buyer` \| `hub`. |
| `message` | string | no |  |
| `rule` | object | no |  |
| `rule.kind` | string | yes |  |
| `rule.country` | string | no |  |
| `rule.state` | string | no |  |
| `rule.group` | string | no | One of: `US_AK_HI` \| `US_TERRITORIES` \| `US_MILITARY` \| `US_CONTIGUOUS`. |
| `rule.level` | string | no | One of: `csa` \| `cbsa`. |
| `rule.code` | string | no |  |
| `rule.label` | string | no |  |
| `rule.match` | string | no |  |
| `rule.value` | string | no |  |
| `rule.from` | string | no |  |
| `rule.to` | string | no |  |
| `rule.class` | string | no |  |
| `partial` | boolean | yes | The answer could change once a fuller address (state, ZIP) is known. |
| `metroUnmapped` | boolean | no | An include metro rule could not see this ZIP (it is not mapped to any metro). |
| `facts` | object | yes | The buyer address as the rules saw it. |
| `facts.country` | string | yes |  |
| `facts.state` | string | no |  |
| `facts.territory` | string | no |  |
| `facts.postalCompact` | string | no |  |
| `facts.zip5` | string | no |  |
| `facts.cbsa` | string | no |  |
| `facts.csa` | string | no |  |
| `facts.metroStatus` | string | yes | One of: `known` \| `unmapped` \| `no_zip`. |
| `facts.isPoBox` | boolean | yes |  |
| `facts.complete` | boolean | yes | A full address, including a postal code where the country has one. |
| `hubFacts` | object | no | The hub as the rules saw it, when consolidating. |
| `hubFacts.country` | string | yes |  |
| `hubFacts.state` | string | no |  |
| `hubFacts.territory` | string | no |  |
| `hubFacts.postalCompact` | string | no |  |
| `hubFacts.zip5` | string | no |  |
| `hubFacts.cbsa` | string | no |  |
| `hubFacts.csa` | string | no |  |
| `hubFacts.metroStatus` | string | yes | One of: `known` \| `unmapped` \| `no_zip`. |
| `hubFacts.isPoBox` | boolean | yes |  |
| `hubFacts.complete` | boolean | yes | A full address, including a postal code where the country has one. |
| `services` | CreateGeoLocationCheckResponseServices[] | yes | What the buyer could pick; empty when the policy does not ship there. |
| `services.id` | string | yes |  |
| `services.name` | string | yes |  |
| `services.costType` | string | yes | One of: `free` \| `flat` \| `calculated`. |
| `services.flatRateCents` | number | no |  |
| `services.additionalItemCents` | number | no |  |
| `services.minDays` | number | no | Transit business days (handling time is added separately). |
| `services.maxDays` | number | no |  |
| `services.speed` | string | no | One of: `standard` \| `expedited` \| `overnight`. |
| `services.carrierService` | string | no | Buyer pays: calculated at checkout (shared policies/calculated-shipping.ts). The Shippo servicelevel token this service buys: its price is that live label rate for the parcel, plus `handlingFeeCents` once per shipment. Never stored on a policy; domesticServices derives it from `domestic.calculated`. |
| `services.handlingFeeCents` | number | no |  |
| `policySource` | string | yes | Where the policy came from: the draft, a preset, or the seller's default. One of: `default` \| `draft` \| `preset`. |

```json
{
  "ships": true,
  "reason": "embargoed",
  "stage": "buyer",
  "message": "string",
  "rule": {
    "kind": "string",
    "country": "string",
    "state": "string",
    "group": "US_AK_HI",
    "level": "csa",
    "code": "string",
    "label": "string",
    "match": "string",
    "value": "string",
    "from": "string",
    "to": "string",
    "class": "string"
  },
  "partial": true,
  "metroUnmapped": true,
  "facts": {
    "country": "string",
    "state": "string",
    "territory": "string",
    "postalCompact": "string",
    "zip5": "string",
    "cbsa": "string",
    "csa": "string",
    "metroStatus": "known",
    "isPoBox": true,
    "complete": true
  },
  "hubFacts": {
    "country": "string",
    "state": "string",
    "territory": "string",
    "postalCompact": "string",
    "zip5": "string",
    "cbsa": "string",
    "csa": "string",
    "metroStatus": "known",
    "isPoBox": true,
    "complete": true
  },
  "services": [
    {
      "id": "string",
      "name": "string",
      "costType": "free",
      "flatRateCents": 0,
      "additionalItemCents": 0,
      "minDays": 0,
      "maxDays": 0,
      "speed": "standard",
      "carrierService": "string",
      "handlingFeeCents": 0
    }
  ],
  "policySource": "default"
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
curl -X POST "https://crossly.net/api/v1/geo/location-check" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"address":{"country":"string","state":"string","zip":"string","street1":"string","street2":"string"},"presetId":"string","policy":{},"consolidateVia":{"country":"string","state":"string","zip":"string","street1":"string","street2":"string"}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/geo/location-check', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"address":{"country":"string","state":"string","zip":"string","street1":"string","street2":"string"},"presetId":"string","policy":{},"consolidateVia":{"country":"string","state":"string","zip":"string","street1":"string","street2":"string"}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/geo/location-check",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"address": {"country": "string", "state": "string", "zip": "string", "street1": "string", "street2": "string"}, "presetId": "string", "policy": {}, "consolidateVia": {"country": "string", "state": "string", "zip": "string", "street1": "string", "street2": "string"}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/geo/location-check", strings.NewReader(`{"address":{"country":"string","state":"string","zip":"string","street1":"string","street2":"string"},"presetId":"string","policy":{},"consolidateVia":{"country":"string","state":"string","zip":"string","street1":"string","street2":"string"}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/geo/location-check');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"address":{"country":"string","state":"string","zip":"string","street1":"string","street2":"string"},"presetId":"string","policy":{},"consolidateVia":{"country":"string","state":"string","zip":"string","street1":"string","street2":"string"}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/geo/location-check')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"address":{"country":"string","state":"string","zip":"string","street1":"string","street2":"string"},"presetId":"string","policy":{},"consolidateVia":{"country":"string","state":"string","zip":"string","street1":"string","street2":"string"}}'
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
    .uri(URI.create("https://crossly.net/api/v1/geo/location-check"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"address\":{\"country\":\"string\",\"state\":\"string\",\"zip\":\"string\",\"street1\":\"string\",\"street2\":\"string\"},\"presetId\":\"string\",\"policy\":{},\"consolidateVia\":{\"country\":\"string\",\"state\":\"string\",\"zip\":\"string\",\"street1\":\"string\",\"street2\":\"string\"}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-creategeolocationcheck](https://crossly.net/docs/ref-creategeolocationcheck). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
