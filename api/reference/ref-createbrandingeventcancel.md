<!-- Synced from https://crossly.net/docs/ref-createbrandingeventcancel.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Cancel a published event with the reason attendees see.

> Read this page on crossly.net: **[crossly.net/docs/ref-createbrandingeventcancel](https://crossly.net/docs/ref-createbrandingeventcancel)**, the always-current version.

## Cancel a published event with the reason attendees see.

**`POST https://crossly.net/api/v1/branding/events/{id}/cancel`** — Cancel a published event with the reason attendees see.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `reason` | string | yes |  |

```json
{
  "reason": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.config` | object | yes |  |
| `data.description` | string | no |  |
| `data.status` | string | yes |  |
| `data.id` | string | yes |  |
| `data.kind` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.slug` | string | yes |  |
| `data.storefrontId` | string | no |  |
| `data.title` | string | yes |  |
| `data.capacity` | number | no |  |
| `data.endsAt` | string | no |  |
| `data.cancelledAt` | string | no |  |
| `data.seriesId` | string | no |  |
| `data.sellerUserId` | string | yes |  |
| `data.coverImageUrl` | string | no |  |
| `data.viewCount` | number | yes |  |
| `data.startsAt` | string | yes |  |
| `data.listingIds` | string[] | yes |  |
| `data.liveStreamId` | string | no |  |
| `data.timezone` | string | no |  |
| `data.notifiedAt` | string | no |  |
| `data.discountCodeId` | string | no |  |
| `data.cancelReason` | string | no |  |
| `data.locationType` | string | yes |  |
| `data.locationText` | string | no |  |
| `data.locationUrl` | string | no |  |
| `data.rsvpEnabled` | boolean | yes |  |
| `data.featureOnStorefront` | boolean | yes |  |
| `data.notifyFollowers` | boolean | yes |  |
| `data.recurrence` | object | no |  |
| `data.cohostUserIds` | string[] | yes |  |
| `data.ticketingEnabled` | boolean | yes |  |
| `data.checkInEnabled` | boolean | yes |  |
| `data.worldConfig` | object | no |  |
| `data.worldRef` | object | no |  |
| `data.worldRef.kind` | string | yes |  |
| `data.worldRef.id` | string | yes |  |
| `data.remindersSent` | number[] | yes |  |
| `data.calendoroEventTypeId` | string | no |  |
| `data.calendoroStorefrontId` | string | no |  |
| `data.cancelledOccurrences` | string[] | yes |  |

```json
{
  "data": {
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
curl -X POST "https://crossly.net/api/v1/branding/events/{id}/cancel" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"reason":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/branding/events/{id}/cancel', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"reason":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/branding/events/{id}/cancel",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"reason": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/branding/events/{id}/cancel", strings.NewReader(`{"reason":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/branding/events/{id}/cancel');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"reason":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/branding/events/{id}/cancel')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"reason":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/branding/events/{id}/cancel"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"reason\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createbrandingeventcancel](https://crossly.net/docs/ref-createbrandingeventcancel). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
