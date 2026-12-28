<!-- Synced from https://crossly.net/docs/ref-getfundingoffer.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your pre-qualified Crossly Funding limit and the eligibility checklist: each rule, whether you pass it, and what to do if not. Works with or without a line.

> Read this page on crossly.net: **[crossly.net/docs/ref-getfundingoffer](https://crossly.net/docs/ref-getfundingoffer)**, the always-current version.

## Your pre-qualified Crossly Funding limit and the eligibility checklist: each rule, whether you pass it, and what to do if not. Works with or without a line.

**`GET https://crossly.net/api/v1/funding/offer`** — Your pre-qualified Crossly Funding limit and the eligibility checklist: each rule, whether you pass it, and what to do if not. Works with or without a line.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.hasLine` | boolean | yes |  |
| `data.lineStatus` | string | no |  |
| `data.latestApplication` | object | no |  |
| `data.latestApplication.id` | string | yes |  |
| `data.latestApplication.status` | string | yes |  |
| `data.latestApplication.requestedCents` | number | yes |  |
| `data.latestApplication.intendedUse` | string | yes |  |
| `data.latestApplication.uses` | string[] | yes |  |
| `data.latestApplication.useBreakdown` | CreateFundingApplyResponseDataUseBreakdown[] | yes |  |
| `data.latestApplication.legalName` | string | no |  |
| `data.latestApplication.entityType` | string | no |  |
| `data.latestApplication.yearsOperating` | number | no |  |
| `data.latestApplication.termDays` | number | no |  |
| `data.latestApplication.autorepayPct` | number | no |  |
| `data.latestApplication.documentFileIds` | string[] | yes |  |
| `data.latestApplication.attestedAt` | string | no |  |
| `data.latestApplication.termsVersion` | string | no |  |
| `data.latestApplication.previewLimitCents` | number | yes |  |
| `data.latestApplication.decisionReasons` | string[] | yes |  |
| `data.latestApplication.creditLineId` | string | no |  |
| `data.latestApplication.reviewNote` | string | no |  |
| `data.latestApplication.decidedAt` | string | no |  |
| `data.latestApplication.createdAt` | string | yes |  |
| `data.waitlist` | object | no |  |
| `data.waitlist.position` | number | yes |  |
| `data.waitlist.joinedAt` | string | yes |  |
| `data.termsVersion` | string | yes |  |
| `data.criteria` | GetFundingOfferResponseDataCriteria[] | yes |  |
| `data.criteria.id` | string | yes | One of: `sales` \| `business` \| `standing` \| `account_age` \| `tax_id` \| `payouts_enabled` \| `disputes` \| `volume` \| `pool`. |
| `data.criteria.label` | string | yes |  |
| `data.criteria.status` | string | yes | One of: `review` \| `pass` \| `fail`. |
| `data.criteria.detail` | string | yes | What the seller sees: where they are, and what to do if it fails. |
| `data.criteria.href` | string | no | Where to fix it, when there is a place. |
| `data.decision` | string | yes | One of: `declined` \| `approved` \| `needs_review` \| `waitlisted`. |
| `data.reasons` | string[] | yes | Plain-language reasons for anything not passing. |
| `data.previewLimitCents` | number | yes |  |
| `data.previewRateBps` | number | yes |  |
| `data.taxIdOnFile` | boolean | yes | "EIN on file with Stripe" (never the number). |

```json
{
  "data": {
    "hasLine": true,
    "lineStatus": "string",
    "latestApplication": {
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
    },
    "waitlist": {
      "position": 0,
      "joinedAt": "string"
    },
    "termsVersion": "string",
    "criteria": [
      {
        "id": "sales",
        "label": "string",
        "status": "review",
        "detail": "string",
        "href": "string"
      }
    ],
    "decision": "declined",
    "reasons": [
      "string"
    ],
    "previewLimitCents": 0,
    "previewRateBps": 0,
    "taxIdOnFile": true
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
curl -X GET "https://crossly.net/api/v1/funding/offer" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/funding/offer', {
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
    "https://crossly.net/api/v1/funding/offer",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/funding/offer", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/funding/offer');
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

uri = URI('https://crossly.net/api/v1/funding/offer')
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
    .uri(URI.create("https://crossly.net/api/v1/funding/offer"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getfundingoffer](https://crossly.net/docs/ref-getfundingoffer). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
