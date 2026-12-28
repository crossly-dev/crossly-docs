<!-- Synced from https://crossly.net/docs/ref-updateconnectionemail.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change an email connection: label, watchedPlatforms (null = every marketplace), isActive (false pauses it), or an IMAP server / username / password (the sign-in is verified first).

> Read this page on crossly.net: **[crossly.net/docs/ref-updateconnectionemail](https://crossly.net/docs/ref-updateconnectionemail)**, the always-current version.

## Change an email connection: label, watchedPlatforms (null = every marketplace), isActive (false pauses it), or an IMAP server / username / password (the sign-in is verified first).

**`PATCH https://crossly.net/api/v1/connections/email/{id}`** — Change an email connection: label, watchedPlatforms (null = every marketplace), isActive (false pauses it), or an IMAP server / username / password (the sign-in is verified first).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | string | no |  |
| `watchedPlatforms` | UpdateConnectionEmailImapRequestWatchedPlatformsItem[] | no |  |
| `isActive` | boolean | no |  |
| `host` | string | no |  |
| `port` | integer | no |  |
| `username` | string | no |  |
| `password` | string | no |  |
| `imapPreset` | string | no |  |

```json
{
  "label": "string",
  "watchedPlatforms": [
    "ebay"
  ],
  "isActive": true,
  "host": "string",
  "port": 0,
  "username": "string",
  "password": "string",
  "imapPreset": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.provider` | string | yes |  |
| `data.email` | string | yes |  |
| `data.label` | string | no |  |
| `data.host` | string | no |  |
| `data.port` | number | no |  |
| `data.imapPreset` | string | no |  |
| `data.storefrontId` | string | no |  |
| `data.isActive` | boolean | yes |  |
| `data.paused` | boolean | yes |  |
| `data.pausedAt` | string | no |  |
| `data.watchedPlatforms` | string[] | no | null = every marketplace Crossly reads email from. |
| `data.health` | string | yes | One of: `ok` \| `paused` \| `trouble` \| `needs_reconnect`. |
| `data.healthMessage` | string | no | A sentence of ours (never the server's text), null when healthy. |
| `data.needsReconnect` | boolean | yes |  |
| `data.push` | boolean | yes | Push notifications live (Gmail Pub/Sub, Outlook Graph); else polled every 10 minutes. |
| `data.lastSyncedAt` | string | no |  |
| `data.lastScanAt` | string | no |  |
| `data.lastScanFound` | number | no |  |
| `data.lastErrorAt` | string | no |  |
| `data.createdAt` | string | no |  |

```json
{
  "data": {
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
curl -X PATCH "https://crossly.net/api/v1/connections/email/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"label":"string","watchedPlatforms":["ebay"],"isActive":true,"host":"string","port":0,"username":"string","password":"string","imapPreset":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/connections/email/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"label":"string","watchedPlatforms":["ebay"],"isActive":true,"host":"string","port":0,"username":"string","password":"string","imapPreset":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/connections/email/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"label": "string", "watchedPlatforms": ["ebay"], "isActive": True, "host": "string", "port": 0, "username": "string", "password": "string", "imapPreset": "string"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/connections/email/{id}", strings.NewReader(`{"label":"string","watchedPlatforms":["ebay"],"isActive":true,"host":"string","port":0,"username":"string","password":"string","imapPreset":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/connections/email/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"label":"string","watchedPlatforms":["ebay"],"isActive":true,"host":"string","port":0,"username":"string","password":"string","imapPreset":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/connections/email/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"label":"string","watchedPlatforms":["ebay"],"isActive":true,"host":"string","port":0,"username":"string","password":"string","imapPreset":"string"}'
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
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"label\":\"string\",\"watchedPlatforms\":[\"ebay\"],\"isActive\":true,\"host\":\"string\",\"port\":0,\"username\":\"string\",\"password\":\"string\",\"imapPreset\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateconnectionemail](https://crossly.net/docs/ref-updateconnectionemail). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
