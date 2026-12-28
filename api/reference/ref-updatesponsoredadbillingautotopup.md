<!-- Synced from https://crossly.net/docs/ref-updatesponsoredadbillingautotopup.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Auto top-up: enabled, thresholdCents (top up when the ad balance drops below it), amountCents (how much). Needs a saved payment method (the first top-up saves it).

> Read this page on crossly.net: **[crossly.net/docs/ref-updatesponsoredadbillingautotopup](https://crossly.net/docs/ref-updatesponsoredadbillingautotopup)**, the always-current version.

## Auto top-up: enabled, thresholdCents (top up when the ad balance drops below it), amountCents (how much). Needs a saved payment method (the first top-up saves it).

**`PUT https://crossly.net/api/v1/sponsored-ads/billing/auto-topup`** — Auto top-up: enabled, thresholdCents (top up when the ad balance drops below it), amountCents (how much). Needs a saved payment method (the first top-up saves it).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `enabled` | boolean | yes |  |
| `thresholdCents` | number | no |  |
| `amountCents` | number | no |  |

```json
{
  "enabled": true,
  "thresholdCents": 0,
  "amountCents": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.adsPaused` | boolean | yes |  |
| `data.accountDailyCapCents` | number | no |  |
| `data.spentTodayCents` | number | yes |  |
| `data.defaultBidStrategy` | string | yes | One of: `manual` \| `auto`. |
| `data.autoTopup` | object | yes |  |
| `data.autoTopup.enabled` | boolean | yes |  |
| `data.autoTopup.thresholdCents` | number | yes |  |
| `data.autoTopup.amountCents` | number | yes |  |
| `data.autoTopup.hasPaymentMethod` | boolean | yes |  |
| `data.cashRail` | boolean | yes | Whether cash is a configured rail (auto top-up is offered). |
| `data.railPreference` | string | yes | One of: `cash_first` \| `cbx_first`. |
| `data.canChooseRailOrder` | boolean | yes |  |

```json
{
  "data": {
    "adsPaused": true,
    "accountDailyCapCents": 0,
    "spentTodayCents": 0,
    "defaultBidStrategy": "manual",
    "autoTopup": {
      "enabled": true,
      "thresholdCents": 0,
      "amountCents": 0,
      "hasPaymentMethod": true
    },
    "cashRail": true,
    "railPreference": "cash_first",
    "canChooseRailOrder": true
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
curl -X PUT "https://crossly.net/api/v1/sponsored-ads/billing/auto-topup" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"enabled":true,"thresholdCents":0,"amountCents":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/sponsored-ads/billing/auto-topup', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"enabled":true,"thresholdCents":0,"amountCents":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/sponsored-ads/billing/auto-topup",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"enabled": True, "thresholdCents": 0, "amountCents": 0},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/sponsored-ads/billing/auto-topup", strings.NewReader(`{"enabled":true,"thresholdCents":0,"amountCents":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/sponsored-ads/billing/auto-topup');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"enabled":true,"thresholdCents":0,"amountCents":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/sponsored-ads/billing/auto-topup')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"enabled":true,"thresholdCents":0,"amountCents":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/sponsored-ads/billing/auto-topup"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"enabled\":true,\"thresholdCents\":0,\"amountCents\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatesponsoredadbillingautotopup](https://crossly.net/docs/ref-updatesponsoredadbillingautotopup). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
