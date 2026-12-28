<!-- Synced from https://crossly.net/docs/ref-createworldspaceevent.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# As host or co-host, put an event on: title, kind, optional about, ISO start and end with offset.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldspaceevent](https://crossly.net/docs/ref-createworldspaceevent)**, the always-current version.

## As host or co-host, put an event on: title, kind, optional about, ISO start and end with offset.

**`POST https://crossly.net/api/v1/world/spaces/{slug}/events`** — As host or co-host, put an event on: title, kind, optional about, ISO start and end with offset.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | string | yes |  |
| `kind` | string | yes | One of: `live_sale` \| `meetup` \| `trade_night` \| `tournament` \| `show_and_tell` \| `drive` \| `slab_reveal`. |
| `startsAt` | string | yes |  |
| `endsAt` | string | yes |  |
| `about` | string | no |  |
| `clubOnly` | boolean | no |  |

```json
{
  "title": "string",
  "kind": "live_sale",
  "startsAt": "string",
  "endsAt": "string",
  "about": "string",
  "clubOnly": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.kind` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.title` | string | yes |  |
| `data.endsAt` | string | yes |  |
| `data.cancelledAt` | string | no |  |
| `data.startsAt` | string | yes |  |
| `data.createdBy` | string | no |  |
| `data.about` | string | no |  |
| `data.spaceId` | string | yes |  |
| `data.remindedAt` | string | no |  |
| `data.clubOnly` | boolean | yes |  |

```json
{
  "data": {
    "id": "string",
    "kind": "string",
    "createdAt": "2024-01-01T00:00:00Z",
    "title": "string",
    "endsAt": "2024-01-01T00:00:00Z",
    "cancelledAt": "2024-01-01T00:00:00Z",
    "startsAt": "2024-01-01T00:00:00Z",
    "createdBy": "string",
    "about": "string",
    "spaceId": "string",
    "remindedAt": "2024-01-01T00:00:00Z",
    "clubOnly": true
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
curl -X POST "https://crossly.net/api/v1/world/spaces/{slug}/events" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"title":"string","kind":"live_sale","startsAt":"string","endsAt":"string","about":"string","clubOnly":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/spaces/{slug}/events', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"title":"string","kind":"live_sale","startsAt":"string","endsAt":"string","about":"string","clubOnly":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/world/spaces/{slug}/events",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"title": "string", "kind": "live_sale", "startsAt": "string", "endsAt": "string", "about": "string", "clubOnly": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/world/spaces/{slug}/events", strings.NewReader(`{"title":"string","kind":"live_sale","startsAt":"string","endsAt":"string","about":"string","clubOnly":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/spaces/{slug}/events');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"title":"string","kind":"live_sale","startsAt":"string","endsAt":"string","about":"string","clubOnly":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/world/spaces/{slug}/events')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"title":"string","kind":"live_sale","startsAt":"string","endsAt":"string","about":"string","clubOnly":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/world/spaces/{slug}/events"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"title\":\"string\",\"kind\":\"live_sale\",\"startsAt\":\"string\",\"endsAt\":\"string\",\"about\":\"string\",\"clubOnly\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldspaceevent](https://crossly.net/docs/ref-createworldspaceevent). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
