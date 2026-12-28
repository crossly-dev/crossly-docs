<!-- Synced from https://crossly.net/docs/ref-createfundingapply.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Apply for Crossly Funding. Decided at once on the checklist rules: approved opens your line (limit = 25% of 90 days of settled Crossly payouts), declined lists why, needs_review goes to a person.

> Read this page on crossly.net: **[crossly.net/docs/ref-createfundingapply](https://crossly.net/docs/ref-createfundingapply)**, the always-current version.

## Apply for Crossly Funding. Decided at once on the checklist rules: approved opens your line (limit = 25% of 90 days of settled Crossly payouts), declined lists why, needs_review goes to a person.

**`POST https://crossly.net/api/v1/funding/apply`** — Apply for Crossly Funding. Decided at once on the checklist rules: approved opens your line (limit = 25% of 90 days of settled Crossly payouts), declined lists why, needs_review goes to a person.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `requestedCents` | number | yes |  |
| `legalName` | string | no |  |
| `entityType` | string | no | One of: `other` \| `llc` \| `corporation` \| `partnership` \| `non_profit`. |
| `yearsOperating` | number | no |  |
| `monthlyRevenueCrosslyCents` | number | no |  |
| `monthlyRevenueOtherCents` | number | no |  |
| `uses` | CreateFundingApplyRequestUsesItem[] | no |  |
| `useBreakdown` | CreateFundingApplyRequestUseBreakdown[] | no |  |
| `useBreakdown.use` | string | yes | One of: `ads` \| `wholesale_on_crossly` \| `verified_wholesaler` \| `shipping_labels` \| `crossly_fees` \| `vault_fees`. |
| `useBreakdown.cents` | number | yes |  |
| `termDays` |  | no |  |
| `autorepayPct` | number | no |  |
| `documentFileIds` | string[] | no |  |
| `attest` | boolean | no |  |
| `acceptedTermsVersion` | string | no |  |
| `intendedUse` | string | no | One of: `other` \| `wholesale_inventory` \| `supplier_order` \| `bulk_sourcing`. |
| `note` | string | no |  |

```json
{
  "requestedCents": 0,
  "legalName": "string",
  "entityType": "other",
  "yearsOperating": 0,
  "monthlyRevenueCrosslyCents": 0,
  "monthlyRevenueOtherCents": 0,
  "uses": [
    "ads"
  ],
  "useBreakdown": [
    {
      "use": "ads",
      "cents": 0
    }
  ],
  "termDays": {},
  "autorepayPct": 0,
  "documentFileIds": [
    "string"
  ],
  "attest": true,
  "acceptedTermsVersion": "string",
  "intendedUse": "other",
  "note": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.status` | string | yes |  |
| `data.requestedCents` | number | yes |  |
| `data.intendedUse` | string | yes |  |
| `data.uses` | string[] | yes |  |
| `data.useBreakdown` | CreateFundingApplyResponseDataUseBreakdown[] | yes |  |
| `data.useBreakdown.use` | string | yes |  |
| `data.useBreakdown.cents` | number | yes |  |
| `data.legalName` | string | no |  |
| `data.entityType` | string | no |  |
| `data.yearsOperating` | number | no |  |
| `data.termDays` | number | no |  |
| `data.autorepayPct` | number | no |  |
| `data.documentFileIds` | string[] | yes |  |
| `data.attestedAt` | string | no |  |
| `data.termsVersion` | string | no |  |
| `data.previewLimitCents` | number | yes |  |
| `data.decisionReasons` | string[] | yes |  |
| `data.creditLineId` | string | no |  |
| `data.reviewNote` | string | no |  |
| `data.decidedAt` | string | no |  |
| `data.createdAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "status": "string",
    "requestedCents": 0,
    "intendedUse": "string",
    "uses": [
      "string"
    ],
    "useBreakdown": [
      {
        "use": "string",
        "cents": 0
      }
    ],
    "legalName": "string",
    "entityType": "string",
    "yearsOperating": 0,
    "termDays": 0,
    "autorepayPct": 0,
    "documentFileIds": [
      "string"
    ],
    "attestedAt": "string",
    "termsVersion": "string",
    "previewLimitCents": 0,
    "decisionReasons": [
      "string"
    ],
    "creditLineId": "string",
    "reviewNote": "string",
    "decidedAt": "string",
    "createdAt": "string"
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
curl -X POST "https://crossly.net/api/v1/funding/apply" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"requestedCents":0,"legalName":"string","entityType":"other","yearsOperating":0,"monthlyRevenueCrosslyCents":0,"monthlyRevenueOtherCents":0,"uses":["ads"],"useBreakdown":[{"use":"ads","cents":0}],"termDays":{},"autorepayPct":0,"documentFileIds":["string"],"attest":true,"acceptedTermsVersion":"string","intendedUse":"other","note":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/funding/apply', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"requestedCents":0,"legalName":"string","entityType":"other","yearsOperating":0,"monthlyRevenueCrosslyCents":0,"monthlyRevenueOtherCents":0,"uses":["ads"],"useBreakdown":[{"use":"ads","cents":0}],"termDays":{},"autorepayPct":0,"documentFileIds":["string"],"attest":true,"acceptedTermsVersion":"string","intendedUse":"other","note":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/funding/apply",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"requestedCents": 0, "legalName": "string", "entityType": "other", "yearsOperating": 0, "monthlyRevenueCrosslyCents": 0, "monthlyRevenueOtherCents": 0, "uses": ["ads"], "useBreakdown": [{"use": "ads", "cents": 0}], "termDays": {}, "autorepayPct": 0, "documentFileIds": ["string"], "attest": True, "acceptedTermsVersion": "string", "intendedUse": "other", "note": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/funding/apply", strings.NewReader(`{"requestedCents":0,"legalName":"string","entityType":"other","yearsOperating":0,"monthlyRevenueCrosslyCents":0,"monthlyRevenueOtherCents":0,"uses":["ads"],"useBreakdown":[{"use":"ads","cents":0}],"termDays":{},"autorepayPct":0,"documentFileIds":["string"],"attest":true,"acceptedTermsVersion":"string","intendedUse":"other","note":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/funding/apply');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"requestedCents":0,"legalName":"string","entityType":"other","yearsOperating":0,"monthlyRevenueCrosslyCents":0,"monthlyRevenueOtherCents":0,"uses":["ads"],"useBreakdown":[{"use":"ads","cents":0}],"termDays":{},"autorepayPct":0,"documentFileIds":["string"],"attest":true,"acceptedTermsVersion":"string","intendedUse":"other","note":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/funding/apply')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"requestedCents":0,"legalName":"string","entityType":"other","yearsOperating":0,"monthlyRevenueCrosslyCents":0,"monthlyRevenueOtherCents":0,"uses":["ads"],"useBreakdown":[{"use":"ads","cents":0}],"termDays":{},"autorepayPct":0,"documentFileIds":["string"],"attest":true,"acceptedTermsVersion":"string","intendedUse":"other","note":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/funding/apply"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"requestedCents\":0,\"legalName\":\"string\",\"entityType\":\"other\",\"yearsOperating\":0,\"monthlyRevenueCrosslyCents\":0,\"monthlyRevenueOtherCents\":0,\"uses\":[\"ads\"],\"useBreakdown\":[{\"use\":\"ads\",\"cents\":0}],\"termDays\":{},\"autorepayPct\":0,\"documentFileIds\":[\"string\"],\"attest\":true,\"acceptedTermsVersion\":\"string\",\"intendedUse\":\"other\",\"note\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createfundingapply](https://crossly.net/docs/ref-createfundingapply). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
