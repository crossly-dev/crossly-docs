<!-- Synced from https://crossly.net/docs/ref-createevent.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create an event. A draft unless publish:true. Linked listings, the live show, the drop and the discount code must all be yours.

> Read this page on crossly.net: **[crossly.net/docs/ref-createevent](https://crossly.net/docs/ref-createevent)**, the always-current version.

## Create an event. A draft unless publish:true. Linked listings, the live show, the drop and the discount code must all be yours.

**`POST https://crossly.net/api/v1/events`** — Create an event. A draft unless publish:true. Linked listings, the live show, the drop and the discount code must all be yours.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `kind` | string | yes | One of: `sale` \| `other` \| `party` \| `drop` \| `live_show` \| `launch` \| `pack_break` \| `scavenger_hunt` \| `convention` \| `meetup` \| `pop_up` \| `workshop`. |
| `title` | string | yes |  |
| `startsAt` | string | yes |  |
| `publish` | boolean | no |  |
| `description` | string | no |  |
| `coverImageUrl` | string | no |  |
| `endsAt` | string | no |  |
| `locationType` | string | no | One of: `online` \| `world` \| `in_person`. |
| `locationText` | string | no |  |
| `locationUrl` | string | no |  |
| `rsvpEnabled` | boolean | no |  |
| `capacity` | number | no |  |
| `listingIds` | string[] | no |  |
| `liveStreamId` | string | no |  |
| `dropRef` | object | no |  |
| `dropRef.type` | string | yes | One of: `brand` \| `line`. |
| `dropRef.id` | string | yes |  |
| `discountCodeId` | string | no |  |
| `featureOnStorefront` | boolean | no |  |
| `notifyFollowers` | boolean | no |  |
| `worldConfig` | object | no | A World type's own settings (its configZ in shared branding/event-types.ts); refused on a standard kind. |

```json
{
  "kind": "sale",
  "title": "string",
  "startsAt": "string",
  "publish": true,
  "description": "string",
  "coverImageUrl": "string",
  "endsAt": "string",
  "locationType": "online",
  "locationText": "string",
  "locationUrl": "string",
  "rsvpEnabled": true,
  "capacity": 0,
  "listingIds": [
    "string"
  ],
  "liveStreamId": "string",
  "dropRef": {
    "type": "brand",
    "id": "string"
  },
  "discountCodeId": "string",
  "featureOnStorefront": true,
  "notifyFollowers": true,
  "worldConfig": {}
}
```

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
| `data.locationType` | string | yes |  |
| `data.locationText` | string | no |  |
| `data.locationUrl` | string | no |  |
| `data.status` | string | yes |  |
| `data.phase` | string | yes | One of: `live` \| `upcoming` \| `ended`. |
| `data.rsvpEnabled` | boolean | yes |  |
| `data.capacity` | number | no |  |
| `data.listingIds` | string[] | yes |  |
| `data.liveStreamId` | string | no |  |
| `data.dropRef` | object | no |  |
| `data.dropRef.type` | string | yes | One of: `brand` \| `line`. |
| `data.dropRef.id` | string | yes |  |
| `data.discountCodeId` | string | no |  |
| `data.featureOnStorefront` | boolean | yes |  |
| `data.notifyFollowers` | boolean | yes |  |
| `data.notifiedAt` | string | no |  |
| `data.viewCount` | number | yes |  |
| `data.goingCount` | number | yes |  |
| `data.interestedCount` | number | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |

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
    "locationType": "string",
    "locationText": "string",
    "locationUrl": "string",
    "status": "string",
    "phase": "live",
    "rsvpEnabled": true,
    "capacity": 0,
    "listingIds": [
      "string"
    ],
    "liveStreamId": "string",
    "dropRef": {
      "type": "brand",
      "id": "string"
    },
    "discountCodeId": "string",
    "featureOnStorefront": true,
    "notifyFollowers": true,
    "notifiedAt": "string",
    "viewCount": 0,
    "goingCount": 0,
    "interestedCount": 0,
    "createdAt": "string",
    "updatedAt": "string"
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
curl -X POST "https://crossly.net/api/v1/events" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"kind":"sale","title":"string","startsAt":"string","publish":true,"description":"string","coverImageUrl":"string","endsAt":"string","locationType":"online","locationText":"string","locationUrl":"string","rsvpEnabled":true,"capacity":0,"listingIds":["string"],"liveStreamId":"string","dropRef":{"type":"brand","id":"string"},"discountCodeId":"string","featureOnStorefront":true,"notifyFollowers":true,"worldConfig":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/events', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"kind":"sale","title":"string","startsAt":"string","publish":true,"description":"string","coverImageUrl":"string","endsAt":"string","locationType":"online","locationText":"string","locationUrl":"string","rsvpEnabled":true,"capacity":0,"listingIds":["string"],"liveStreamId":"string","dropRef":{"type":"brand","id":"string"},"discountCodeId":"string","featureOnStorefront":true,"notifyFollowers":true,"worldConfig":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/events",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"kind": "sale", "title": "string", "startsAt": "string", "publish": True, "description": "string", "coverImageUrl": "string", "endsAt": "string", "locationType": "online", "locationText": "string", "locationUrl": "string", "rsvpEnabled": True, "capacity": 0, "listingIds": ["string"], "liveStreamId": "string", "dropRef": {"type": "brand", "id": "string"}, "discountCodeId": "string", "featureOnStorefront": True, "notifyFollowers": True, "worldConfig": {}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/events", strings.NewReader(`{"kind":"sale","title":"string","startsAt":"string","publish":true,"description":"string","coverImageUrl":"string","endsAt":"string","locationType":"online","locationText":"string","locationUrl":"string","rsvpEnabled":true,"capacity":0,"listingIds":["string"],"liveStreamId":"string","dropRef":{"type":"brand","id":"string"},"discountCodeId":"string","featureOnStorefront":true,"notifyFollowers":true,"worldConfig":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/events');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"kind":"sale","title":"string","startsAt":"string","publish":true,"description":"string","coverImageUrl":"string","endsAt":"string","locationType":"online","locationText":"string","locationUrl":"string","rsvpEnabled":true,"capacity":0,"listingIds":["string"],"liveStreamId":"string","dropRef":{"type":"brand","id":"string"},"discountCodeId":"string","featureOnStorefront":true,"notifyFollowers":true,"worldConfig":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/events')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"kind":"sale","title":"string","startsAt":"string","publish":true,"description":"string","coverImageUrl":"string","endsAt":"string","locationType":"online","locationText":"string","locationUrl":"string","rsvpEnabled":true,"capacity":0,"listingIds":["string"],"liveStreamId":"string","dropRef":{"type":"brand","id":"string"},"discountCodeId":"string","featureOnStorefront":true,"notifyFollowers":true,"worldConfig":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/events"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"kind\":\"sale\",\"title\":\"string\",\"startsAt\":\"string\",\"publish\":true,\"description\":\"string\",\"coverImageUrl\":\"string\",\"endsAt\":\"string\",\"locationType\":\"online\",\"locationText\":\"string\",\"locationUrl\":\"string\",\"rsvpEnabled\":true,\"capacity\":0,\"listingIds\":[\"string\"],\"liveStreamId\":\"string\",\"dropRef\":{\"type\":\"brand\",\"id\":\"string\"},\"discountCodeId\":\"string\",\"featureOnStorefront\":true,\"notifyFollowers\":true,\"worldConfig\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createevent](https://crossly.net/docs/ref-createevent). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
