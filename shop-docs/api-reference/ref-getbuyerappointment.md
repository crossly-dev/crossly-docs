<!-- Synced from https://crossly.net/shop/docs/ref-getbuyerappointment.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your appointments with stores: upcoming (soonest first) and past (latest first).

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyerappointment](https://crossly.net/shop/docs/ref-getbuyerappointment)**, the always-current version.

## Your appointments with stores: upcoming (soonest first) and past (latest first).

**`GET https://crossly.net/api/v1/buyer/appointments`** — Your appointments with stores: upcoming (soonest first) and past (latest first).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.upcoming` | GetBuyerAppointmentResponseDataUpcoming[] | yes |  |
| `data.upcoming.id` | string | yes | Crossly's id (appointment_bookings.id). |
| `data.upcoming.bookingId` | string | yes |  |
| `data.upcoming.storefrontId` | string | yes |  |
| `data.upcoming.storeName` | string | no |  |
| `data.upcoming.storeSlug` | string | no |  |
| `data.upcoming.title` | string | yes |  |
| `data.upcoming.startsAt` | string | yes |  |
| `data.upcoming.endsAt` | string | yes |  |
| `data.upcoming.timeZone` | string | no |  |
| `data.upcoming.status` | string | yes | One of: `pending` \| `completed` \| `cancelled` \| `confirmed` \| `no_show`. |
| `data.upcoming.location` | object | no |  |
| `data.upcoming.manageUrl` | string | no | Calendoro's manage page for this booking (reschedule there). |
| `data.past` | GetBuyerAppointmentResponseDataUpcoming[] | yes |  |
| `data.past.id` | string | yes | Crossly's id (appointment_bookings.id). |
| `data.past.bookingId` | string | yes |  |
| `data.past.storefrontId` | string | yes |  |
| `data.past.storeName` | string | no |  |
| `data.past.storeSlug` | string | no |  |
| `data.past.title` | string | yes |  |
| `data.past.startsAt` | string | yes |  |
| `data.past.endsAt` | string | yes |  |
| `data.past.timeZone` | string | no |  |
| `data.past.status` | string | yes | One of: `pending` \| `completed` \| `cancelled` \| `confirmed` \| `no_show`. |
| `data.past.location` | object | no |  |
| `data.past.manageUrl` | string | no | Calendoro's manage page for this booking (reschedule there). |

```json
{
  "data": {
    "upcoming": [
      {
        "id": "string",
        "bookingId": "string",
        "storefrontId": "string",
        "storeName": "string",
        "storeSlug": "string",
        "title": "string",
        "startsAt": "string",
        "endsAt": "string",
        "timeZone": "string",
        "status": "pending",
        "location": {
          "kind": "phone",
          "value": "string",
          "joinUrl": "string"
        },
        "manageUrl": "string"
      }
    ],
    "past": [
      {
        "id": "string",
        "bookingId": "string",
        "storefrontId": "string",
        "storeName": "string",
        "storeSlug": "string",
        "title": "string",
        "startsAt": "string",
        "endsAt": "string",
        "timeZone": "string",
        "status": "pending",
        "location": {
          "kind": "phone",
          "value": "string",
          "joinUrl": "string"
        },
        "manageUrl": "string"
      }
    ]
  }
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X GET "https://crossly.net/api/v1/buyer/appointments" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/appointments', {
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
    "https://crossly.net/api/v1/buyer/appointments",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/appointments", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/appointments');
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

uri = URI('https://crossly.net/api/v1/buyer/appointments')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/appointments"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyerappointment](https://crossly.net/shop/docs/ref-getbuyerappointment). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
