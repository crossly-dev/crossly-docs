<!-- Synced from https://crossly.net/docs/ref-updaterentaloffer.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Offer a Crossly listing for rent: day rate, optional week rate, deposit, min/max days, turnaround buffer, rent-only (off sale while offered), seller approval, unavailable date ranges (blackoutRanges, inclusive YYYY-MM-DD) and a return policy. Keeps the listing’s own rental terms in step. Needs a ship-from address.

> Read this page on crossly.net: **[crossly.net/docs/ref-updaterentaloffer](https://crossly.net/docs/ref-updaterentaloffer)**, the always-current version.

## Offer a Crossly listing for rent: day rate, optional week rate, deposit, min/max days, turnaround buffer, rent-only (off sale while offered), seller approval, unavailable date ranges (blackoutRanges, inclusive YYYY-MM-DD) and a return policy. Keeps the listing’s own rental terms in step. Needs a ship-from address.

**`PUT https://crossly.net/api/v1/rentals/offers/{platformListingId}`** — Offer a Crossly listing for rent: day rate, optional week rate, deposit, min/max days, turnaround buffer, rent-only (off sale while offered), seller approval, unavailable date ranges (blackoutRanges, inclusive YYYY-MM-DD) and a return policy. Keeps the listing’s own rental terms in step. Needs a ship-from address.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `platformListingId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `dailyCents` | number | yes |  |
| `depositCents` | number | yes |  |
| `minDays` | number | yes |  |
| `maxDays` | number | yes |  |
| `bufferDays` | number | yes |  |
| `weeklyCents` | number | no |  |
| `rentOnly` | boolean | no |  |
| `requireApproval` | boolean | no |  |
| `active` | boolean | no |  |
| `blackoutRanges` | StartEnd[] | no |  |
| `blackoutRanges.start` | string | yes |  |
| `blackoutRanges.end` | string | yes |  |
| `returnPolicy` | string | no |  |
| `options` | object | no | 1129: the item's own rental options (@crosslister/shared/rentals RentalOptionsPatch); validated by the service. |
| `quantity` | number | no |  |

```json
{
  "dailyCents": 0,
  "depositCents": 0,
  "minDays": 0,
  "maxDays": 0,
  "bufferDays": 0,
  "weeklyCents": 0,
  "rentOnly": true,
  "requireApproval": true,
  "active": true,
  "blackoutRanges": [
    {
      "start": "string",
      "end": "string"
    }
  ],
  "returnPolicy": "string",
  "options": {},
  "quantity": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.options` | object | yes |  |
| `data.active` | boolean | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.storefrontId` | string | no |  |
| `data.quantity` | number | yes |  |
| `data.platformListingId` | string | yes |  |
| `data.sellerUserId` | string | yes |  |
| `data.depositCents` | number | yes |  |
| `data.minDays` | number | yes |  |
| `data.maxDays` | number | yes |  |
| `data.dailyCents` | number | yes |  |
| `data.weeklyCents` | number | no |  |
| `data.bufferDays` | number | yes |  |
| `data.rentOnly` | boolean | yes |  |
| `data.requireApproval` | boolean | yes |  |
| `data.blackoutRanges` | StartEnd[] | yes |  |
| `data.blackoutRanges.start` | string | yes |  |
| `data.blackoutRanges.end` | string | yes |  |
| `data.returnPolicy` | string | no |  |

```json
{
  "data": {
    "options": {},
    "active": true,
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z",
    "storefrontId": "string",
    "quantity": 0,
    "platformListingId": "string",
    "sellerUserId": "string",
    "depositCents": 0,
    "minDays": 0,
    "maxDays": 0,
    "dailyCents": 0,
    "weeklyCents": 0,
    "bufferDays": 0,
    "rentOnly": true,
    "requireApproval": true,
    "blackoutRanges": [
      {
        "start": "string",
        "end": "string"
      }
    ],
    "returnPolicy": "string"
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
curl -X PUT "https://crossly.net/api/v1/rentals/offers/{platformListingId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"dailyCents":0,"depositCents":0,"minDays":0,"maxDays":0,"bufferDays":0,"weeklyCents":0,"rentOnly":true,"requireApproval":true,"active":true,"blackoutRanges":[{"start":"string","end":"string"}],"returnPolicy":"string","options":{},"quantity":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/rentals/offers/{platformListingId}', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"dailyCents":0,"depositCents":0,"minDays":0,"maxDays":0,"bufferDays":0,"weeklyCents":0,"rentOnly":true,"requireApproval":true,"active":true,"blackoutRanges":[{"start":"string","end":"string"}],"returnPolicy":"string","options":{},"quantity":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/rentals/offers/{platformListingId}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"dailyCents": 0, "depositCents": 0, "minDays": 0, "maxDays": 0, "bufferDays": 0, "weeklyCents": 0, "rentOnly": True, "requireApproval": True, "active": True, "blackoutRanges": [{"start": "string", "end": "string"}], "returnPolicy": "string", "options": {}, "quantity": 0},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/rentals/offers/{platformListingId}", strings.NewReader(`{"dailyCents":0,"depositCents":0,"minDays":0,"maxDays":0,"bufferDays":0,"weeklyCents":0,"rentOnly":true,"requireApproval":true,"active":true,"blackoutRanges":[{"start":"string","end":"string"}],"returnPolicy":"string","options":{},"quantity":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/rentals/offers/{platformListingId}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"dailyCents":0,"depositCents":0,"minDays":0,"maxDays":0,"bufferDays":0,"weeklyCents":0,"rentOnly":true,"requireApproval":true,"active":true,"blackoutRanges":[{"start":"string","end":"string"}],"returnPolicy":"string","options":{},"quantity":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/rentals/offers/{platformListingId}')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"dailyCents":0,"depositCents":0,"minDays":0,"maxDays":0,"bufferDays":0,"weeklyCents":0,"rentOnly":true,"requireApproval":true,"active":true,"blackoutRanges":[{"start":"string","end":"string"}],"returnPolicy":"string","options":{},"quantity":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/rentals/offers/{platformListingId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"dailyCents\":0,\"depositCents\":0,\"minDays\":0,\"maxDays\":0,\"bufferDays\":0,\"weeklyCents\":0,\"rentOnly\":true,\"requireApproval\":true,\"active\":true,\"blackoutRanges\":[{\"start\":\"string\",\"end\":\"string\"}],\"returnPolicy\":\"string\",\"options\":{},\"quantity\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updaterentaloffer](https://crossly.net/docs/ref-updaterentaloffer). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
