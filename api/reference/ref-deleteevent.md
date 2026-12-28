<!-- Synced from https://crossly.net/docs/ref-deleteevent.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Delete a draft, or cancel a published event (its page then says it was called off).

> Read this page on crossly.net: **[crossly.net/docs/ref-deleteevent](https://crossly.net/docs/ref-deleteevent)**, the always-current version.

## Delete a draft, or cancel a published event (its page then says it was called off).

**`DELETE https://crossly.net/api/v1/events/{id}`** — Delete a draft, or cancel a published event (its page then says it was called off).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.deleted` | boolean | yes |  |
| `data.event` | object | no |  |
| `data.event.id` | string | yes |  |
| `data.event.slug` | string | yes |  |
| `data.event.kind` | string | yes |  |
| `data.event.title` | string | yes |  |
| `data.event.description` | string | no |  |
| `data.event.coverImageUrl` | string | no |  |
| `data.event.startsAt` | string | yes |  |
| `data.event.endsAt` | string | no |  |
| `data.event.locationType` | string | yes |  |
| `data.event.locationText` | string | no |  |
| `data.event.locationUrl` | string | no |  |
| `data.event.status` | string | yes |  |
| `data.event.phase` | string | yes | One of: `live` \| `upcoming` \| `ended`. |
| `data.event.rsvpEnabled` | boolean | yes |  |
| `data.event.capacity` | number | no |  |
| `data.event.listingIds` | string[] | yes |  |
| `data.event.liveStreamId` | string | no |  |
| `data.event.dropRef` | object | no |  |
| `data.event.discountCodeId` | string | no |  |
| `data.event.featureOnStorefront` | boolean | yes |  |
| `data.event.notifyFollowers` | boolean | yes |  |
| `data.event.notifiedAt` | string | no |  |
| `data.event.viewCount` | number | yes |  |
| `data.event.goingCount` | number | yes |  |
| `data.event.interestedCount` | number | yes |  |
| `data.event.createdAt` | string | yes |  |
| `data.event.updatedAt` | string | yes |  |

```json
{
  "data": {
    "deleted": true,
    "event": {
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
curl -X DELETE "https://crossly.net/api/v1/events/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/events/{id}', {
  method: 'DELETE',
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
    "DELETE",
    "https://crossly.net/api/v1/events/{id}",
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
	req, _ := http.NewRequest("DELETE", "https://crossly.net/api/v1/events/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/events/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'DELETE');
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

uri = URI('https://crossly.net/api/v1/events/{id}')
req = Net::HTTP::Delete.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/events/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("DELETE", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-deleteevent](https://crossly.net/docs/ref-deleteevent). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
