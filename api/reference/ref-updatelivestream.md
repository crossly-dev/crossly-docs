<!-- Synced from https://crossly.net/docs/ref-updatelivestream.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit a show that has not ended: title, description, cover, category, start time (not once live) or connection method (browser | phone | encoder).

> Read this page on crossly.net: **[crossly.net/docs/ref-updatelivestream](https://crossly.net/docs/ref-updatelivestream)**, the always-current version.

## Edit a show that has not ended: title, description, cover, category, start time (not once live) or connection method (browser | phone | encoder).

**`PATCH https://crossly.net/api/v1/live-streams/{id}`** — Edit a show that has not ended: title, description, cover, category, start time (not once live) or connection method (browser | phone | encoder).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | string | no |  |
| `description` | string | no |  |
| `coverImageUrl` | string | no |  |
| `category` | string | no |  |
| `scheduledAt` | string | no |  |
| `connectionMethod` | string | no | One of: `phone` \| `browser` \| `encoder`. |

```json
{
  "title": "string",
  "description": "string",
  "coverImageUrl": "string",
  "category": "string",
  "scheduledAt": "string",
  "connectionMethod": "phone"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/live-streams`.

```json
{
  "data": {
    "id": "string",
    "title": "string",
    "description": "string",
    "coverImageUrl": "string",
    "category": "string",
    "status": "string",
    "scheduledAt": "string",
    "startedAt": "string",
    "endedAt": "string",
    "replayUrl": "string",
    "pinnedPlatformListingId": "string",
    "connectionMethod": "string",
    "peakViewers": 0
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
curl -X PATCH "https://crossly.net/api/v1/live-streams/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"title":"string","description":"string","coverImageUrl":"string","category":"string","scheduledAt":"string","connectionMethod":"phone"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/live-streams/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"title":"string","description":"string","coverImageUrl":"string","category":"string","scheduledAt":"string","connectionMethod":"phone"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/live-streams/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"title": "string", "description": "string", "coverImageUrl": "string", "category": "string", "scheduledAt": "string", "connectionMethod": "phone"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/live-streams/{id}", strings.NewReader(`{"title":"string","description":"string","coverImageUrl":"string","category":"string","scheduledAt":"string","connectionMethod":"phone"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/live-streams/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"title":"string","description":"string","coverImageUrl":"string","category":"string","scheduledAt":"string","connectionMethod":"phone"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/live-streams/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"title":"string","description":"string","coverImageUrl":"string","category":"string","scheduledAt":"string","connectionMethod":"phone"}'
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
    .uri(URI.create("https://crossly.net/api/v1/live-streams/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"title\":\"string\",\"description\":\"string\",\"coverImageUrl\":\"string\",\"category\":\"string\",\"scheduledAt\":\"string\",\"connectionMethod\":\"phone\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatelivestream](https://crossly.net/docs/ref-updatelivestream). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
