<!-- Synced from https://crossly.net/docs/ref-getworldpropertyrental.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One plot you rent out, with its payments.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldpropertyrental](https://crossly.net/docs/ref-getworldpropertyrental)**, the always-current version.

## One plot you rent out, with its payments.

**`GET https://crossly.net/api/v1/world/property/rentals/{leaseId}`** — One plot you rent out, with its payments.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `leaseId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.payments` | GetWorldPropertyRentalResponseDataPayments[] | yes |  |
| `data.payments.id` | string | yes |  |
| `data.payments.cents` | number | yes |  |
| `data.payments.rail` | string | yes |  |
| `data.payments.status` | string | yes |  |
| `data.payments.at` | string | yes |  |
| `data.terms` | object | yes |  |
| `data.terms.length` | string | yes |  |
| `data.terms.notice` | string | yes |  |
| `data.terms.graceDays` | number | yes |  |
| `data.terms.refundsPaidWeeks` | boolean | yes |  |
| `data.nextPaymentCents` | number | no | The next week's rent, due at nextDueAt (null once the lease ended or before a tenant took it). |
| `data.weeksPaid` | number | yes | Weeks paid so far (from the payments). |
| `data.render` | object | yes |  |
| `data.render.plotIndex` | number | no | Plot index on its street (side and slot); null draws the whole street. |
| `data.render.streetPlots` | number | yes |  |
| `data.render.theme` | string | no |  |
| `data.render.shop` | object | no | The showroom standing there (public ones only on public reads); null = vacant. Absent on older reads. |
| `data.photo` | object | yes | Its photo: a cached frontage render or an in-world capture (plot-photo.ts). |
| `data.photo.url` | string | no | The stored image, or null when none was made yet. |
| `data.photo.buildKey` | string | yes | The key of what the plot looks like now. |
| `data.photo.current` | boolean | yes | The stored image shows what is there now (its key is `buildKey`). |
| `data.photo.source` | string | no | One of: `capture` \| `render`. |
| `data.photo.at` | string | no |  |
| `data.standing` | object | no | A card → its set; any creation → a launch that uses it. |
| `data.standing.name` | string | yes |  |
| `data.leaseId` | string | yes |  |
| `data.plotId` | string | yes |  |
| `data.label` | string | yes |  |
| `data.street` | string | yes |  |
| `data.number` | number | yes |  |
| `data.status` | string | yes | One of: `active` \| `ended` \| `offered`. |
| `data.rentWeeklyCents` | number | yes |  |
| `data.paidThrough` | string | no |  |
| `data.nextDueAt` | string | no | When the next week is due (paid-through), and when an unpaid lease ends (paid-through + one week). |
| `data.endsIfUnpaidAt` | string | no |  |
| `data.termsFrozenAt` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.endedAt` | string | no |  |
| `data.endReason` | string | no |  |
| `data.rail` | string | no | One of: `cash` \| `cbx`. |
| `data.autopay` | boolean | yes |  |
| `data.counterparty` | string | no | Renting out: who rents it. Renting: who owns it. Display name only. |
| `data.showroom` | object | no | The store that owns the app and is paid what it earns (spec DV1). Null = held until a store is chosen. |
| `data.showroom.id` | string | yes |  |
| `data.showroom.name` | string | yes |  |

```json
{
  "data": {
    "payments": [
      {
        "id": "string",
        "cents": 0,
        "rail": "string",
        "status": "string",
        "at": "string"
      }
    ],
    "terms": {
      "length": "string",
      "notice": "string",
      "graceDays": 0,
      "refundsPaidWeeks": true
    },
    "nextPaymentCents": 0,
    "weeksPaid": 0,
    "render": {
      "plotIndex": 0,
      "streetPlots": 0,
      "theme": "string",
      "shop": {
        "name": "string",
        "colour": "string"
      }
    },
    "photo": {
      "url": "string",
      "buildKey": "string",
      "current": true,
      "source": "capture",
      "at": "string"
    },
    "standing": {
      "name": "string"
    },
    "leaseId": "string",
    "plotId": "string",
    "label": "string",
    "street": "string",
    "number": 0,
    "status": "active",
    "rentWeeklyCents": 0,
    "paidThrough": "string",
    "nextDueAt": "string",
    "endsIfUnpaidAt": "string",
    "termsFrozenAt": "string",
    "createdAt": "string",
    "endedAt": "string",
    "endReason": "string",
    "rail": "cash",
    "autopay": true,
    "counterparty": "string",
    "showroom": {
      "id": "string",
      "name": "string"
    }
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
curl -X GET "https://crossly.net/api/v1/world/property/rentals/{leaseId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/property/rentals/{leaseId}', {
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
    "https://crossly.net/api/v1/world/property/rentals/{leaseId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/property/rentals/{leaseId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/property/rentals/{leaseId}');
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

uri = URI('https://crossly.net/api/v1/world/property/rentals/{leaseId}')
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
    .uri(URI.create("https://crossly.net/api/v1/world/property/rentals/{leaseId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldpropertyrental](https://crossly.net/docs/ref-getworldpropertyrental). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
