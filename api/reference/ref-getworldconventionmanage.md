<!-- Synced from https://crossly.net/docs/ref-getworldconventionmanage.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A convention you organise: its settings, booth tiers, every seller (status, booth, fee, paid, checked in) and the venue.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldconventionmanage](https://crossly.net/docs/ref-getworldconventionmanage)**, the always-current version.

## A convention you organise: its settings, booth tiers, every seller (status, booth, fee, paid, checked in) and the venue.

**`GET https://crossly.net/api/v1/world/conventions/{id}/manage`** — A convention you organise: its settings, booth tiers, every seller (status, booth, fee, paid, checked in) and the venue.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/world/conventions/full`.

```json
{
  "convention": {
    "id": "string",
    "title": "string",
    "description": "string",
    "status": "draft",
    "startsAt": "string",
    "endsAt": "string",
    "opensHour": 0,
    "closesHour": 0,
    "timezone": "string",
    "theme": "string",
    "bookingMode": "string",
    "revenueShareBps": 0,
    "sellerEventId": "string",
    "floorPlanVersion": 0
  },
  "tiers": [
    {
      "id": "string",
      "name": "string",
      "size": "string",
      "priceCents": 0,
      "count": 0,
      "perks": [
        "string"
      ]
    }
  ],
  "walkIn": {
    "app": "string",
    "web": "string"
  },
  "sellers": [
    {
      "exhibitorId": "string",
      "userId": "string",
      "name": "string",
      "status": "accepted",
      "tierId": "string",
      "boothKey": "string",
      "feeCents": 0,
      "paidCents": 0,
      "paid": true,
      "paymentRail": "string",
      "checkedInAt": "string",
      "listingIds": [
        "string"
      ],
      "note": "string",
      "appliedAt": "string"
    }
  ],
  "venue": {
    "bookingId": "string",
    "name": "string",
    "size": "hall_s",
    "startsOn": "string",
    "endsOn": "string",
    "totalCents": 0,
    "rail": "string",
    "status": "string"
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
curl -X GET "https://crossly.net/api/v1/world/conventions/{id}/manage" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/conventions/{id}/manage', {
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
    "https://crossly.net/api/v1/world/conventions/{id}/manage",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/conventions/{id}/manage", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/conventions/{id}/manage');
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

uri = URI('https://crossly.net/api/v1/world/conventions/{id}/manage')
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
    .uri(URI.create("https://crossly.net/api/v1/world/conventions/{id}/manage"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldconventionmanage](https://crossly.net/docs/ref-getworldconventionmanage). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
