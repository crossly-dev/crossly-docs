<!-- Synced from https://crossly.net/docs/ref-getmembership.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The caller's Crossly One membership status and benefits.

> Read this page on crossly.net: **[crossly.net/docs/ref-getmembership](https://crossly.net/docs/ref-getmembership)**, the always-current version.

## The caller's Crossly One membership status and benefits.

**`GET https://crossly.net/api/v1/membership`** — The caller's Crossly One membership status and benefits.

Returns the active tier (or null), the period end, and the concrete benefit values for that tier. Benefits are the single source of truth shared with the web and mobile clients.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `tier` | string | no | One of: `pro` \| `classic`. |
| `active` | boolean | yes |  |
| `startedAt` | string | no |  |
| `endsAt` | string | no |  |
| `benefits` | object | no |  |
| `benefits.vmMakerTrimBps` | number | yes |  |
| `benefits.vmTakerTrimBps` | number | yes |  |
| `benefits.vmRecurringSlots` | number | yes |  |
| `benefits.vmMarketOpenEarlyMinutes` | number | yes |  |
| `benefits.vmAlertLimit` | number | yes |  |
| `benefits.dropFeeDiscountBps` | number | yes | Discount on buyer-side DROP fees in the market matcher (auctions are free). 0.25%. |
| `benefits.cbxWithdrawalFeeDiscountBps` | number | yes | Discount on the CBX withdrawal service fee. Reduces a fee, mints no tokens. |
| `benefits.nativeLabelAtCost` | boolean | yes | Crossly-native labels priced at cost (our shipping markup waived). |
| `benefits.earlyAccessMinutes` | number | yes | How early a member sees drops/boxes/streams before public open. |
| `benefits.autoBump` | boolean | yes | Market bid auto-bump (the original 365 perk). |

```json
{
  "tier": "pro",
  "active": true,
  "startedAt": "2024-01-01T00:00:00Z",
  "endsAt": "2024-01-01T00:00:00Z",
  "benefits": {
    "vmMakerTrimBps": 0,
    "vmTakerTrimBps": 0,
    "vmRecurringSlots": 0,
    "vmMarketOpenEarlyMinutes": 0,
    "vmAlertLimit": 0,
    "dropFeeDiscountBps": 0,
    "cbxWithdrawalFeeDiscountBps": 0,
    "nativeLabelAtCost": true,
    "earlyAccessMinutes": 0,
    "autoBump": true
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
curl -X GET "https://crossly.net/api/v1/membership" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/membership', {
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
    "https://crossly.net/api/v1/membership",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/membership", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/membership');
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

uri = URI('https://crossly.net/api/v1/membership')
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
    .uri(URI.create("https://crossly.net/api/v1/membership"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getmembership](https://crossly.net/docs/ref-getmembership). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
