<!-- Synced from https://crossly.net/docs/ref-createlivestreamnextlineup.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Put a vaulted unit on the block: its Crossly listing joins the end of your next scheduled show, shipping from the vault when it sells. The unit must be one you sent in, on the shelf, with its item live on Crossly.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlivestreamnextlineup](https://crossly.net/docs/ref-createlivestreamnextlineup)**, the always-current version.

## Put a vaulted unit on the block: its Crossly listing joins the end of your next scheduled show, shipping from the vault when it sells. The unit must be one you sent in, on the shelf, with its item live on Crossly.

**`POST https://crossly.net/api/v1/live-streams/next/lineup`** — Put a vaulted unit on the block: its Crossly listing joins the end of your next scheduled show, shipping from the vault when it sells. The unit must be one you sent in, on the shelf, with its item live on Crossly.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `vaultItemId` | string | yes |  |

```json
{
  "vaultItemId": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.items` | UpdateLiveStreamLineupItem[] | yes |  |
| `data.items.platformListingId` | string | yes |  |
| `data.items.position` | number | yes |  |
| `data.items.slug` | string | no |  |
| `data.items.title` | string | no |  |
| `data.items.priceCents` | number | yes |  |
| `data.items.imageUrl` | string | no |  |
| `data.items.available` | boolean | yes |  |
| `data.items.pinned` | boolean | yes |  |
| `data.items.fromVault` | boolean | yes |  |
| `data.streamId` | string | yes |  |
| `data.streamTitle` | string | yes |  |
| `data.scheduledAt` | string | yes |  |
| `data.platformListingId` | string | yes |  |

```json
{
  "data": {
    "items": [
      {
        "platformListingId": "string",
        "position": 0,
        "slug": "string",
        "title": "string",
        "priceCents": 0,
        "imageUrl": "string",
        "available": true,
        "pinned": true,
        "fromVault": true
      }
    ],
    "streamId": "string",
    "streamTitle": "string",
    "scheduledAt": "string",
    "platformListingId": "string"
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
curl -X POST "https://crossly.net/api/v1/live-streams/next/lineup" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"vaultItemId":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/live-streams/next/lineup', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"vaultItemId":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/live-streams/next/lineup",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"vaultItemId": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/live-streams/next/lineup", strings.NewReader(`{"vaultItemId":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/live-streams/next/lineup');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"vaultItemId":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/live-streams/next/lineup')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"vaultItemId":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/live-streams/next/lineup"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"vaultItemId\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlivestreamnextlineup](https://crossly.net/docs/ref-createlivestreamnextlineup). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
