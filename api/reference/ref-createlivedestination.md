<!-- Synced from https://crossly.net/docs/ref-createlivedestination.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Add a simulcast destination: platform (youtube | facebook | tiktok | instagram | custom), streamKey, optional label, rtmpUrl (rtmp:// or rtmps://; YouTube, Facebook and Instagram default to their standard server) and enabled (on for new shows, default true). The key is stored encrypted and never returned.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlivedestination](https://crossly.net/docs/ref-createlivedestination)**, the always-current version.

## Add a simulcast destination: platform (youtube | facebook | tiktok | instagram | custom), streamKey, optional label, rtmpUrl (rtmp:// or rtmps://; YouTube, Facebook and Instagram default to their standard server) and enabled (on for new shows, default true). The key is stored encrypted and never returned.

**`POST https://crossly.net/api/v1/live/destinations`** — Add a simulcast destination: platform (youtube | facebook | tiktok | instagram | custom), streamKey, optional label, rtmpUrl (rtmp:// or rtmps://; YouTube, Facebook and Instagram default to their standard server) and enabled (on for new shows, default true). The key is stored encrypted and never returned.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `platform` | string | yes | One of: `custom` \| `facebook` \| `instagram` \| `tiktok` \| `youtube`. |
| `streamKey` | string | yes |  |
| `label` | string | no |  |
| `rtmpUrl` | string | no |  |
| `enabled` | boolean | no |  |

```json
{
  "platform": "custom",
  "streamKey": "string",
  "label": "string",
  "rtmpUrl": "string",
  "enabled": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.storefrontId` | string | yes |  |
| `data.platform` | string | yes |  |
| `data.label` | string | yes |  |
| `data.rtmpUrl` | string | yes |  |
| `data.streamKeyHint` | string | yes | `••••abcd`: the key itself never leaves the server. |
| `data.enabled` | boolean | yes |  |
| `data.lastTestedAt` | string | no |  |
| `data.lastTestOk` | boolean | no |  |
| `data.lastTestError` | string | no |  |
| `data.createdAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "storefrontId": "string",
    "platform": "string",
    "label": "string",
    "rtmpUrl": "string",
    "streamKeyHint": "string",
    "enabled": true,
    "lastTestedAt": "string",
    "lastTestOk": true,
    "lastTestError": "string",
    "createdAt": "string"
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
curl -X POST "https://crossly.net/api/v1/live/destinations" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"platform":"custom","streamKey":"string","label":"string","rtmpUrl":"string","enabled":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/live/destinations', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"platform":"custom","streamKey":"string","label":"string","rtmpUrl":"string","enabled":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/live/destinations",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"platform": "custom", "streamKey": "string", "label": "string", "rtmpUrl": "string", "enabled": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/live/destinations", strings.NewReader(`{"platform":"custom","streamKey":"string","label":"string","rtmpUrl":"string","enabled":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/live/destinations');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"platform":"custom","streamKey":"string","label":"string","rtmpUrl":"string","enabled":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/live/destinations')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"platform":"custom","streamKey":"string","label":"string","rtmpUrl":"string","enabled":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/live/destinations"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"platform\":\"custom\",\"streamKey\":\"string\",\"label\":\"string\",\"rtmpUrl\":\"string\",\"enabled\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlivedestination](https://crossly.net/docs/ref-createlivedestination). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
