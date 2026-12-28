<!-- Synced from https://crossly.net/docs/ref-getlivestreamdestination.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Where the show is re-broadcast: every destination of its store with on (sent there), status (off | pending | live | waiting | error | ended | unsupported) and error, plus the show page URL and the overlay line pointing viewers elsewhere back to Crossly's chat and checkout.

> Read this page on crossly.net: **[crossly.net/docs/ref-getlivestreamdestination](https://crossly.net/docs/ref-getlivestreamdestination)**, the always-current version.

## Where the show is re-broadcast: every destination of its store with on (sent there), status (off | pending | live | waiting | error | ended | unsupported) and error, plus the show page URL and the overlay line pointing viewers elsewhere back to Crossly's chat and checkout.

**`GET https://crossly.net/api/v1/live-streams/{id}/destinations`** — Where the show is re-broadcast: every destination of its store with on (sent there), status (off | pending | live | waiting | error | ended | unsupported) and error, plus the show page URL and the overlay line pointing viewers elsewhere back to Crossly's chat and checkout.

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
| `data.streamId` | string | yes |  |
| `data.supported` | boolean | yes |  |
| `data.showUrl` | string | yes | The show page viewers on other platforms are sent to, and the overlay line that says so. |
| `data.overlayText` | string | yes |  |
| `data.destinations` | GetLiveStreamDestinationResponseDataDestinations[] | yes |  |
| `data.destinations.on` | boolean | yes | Sending this show there. |
| `data.destinations.status` | string | yes | One of: `error` \| `off` \| `live` \| `pending` \| `ended` \| `unsupported` \| `waiting`. |
| `data.destinations.error` | string | no |  |
| `data.destinations.id` | string | yes |  |
| `data.destinations.storefrontId` | string | yes |  |
| `data.destinations.platform` | string | yes |  |
| `data.destinations.label` | string | yes |  |
| `data.destinations.rtmpUrl` | string | yes |  |
| `data.destinations.streamKeyHint` | string | yes | `••••abcd`: the key itself never leaves the server. |
| `data.destinations.enabled` | boolean | yes |  |
| `data.destinations.lastTestedAt` | string | no |  |
| `data.destinations.lastTestOk` | boolean | no |  |
| `data.destinations.lastTestError` | string | no |  |
| `data.destinations.createdAt` | string | yes |  |

```json
{
  "data": {
    "streamId": "string",
    "supported": true,
    "showUrl": "string",
    "overlayText": "string",
    "destinations": [
      {
        "on": true,
        "status": "error",
        "error": "string",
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
curl -X GET "https://crossly.net/api/v1/live-streams/{id}/destinations" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/live-streams/{id}/destinations', {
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
    "https://crossly.net/api/v1/live-streams/{id}/destinations",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/live-streams/{id}/destinations", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/live-streams/{id}/destinations');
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

uri = URI('https://crossly.net/api/v1/live-streams/{id}/destinations')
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
    .uri(URI.create("https://crossly.net/api/v1/live-streams/{id}/destinations"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getlivestreamdestination](https://crossly.net/docs/ref-getlivestreamdestination). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
