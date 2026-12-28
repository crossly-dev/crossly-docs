<!-- Synced from https://crossly.net/docs/ref-createorderpickup.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Book a carrier pickup for labelled orders (one carrier per pickup; window at least an hour, up to 14 days ahead).

> Read this page on crossly.net: **[crossly.net/docs/ref-createorderpickup](https://crossly.net/docs/ref-createorderpickup)**, the always-current version.

## Book a carrier pickup for labelled orders (one carrier per pickup; window at least an hour, up to 14 days ahead).

**`POST https://crossly.net/api/v1/orders/pickups`** — Book a carrier pickup for labelled orders (one carrier per pickup; window at least an hour, up to 14 days ahead).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `orderIds` | string[] | yes |  |
| `date` | string | yes |  |
| `minTime` | string | yes |  |
| `maxTime` | string | yes |  |
| `address` | object | no |  |
| `address.street1` | string | yes |  |
| `address.city` | string | yes |  |
| `address.state` | string | yes |  |
| `address.zip` | string | yes |  |
| `address.country` | string | no |  |
| `instructions` | string | no |  |

```json
{
  "orderIds": [
    "string"
  ],
  "date": "string",
  "minTime": "string",
  "maxTime": "string",
  "address": {
    "street1": "string",
    "city": "string",
    "state": "string",
    "zip": "string",
    "country": "string"
  },
  "instructions": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.status` | string | yes |  |
| `data.id` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.userId` | string | yes |  |
| `data.carrier` | string | yes |  |
| `data.confirmation` | string | no |  |
| `data.instructions` | string | no |  |
| `data.orderIds` | string[] | yes |  |
| `data.minTime` | string | yes |  |
| `data.maxTime` | string | yes |  |
| `data.shippoPickupId` | string | yes |  |
| `data.pickupDate` | string | yes |  |
| `data.confirmedStart` | string | no |  |
| `data.confirmedEnd` | string | no |  |
| `data.warnings` | string[] | yes |  |

```json
{
  "data": {
    "status": "string",
    "id": "string",
    "createdAt": "2024-01-01T00:00:00Z",
    "userId": "string",
    "carrier": "string",
    "confirmation": "string",
    "instructions": "string",
    "orderIds": [
      "string"
    ],
    "minTime": "string",
    "maxTime": "string",
    "shippoPickupId": "string",
    "pickupDate": "string",
    "confirmedStart": "2024-01-01T00:00:00Z",
    "confirmedEnd": "2024-01-01T00:00:00Z",
    "warnings": [
      "string"
    ]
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
curl -X POST "https://crossly.net/api/v1/orders/pickups" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"orderIds":["string"],"date":"string","minTime":"string","maxTime":"string","address":{"street1":"string","city":"string","state":"string","zip":"string","country":"string"},"instructions":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/orders/pickups', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"orderIds":["string"],"date":"string","minTime":"string","maxTime":"string","address":{"street1":"string","city":"string","state":"string","zip":"string","country":"string"},"instructions":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/orders/pickups",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"orderIds": ["string"], "date": "string", "minTime": "string", "maxTime": "string", "address": {"street1": "string", "city": "string", "state": "string", "zip": "string", "country": "string"}, "instructions": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/orders/pickups", strings.NewReader(`{"orderIds":["string"],"date":"string","minTime":"string","maxTime":"string","address":{"street1":"string","city":"string","state":"string","zip":"string","country":"string"},"instructions":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/orders/pickups');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"orderIds":["string"],"date":"string","minTime":"string","maxTime":"string","address":{"street1":"string","city":"string","state":"string","zip":"string","country":"string"},"instructions":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/orders/pickups')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"orderIds":["string"],"date":"string","minTime":"string","maxTime":"string","address":{"street1":"string","city":"string","state":"string","zip":"string","country":"string"},"instructions":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/orders/pickups"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"orderIds\":[\"string\"],\"date\":\"string\",\"minTime\":\"string\",\"maxTime\":\"string\",\"address\":{\"street1\":\"string\",\"city\":\"string\",\"state\":\"string\",\"zip\":\"string\",\"country\":\"string\"},\"instructions\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createorderpickup](https://crossly.net/docs/ref-createorderpickup). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
