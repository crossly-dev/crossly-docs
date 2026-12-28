<!-- Synced from https://crossly.net/docs/ref-getbrandingevent.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your events: upcoming grouped by date (today, this_week, later), or past.

> Read this page on crossly.net: **[crossly.net/docs/ref-getbrandingevent](https://crossly.net/docs/ref-getbrandingevent)**, the always-current version.

## Your events: upcoming grouped by date (today, this_week, later), or past.

**`GET https://crossly.net/api/v1/branding/events`** — Your events: upcoming grouped by date (today, this_week, later), or past.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `scope` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.groups` | GetBrandingEventResponseDataOneOfGroups[] | no |  |
| `data.groups.group` | string | yes | One of: `today` \| `this_week` \| `later`. |
| `data.groups.events` | object[] | yes |  |
| `data.items` | CreateBrandingEventCancelResponseData[] | no |  |
| `data.items.config` | object | yes |  |
| `data.items.description` | string | no |  |
| `data.items.status` | string | yes |  |
| `data.items.id` | string | yes |  |
| `data.items.kind` | string | yes |  |
| `data.items.createdAt` | string | yes |  |
| `data.items.updatedAt` | string | yes |  |
| `data.items.slug` | string | yes |  |
| `data.items.storefrontId` | string | no |  |
| `data.items.title` | string | yes |  |
| `data.items.capacity` | number | no |  |
| `data.items.endsAt` | string | no |  |
| `data.items.cancelledAt` | string | no |  |
| `data.items.seriesId` | string | no |  |
| `data.items.sellerUserId` | string | yes |  |
| `data.items.coverImageUrl` | string | no |  |
| `data.items.viewCount` | number | yes |  |
| `data.items.startsAt` | string | yes |  |
| `data.items.listingIds` | string[] | yes |  |
| `data.items.liveStreamId` | string | no |  |
| `data.items.timezone` | string | no |  |
| `data.items.notifiedAt` | string | no |  |
| `data.items.discountCodeId` | string | no |  |
| `data.items.cancelReason` | string | no |  |
| `data.items.locationType` | string | yes |  |
| `data.items.locationText` | string | no |  |
| `data.items.locationUrl` | string | no |  |
| `data.items.rsvpEnabled` | boolean | yes |  |
| `data.items.featureOnStorefront` | boolean | yes |  |
| `data.items.notifyFollowers` | boolean | yes |  |
| `data.items.recurrence` | object | no |  |
| `data.items.cohostUserIds` | string[] | yes |  |
| `data.items.ticketingEnabled` | boolean | yes |  |
| `data.items.checkInEnabled` | boolean | yes |  |
| `data.items.worldConfig` | object | no |  |
| `data.items.worldRef` | object | no |  |
| `data.items.remindersSent` | number[] | yes |  |
| `data.items.calendoroEventTypeId` | string | no |  |
| `data.items.calendoroStorefrontId` | string | no |  |
| `data.items.cancelledOccurrences` | string[] | yes |  |

```json
{
  "data": {
    "groups": [
      {
        "group": "today",
        "events": [
          {}
        ]
      }
    ],
    "items": [
      {
        "config": {},
        "description": "string",
        "status": "string",
        "id": "string",
        "kind": "string",
        "createdAt": "2024-01-01T00:00:00Z",
        "updatedAt": "2024-01-01T00:00:00Z",
        "slug": "string",
        "storefrontId": "string",
        "title": "string",
        "capacity": 0,
        "endsAt": "2024-01-01T00:00:00Z",
        "cancelledAt": "2024-01-01T00:00:00Z",
        "seriesId": "string",
        "sellerUserId": "string",
        "coverImageUrl": "string",
        "viewCount": 0,
        "startsAt": "2024-01-01T00:00:00Z",
        "listingIds": [
          "string"
        ],
        "liveStreamId": "string",
        "timezone": "string",
        "notifiedAt": "2024-01-01T00:00:00Z",
        "discountCodeId": "string",
        "cancelReason": "string",
        "locationType": "string",
        "locationText": "string",
        "locationUrl": "string",
        "rsvpEnabled": true,
        "featureOnStorefront": true,
        "notifyFollowers": true,
        "recurrence": {},
        "cohostUserIds": [
          "string"
        ],
        "ticketingEnabled": true,
        "checkInEnabled": true,
        "worldConfig": {},
        "worldRef": {
          "kind": "string",
          "id": "string"
        },
        "remindersSent": [
          0
        ],
        "calendoroEventTypeId": "string",
        "calendoroStorefrontId": "string",
        "cancelledOccurrences": [
          "string"
        ]
      }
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
curl -X GET "https://crossly.net/api/v1/branding/events" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/branding/events', {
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
    "https://crossly.net/api/v1/branding/events",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/branding/events", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/branding/events');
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

uri = URI('https://crossly.net/api/v1/branding/events')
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
    .uri(URI.create("https://crossly.net/api/v1/branding/events"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getbrandingevent](https://crossly.net/docs/ref-getbrandingevent). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
