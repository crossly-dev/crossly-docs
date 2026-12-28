<!-- Synced from https://crossly.net/docs/ref-getpayoutidentity.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Stripe's verification of your payout account: status and what Stripe still needs, in plain words.

> Read this page on crossly.net: **[crossly.net/docs/ref-getpayoutidentity](https://crossly.net/docs/ref-getpayoutidentity)**, the always-current version.

## Stripe's verification of your payout account: status and what Stripe still needs, in plain words.

**`GET https://crossly.net/api/v1/payouts/identity`** — Stripe's verification of your payout account: status and what Stripe still needs, in plain words.

status is not_started, pending (Stripe is checking), action_required (dueNow lists what to add), verified (payouts on) or restricted (disabledReasonText says why). dueNow / dueLater / inReview are Stripe's requirement keys as plain-words lines ({ keys, label }); errors carry Stripe's reason. Cached up to 60 s; fresh=1 re-reads Stripe. Payouts are gated on payoutsEnabled only.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `fresh` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.status` | string | yes | One of: `pending` \| `verified` \| `not_started` \| `restricted` \| `action_required`. |
| `data.hasAccount` | boolean | yes |  |
| `data.accountSource` | string | no | Whose Connect account this is: the store's own, or the owner's (the default store, or a store not set up). One of: `store` \| `owner`. |
| `data.detailsSubmitted` | boolean | yes |  |
| `data.payoutsEnabled` | boolean | yes |  |
| `data.chargesEnabled` | boolean | yes |  |
| `data.dueNow` | GetPayoutIdentityResponseDataDueNow[] | yes | Due now (past due first): payouts stop or stay off until Stripe has them. |
| `data.dueNow.keys` | string[] | yes | Every Stripe key this line stands for (a date of birth is three). |
| `data.dueNow.label` | string | yes |  |
| `data.dueLater` | GetPayoutIdentityResponseDataDueNow[] | yes | Stripe will ask later (at a volume threshold); the link collects them up front. |
| `data.dueLater.keys` | string[] | yes | Every Stripe key this line stands for (a date of birth is three). |
| `data.dueLater.label` | string | yes |  |
| `data.inReview` | GetPayoutIdentityResponseDataDueNow[] | yes | Sent, and Stripe is checking them. |
| `data.inReview.keys` | string[] | yes | Every Stripe key this line stands for (a date of birth is three). |
| `data.inReview.label` | string | yes |  |
| `data.pastDue` | string[] | yes |  |
| `data.currentlyDue` | string[] | yes |  |
| `data.eventuallyDue` | string[] | yes |  |
| `data.pendingVerification` | string[] | yes |  |
| `data.errors` | GetPayoutIdentityResponseDataErrors[] | yes |  |
| `data.errors.requirement` | string | yes |  |
| `data.errors.label` | string | yes |  |
| `data.errors.code` | string | yes |  |
| `data.errors.reason` | string | yes |  |
| `data.disabledReason` | string | no |  |
| `data.disabledReasonText` | string | no |  |
| `data.currentDeadline` | string | no |  |
| `data.syncedAt` | string | no |  |

```json
{
  "data": {
    "status": "pending",
    "hasAccount": true,
    "accountSource": "store",
    "detailsSubmitted": true,
    "payoutsEnabled": true,
    "chargesEnabled": true,
    "dueNow": [
      {
        "keys": [
          "string"
        ],
        "label": "string"
      }
    ],
    "dueLater": [
      {
        "keys": [
          "string"
        ],
        "label": "string"
      }
    ],
    "inReview": [
      {
        "keys": [
          "string"
        ],
        "label": "string"
      }
    ],
    "pastDue": [
      "string"
    ],
    "currentlyDue": [
      "string"
    ],
    "eventuallyDue": [
      "string"
    ],
    "pendingVerification": [
      "string"
    ],
    "errors": [
      {
        "requirement": "string",
        "label": "string",
        "code": "string",
        "reason": "string"
      }
    ],
    "disabledReason": "string",
    "disabledReasonText": "string",
    "currentDeadline": "string",
    "syncedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/payouts/identity" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/payouts/identity', {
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
    "https://crossly.net/api/v1/payouts/identity",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/payouts/identity", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/payouts/identity');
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

uri = URI('https://crossly.net/api/v1/payouts/identity')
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
    .uri(URI.create("https://crossly.net/api/v1/payouts/identity"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getpayoutidentity](https://crossly.net/docs/ref-getpayoutidentity). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
