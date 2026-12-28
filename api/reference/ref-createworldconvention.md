<!-- Synced from https://crossly.net/docs/ref-createworldconvention.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Host a convention in one of your rooms: title, dates, tables and how sellers get one (invite, free, a fee in cents, or a revenue share in basis points).

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldconvention](https://crossly.net/docs/ref-createworldconvention)**, the always-current version.

## Host a convention in one of your rooms: title, dates, tables and how sellers get one (invite, free, a fee in cents, or a revenue share in basis points).

**`POST https://crossly.net/api/v1/world/conventions`** — Host a convention in one of your rooms: title, dates, tables and how sellers get one (invite, free, a fee in cents, or a revenue share in basis points).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `sceneId` | string | yes |  |
| `title` | string | yes |  |
| `startsAt` |  | yes |  |
| `endsAt` |  | yes |  |
| `entryModel` | string | yes | One of: `free` \| `fee` \| `invite` \| `revenue_share`. |
| `categorySlug` | string | no |  |
| `entryFeeCents` | number | no |  |
| `revenueShareBps` | number | no |  |
| `tableCount` | number | no |  |

```json
{
  "sceneId": "string",
  "title": "string",
  "startsAt": {},
  "endsAt": {},
  "entryModel": "free",
  "categorySlug": "string",
  "entryFeeCents": 0,
  "revenueShareBps": 0,
  "tableCount": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.description` | string | no |  |
| `data.status` | string | yes | One of: `draft` \| `live` \| `open` \| `cancelled` \| `ended`. |
| `data.id` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.storefrontId` | string | no |  |
| `data.title` | string | yes |  |
| `data.endsAt` | string | yes |  |
| `data.startsAt` | string | yes |  |
| `data.timezone` | string | yes |  |
| `data.categorySlug` | string | no |  |
| `data.theme` | string | yes |  |
| `data.sellerEventId` | string | no |  |
| `data.sceneId` | string | yes |  |
| `data.hostUserId` | string | yes |  |
| `data.entryModel` | string | yes | One of: `free` \| `fee` \| `invite` \| `revenue_share`. |
| `data.entryFeeCents` | number | no |  |
| `data.revenueShareBps` | number | no |  |
| `data.tableCount` | number | yes |  |
| `data.venueBookingId` | string | no |  |
| `data.opensHour` | number | yes |  |
| `data.closesHour` | number | yes |  |
| `data.floorPlanVersion` | number | yes |  |
| `data.bookingMode` | string | yes |  |
| `data.walkIns` | number | yes |  |

```json
{
  "data": {
    "description": "string",
    "status": "draft",
    "id": "string",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z",
    "storefrontId": "string",
    "title": "string",
    "endsAt": "2024-01-01T00:00:00Z",
    "startsAt": "2024-01-01T00:00:00Z",
    "timezone": "string",
    "categorySlug": "string",
    "theme": "string",
    "sellerEventId": "string",
    "sceneId": "string",
    "hostUserId": "string",
    "entryModel": "free",
    "entryFeeCents": 0,
    "revenueShareBps": 0,
    "tableCount": 0,
    "venueBookingId": "string",
    "opensHour": 0,
    "closesHour": 0,
    "floorPlanVersion": 0,
    "bookingMode": "string",
    "walkIns": 0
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
curl -X POST "https://crossly.net/api/v1/world/conventions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"sceneId":"string","title":"string","startsAt":{},"endsAt":{},"entryModel":"free","categorySlug":"string","entryFeeCents":0,"revenueShareBps":0,"tableCount":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/conventions', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"sceneId":"string","title":"string","startsAt":{},"endsAt":{},"entryModel":"free","categorySlug":"string","entryFeeCents":0,"revenueShareBps":0,"tableCount":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/world/conventions",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"sceneId": "string", "title": "string", "startsAt": {}, "endsAt": {}, "entryModel": "free", "categorySlug": "string", "entryFeeCents": 0, "revenueShareBps": 0, "tableCount": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/world/conventions", strings.NewReader(`{"sceneId":"string","title":"string","startsAt":{},"endsAt":{},"entryModel":"free","categorySlug":"string","entryFeeCents":0,"revenueShareBps":0,"tableCount":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/conventions');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"sceneId":"string","title":"string","startsAt":{},"endsAt":{},"entryModel":"free","categorySlug":"string","entryFeeCents":0,"revenueShareBps":0,"tableCount":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/world/conventions')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"sceneId":"string","title":"string","startsAt":{},"endsAt":{},"entryModel":"free","categorySlug":"string","entryFeeCents":0,"revenueShareBps":0,"tableCount":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/world/conventions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"sceneId\":\"string\",\"title\":\"string\",\"startsAt\":{},\"endsAt\":{},\"entryModel\":\"free\",\"categorySlug\":\"string\",\"entryFeeCents\":0,\"revenueShareBps\":0,\"tableCount\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldconvention](https://crossly.net/docs/ref-createworldconvention). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
