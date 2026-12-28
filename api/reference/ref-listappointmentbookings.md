<!-- Synced from https://crossly.net/docs/ref-listappointmentbookings.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Booked appointments: `when=upcoming` (default, soonest first) or `past` (latest first); page with `cursor`.

> Read this page on crossly.net: **[crossly.net/docs/ref-listappointmentbookings](https://crossly.net/docs/ref-listappointmentbookings)**, the always-current version.

## Booked appointments: `when=upcoming` (default, soonest first) or `past` (latest first); page with `cursor`.

**`GET https://crossly.net/api/v1/appointments/bookings`** — Booked appointments: `when=upcoming` (default, soonest first) or `past` (latest first); page with `cursor`.

Each: id, typeId, typeTitle, startsAt, endsAt, timeZone, status (confirmed | pending | cancelled | no_show | completed), invitee { name, email }, buyerUserId, location. Appointments are booked on Calendoro, one account per store; `meta.enabled` is false when Calendoro is not switched on for Crossly.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `when` | query | string | no | upcoming (default): from now on, soonest first; past: before now, latest first. |
| `cursor` | query | string | no |  |
| `limit` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListAppointmentBookingsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.typeId` | string | yes |  |
| `data.typeTitle` | string | yes |  |
| `data.startsAt` | string | yes |  |
| `data.endsAt` | string | yes |  |
| `data.timeZone` | string | yes |  |
| `data.status` | string | yes | One of: `pending` \| `completed` \| `cancelled` \| `confirmed` \| `no_show`. |
| `data.invitee` | object | yes |  |
| `data.invitee.name` | string | yes |  |
| `data.invitee.email` | string | no |  |
| `data.buyerUserId` | string | no | The Crossly buyer, when Crossly booked it (or the buyer claimed it from the web embed). |
| `data.location` | object | no |  |
| `data.location.kind` | string | yes | One of: `phone` \| `video` \| `in_person`. |
| `data.location.value` | string | no | The address (in person) or the number to call (phone); null for video. |
| `data.location.joinUrl` | string | no |  |
| `data.cancelReason` | string | no |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "id": "string",
      "typeId": "string",
      "typeTitle": "string",
      "startsAt": "string",
      "endsAt": "string",
      "timeZone": "string",
      "status": "pending",
      "invitee": {
        "name": "string",
        "email": "string"
      },
      "buyerUserId": "string",
      "location": {
        "kind": "phone",
        "value": "string",
        "joinUrl": "string"
      },
      "cancelReason": "string"
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/appointments/bookings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/appointments/bookings', {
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
    "https://crossly.net/api/v1/appointments/bookings",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/appointments/bookings", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/appointments/bookings');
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

uri = URI('https://crossly.net/api/v1/appointments/bookings')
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
    .uri(URI.create("https://crossly.net/api/v1/appointments/bookings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listappointmentbookings](https://crossly.net/docs/ref-listappointmentbookings). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
