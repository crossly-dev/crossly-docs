<!-- Synced from https://crossly.net/shop/docs/ref-getbuyerevent.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A seller event: schedule, location, host, linked listings, live show, promo code, RSVP counts and your own RSVP.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyerevent](https://crossly.net/shop/docs/ref-getbuyerevent)**, the always-current version.

## A seller event: schedule, location, host, linked listings, live show, promo code, RSVP counts and your own RSVP.

**`GET https://crossly.net/api/v1/buyer/events/{slug}`** — A seller event: schedule, location, host, linked listings, live show, promo code, RSVP counts and your own RSVP.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.slug` | string | yes |  |
| `data.kind` | string | yes |  |
| `data.title` | string | yes |  |
| `data.description` | string | no |  |
| `data.coverImageUrl` | string | no |  |
| `data.startsAt` | string | yes |  |
| `data.endsAt` | string | no |  |
| `data.phase` | string | yes | One of: `live` \| `upcoming` \| `ended`. |
| `data.status` | string | yes |  |
| `data.locationType` | string | yes |  |
| `data.locationText` | string | no |  |
| `data.locationUrl` | string | no |  |
| `data.rsvpEnabled` | boolean | yes |  |
| `data.capacity` | number | no |  |
| `data.goingCount` | number | yes |  |
| `data.interestedCount` | number | yes |  |
| `data.spotsLeft` | number | no |  |
| `data.myRsvp` | string | no |  |
| `data.nextOccurrenceAt` | string | no |  |
| `data.occurrences` | GetBuyerEventResponseDataOccurrences[] | yes |  |
| `data.occurrences.startsAt` | string | yes |  |
| `data.occurrences.endsAt` | string | yes |  |
| `data.occurrences.cancelled` | boolean | yes |  |
| `data.occurrences.ended` | boolean | yes |  |
| `data.occurrences.goingCount` | number | yes |  |
| `data.occurrences.interestedCount` | number | yes |  |
| `data.occurrences.spotsLeft` | number | no | null = no capacity. |
| `data.occurrences.myRsvp` | string | no | The viewer's own RSVP for this date (buyer views only). |
| `data.host` | object | no |  |
| `data.host.username` | string | no |  |
| `data.host.displayName` | string | yes |  |
| `data.host.avatarUrl` | string | no |  |
| `data.host.store` | object | no |  |
| `data.listings` | GetBuyerEventResponseDataListings[] | yes |  |
| `data.listings.slug` | string | yes |  |
| `data.listings.title` | string | yes |  |
| `data.listings.priceCents` | number | yes |  |
| `data.listings.thumbnail` | string | no |  |
| `data.liveShow` | object | no |  |
| `data.liveShow.id` | string | yes |  |
| `data.liveShow.title` | string | yes |  |
| `data.liveShow.status` | string | yes |  |
| `data.liveShow.scheduledAt` | string | yes |  |
| `data.dropRef` | object | no |  |
| `data.dropRef.type` | string | yes | One of: `brand` \| `line`. |
| `data.dropRef.id` | string | yes |  |
| `data.promo` | object | no |  |
| `data.promo.code` | string | yes |  |
| `data.promo.label` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "slug": "string",
    "kind": "string",
    "title": "string",
    "description": "string",
    "coverImageUrl": "string",
    "startsAt": "string",
    "endsAt": "string",
    "phase": "live",
    "status": "string",
    "locationType": "string",
    "locationText": "string",
    "locationUrl": "string",
    "rsvpEnabled": true,
    "capacity": 0,
    "goingCount": 0,
    "interestedCount": 0,
    "spotsLeft": 0,
    "myRsvp": "string",
    "nextOccurrenceAt": "string",
    "occurrences": [
      {
        "startsAt": "string",
        "endsAt": "string",
        "cancelled": true,
        "ended": true,
        "goingCount": 0,
        "interestedCount": 0,
        "spotsLeft": 0,
        "myRsvp": "string"
      }
    ],
    "host": {
      "username": "string",
      "displayName": "string",
      "avatarUrl": "string",
      "store": {
        "id": "string",
        "name": "string",
        "slug": "string",
        "logoUrl": "string"
      }
    },
    "listings": [
      {
        "slug": "string",
        "title": "string",
        "priceCents": 0,
        "thumbnail": "string"
      }
    ],
    "liveShow": {
      "id": "string",
      "title": "string",
      "status": "string",
      "scheduledAt": "string"
    },
    "dropRef": {
      "type": "brand",
      "id": "string"
    },
    "promo": {
      "code": "string",
      "label": "string"
    }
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
curl -X GET "https://crossly.net/api/v1/buyer/events/{slug}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/events/{slug}', {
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
    "https://crossly.net/api/v1/buyer/events/{slug}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/events/{slug}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/events/{slug}');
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

uri = URI('https://crossly.net/api/v1/buyer/events/{slug}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/events/{slug}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyerevent](https://crossly.net/shop/docs/ref-getbuyerevent). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
