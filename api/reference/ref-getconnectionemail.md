<!-- Synced from https://crossly.net/docs/ref-getconnectionemail.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One email connection: health, last scan, the marketplaces it watches and its 7-day counts.

> Read this page on crossly.net: **[crossly.net/docs/ref-getconnectionemail](https://crossly.net/docs/ref-getconnectionemail)**, the always-current version.

## One email connection: health, last scan, the marketplaces it watches and its 7-day counts.

**`GET https://crossly.net/api/v1/connections/email/{id}`** — One email connection: health, last scan, the marketplaces it watches and its 7-day counts.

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
| `data.mailbox` | object | yes |  |
| `data.mailbox.id` | string | yes |  |
| `data.mailbox.provider` | string | yes |  |
| `data.mailbox.email` | string | yes |  |
| `data.mailbox.label` | string | no |  |
| `data.mailbox.host` | string | no |  |
| `data.mailbox.port` | number | no |  |
| `data.mailbox.imapPreset` | string | no |  |
| `data.mailbox.storefrontId` | string | no |  |
| `data.mailbox.isActive` | boolean | yes |  |
| `data.mailbox.paused` | boolean | yes |  |
| `data.mailbox.pausedAt` | string | no |  |
| `data.mailbox.watchedPlatforms` | string[] | no | null = every marketplace Crossly reads email from. |
| `data.mailbox.health` | string | yes | One of: `ok` \| `paused` \| `trouble` \| `needs_reconnect`. |
| `data.mailbox.healthMessage` | string | no | A sentence of ours (never the server's text), null when healthy. |
| `data.mailbox.needsReconnect` | boolean | yes |  |
| `data.mailbox.push` | boolean | yes | Push notifications live (Gmail Pub/Sub, Outlook Graph); else polled every 10 minutes. |
| `data.mailbox.lastSyncedAt` | string | no |  |
| `data.mailbox.lastScanAt` | string | no |  |
| `data.mailbox.lastScanFound` | number | no |  |
| `data.mailbox.lastErrorAt` | string | no |  |
| `data.mailbox.createdAt` | string | no |  |
| `data.stats` | object | yes |  |
| `data.stats.last7d` | number | yes | Marketplace emails picked up in the last 7 days. |
| `data.stats.matched7d` | number | yes | Of those, recognised by a template. |
| `data.stats.waiting` | number | yes | Waiting on the seller's confirmation, any age. |
| `data.stats.lastEmailAt` | string | no |  |

```json
{
  "data": {
    "mailbox": {
      "id": "string",
      "provider": "string",
      "email": "string",
      "label": "string",
      "host": "string",
      "port": 0,
      "imapPreset": "string",
      "storefrontId": "string",
      "isActive": true,
      "paused": true,
      "pausedAt": "string",
      "watchedPlatforms": [
        "string"
      ],
      "health": "ok",
      "healthMessage": "string",
      "needsReconnect": true,
      "push": true,
      "lastSyncedAt": "string",
      "lastScanAt": "string",
      "lastScanFound": 0,
      "lastErrorAt": "string",
      "createdAt": "string"
    },
    "stats": {
      "last7d": 0,
      "matched7d": 0,
      "waiting": 0,
      "lastEmailAt": "string"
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
curl -X GET "https://crossly.net/api/v1/connections/email/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/connections/email/{id}', {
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
    "https://crossly.net/api/v1/connections/email/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/connections/email/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/connections/email/{id}');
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

uri = URI('https://crossly.net/api/v1/connections/email/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/connections/email/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getconnectionemail](https://crossly.net/docs/ref-getconnectionemail). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
