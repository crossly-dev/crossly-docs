<!-- Synced from https://crossly.net/docs/ref-getworldpropertyrenting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One plot you rent, with its payments.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldpropertyrenting](https://crossly.net/docs/ref-getworldpropertyrenting)**, the always-current version.

## One plot you rent, with its payments.

**`GET https://crossly.net/api/v1/world/property/renting/{leaseId}`** — One plot you rent, with its payments.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `leaseId` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/world/property/rentals/{leaseId}`.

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
curl -X GET "https://crossly.net/api/v1/world/property/renting/{leaseId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/property/renting/{leaseId}', {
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
    "https://crossly.net/api/v1/world/property/renting/{leaseId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/property/renting/{leaseId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/property/renting/{leaseId}');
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

uri = URI('https://crossly.net/api/v1/world/property/renting/{leaseId}')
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
    .uri(URI.create("https://crossly.net/api/v1/world/property/renting/{leaseId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldpropertyrenting](https://crossly.net/docs/ref-getworldpropertyrenting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
