<!-- Synced from https://crossly.net/docs/ref-updateevent.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit an event. Omitted fields are unchanged; null clears.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateevent](https://crossly.net/docs/ref-updateevent)**, the always-current version.

## Edit an event. Omitted fields are unchanged; null clears.

**`PATCH https://crossly.net/api/v1/events/{id}`** — Edit an event. Omitted fields are unchanged; null clears.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `kind` | string | no | One of: `sale` \| `other` \| `party` \| `drop` \| `live_show` \| `launch` \| `pack_break` \| `scavenger_hunt` \| `convention` \| `meetup` \| `pop_up` \| `workshop`. |
| `title` | string | no |  |
| `description` | string | no |  |
| `coverImageUrl` | string | no |  |
| `startsAt` | string | no |  |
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
  "description": "string",
  "coverImageUrl": "string",
  "startsAt": "string",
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

Fields: as for `200` of `POST /v1/events`.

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
curl -X PATCH "https://crossly.net/api/v1/events/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"kind":"sale","title":"string","description":"string","coverImageUrl":"string","startsAt":"string","endsAt":"string","locationType":"online","locationText":"string","locationUrl":"string","rsvpEnabled":true,"capacity":0,"listingIds":["string"],"liveStreamId":"string","dropRef":{"type":"brand","id":"string"},"discountCodeId":"string","featureOnStorefront":true,"notifyFollowers":true,"worldConfig":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/events/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"kind":"sale","title":"string","description":"string","coverImageUrl":"string","startsAt":"string","endsAt":"string","locationType":"online","locationText":"string","locationUrl":"string","rsvpEnabled":true,"capacity":0,"listingIds":["string"],"liveStreamId":"string","dropRef":{"type":"brand","id":"string"},"discountCodeId":"string","featureOnStorefront":true,"notifyFollowers":true,"worldConfig":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/events/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"kind": "sale", "title": "string", "description": "string", "coverImageUrl": "string", "startsAt": "string", "endsAt": "string", "locationType": "online", "locationText": "string", "locationUrl": "string", "rsvpEnabled": True, "capacity": 0, "listingIds": ["string"], "liveStreamId": "string", "dropRef": {"type": "brand", "id": "string"}, "discountCodeId": "string", "featureOnStorefront": True, "notifyFollowers": True, "worldConfig": {}},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/events/{id}", strings.NewReader(`{"kind":"sale","title":"string","description":"string","coverImageUrl":"string","startsAt":"string","endsAt":"string","locationType":"online","locationText":"string","locationUrl":"string","rsvpEnabled":true,"capacity":0,"listingIds":["string"],"liveStreamId":"string","dropRef":{"type":"brand","id":"string"},"discountCodeId":"string","featureOnStorefront":true,"notifyFollowers":true,"worldConfig":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/events/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"kind":"sale","title":"string","description":"string","coverImageUrl":"string","startsAt":"string","endsAt":"string","locationType":"online","locationText":"string","locationUrl":"string","rsvpEnabled":true,"capacity":0,"listingIds":["string"],"liveStreamId":"string","dropRef":{"type":"brand","id":"string"},"discountCodeId":"string","featureOnStorefront":true,"notifyFollowers":true,"worldConfig":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/events/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"kind":"sale","title":"string","description":"string","coverImageUrl":"string","startsAt":"string","endsAt":"string","locationType":"online","locationText":"string","locationUrl":"string","rsvpEnabled":true,"capacity":0,"listingIds":["string"],"liveStreamId":"string","dropRef":{"type":"brand","id":"string"},"discountCodeId":"string","featureOnStorefront":true,"notifyFollowers":true,"worldConfig":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/events/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"kind\":\"sale\",\"title\":\"string\",\"description\":\"string\",\"coverImageUrl\":\"string\",\"startsAt\":\"string\",\"endsAt\":\"string\",\"locationType\":\"online\",\"locationText\":\"string\",\"locationUrl\":\"string\",\"rsvpEnabled\":true,\"capacity\":0,\"listingIds\":[\"string\"],\"liveStreamId\":\"string\",\"dropRef\":{\"type\":\"brand\",\"id\":\"string\"},\"discountCodeId\":\"string\",\"featureOnStorefront\":true,\"notifyFollowers\":true,\"worldConfig\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateevent](https://crossly.net/docs/ref-updateevent). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
