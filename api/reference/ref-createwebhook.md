<!-- Synced from https://crossly.net/docs/ref-createwebhook.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Register a webhook of any type (kind: json|slack|discord|teams|telegram|google_chat|mattermost|basecamp|zapier; default json). eventDelivery false = automation only (notify.* steps). Returns the signing secret once (json).

> Read this page on crossly.net: **[crossly.net/docs/ref-createwebhook](https://crossly.net/docs/ref-createwebhook)**, the always-current version.

## Register a webhook of any type (kind: json|slack|discord|teams|telegram|google_chat|mattermost|basecamp|zapier; default json). eventDelivery false = automation only (notify.* steps). Returns the signing secret once (json).

**`POST https://crossly.net/api/v1/webhooks`** — Register a webhook of any type (kind: json|slack|discord|teams|telegram|google_chat|mattermost|basecamp|zapier; default json). eventDelivery false = automation only (notify.* steps). Returns the signing secret once (json).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `kind` | string | no | One of: `json` \| `teams` \| `telegram` \| `discord` \| `slack` \| `google_chat` \| `mattermost` \| `basecamp` \| `zapier`. |
| `url` | string | no |  |
| `botToken` | string | no |  |
| `chatId` | string | no |  |
| `channel` | string | no |  |
| `headers` | object | no | json only: extra request headers (e.g. Authorization) sent with notify.* calls and http.request credentials. |
| `events` | string[] | no |  |
| `description` | string | no |  |
| `name` | string | no |  |
| `eventDelivery` | boolean | no | false = automation only (selectable by notify.* steps, hears no events). |

```json
{
  "kind": "json",
  "url": "string",
  "botToken": "string",
  "chatId": "string",
  "channel": "string",
  "headers": {},
  "events": [
    "string"
  ],
  "description": "string",
  "name": "string",
  "eventDelivery": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `secret` | string | no |  |
| `url` | string | yes |  |
| `description` | string | no |  |
| `id` | string | yes |  |
| `kind` | string | yes | One of: `json` \| `teams` \| `telegram` \| `discord` \| `slack` \| `google_chat` \| `mattermost` \| `basecamp` \| `zapier`. |
| `name` | string | no |  |
| `createdAt` | string | yes |  |
| `storefrontId` | string | no |  |
| `enabled` | boolean | yes |  |
| `consecutiveFailures` | number | yes |  |
| `lastError` | string | no |  |
| `lastErrorAt` | string | no |  |
| `events` | string[] | yes |  |
| `oauthAppId` | string | no |  |
| `secretRotatedAt` | string | no |  |
| `lastDeliveryAt` | string | no |  |
| `destination` | object | yes |  |
| `eventDelivery` | boolean | yes |  |
| `hasBotToken` | boolean | yes |  |
| `headerNames` | string[] | yes | json: the custom header NAMES (values are credentials and never leave the api). |

```json
{
  "secret": "string",
  "url": "string",
  "description": "string",
  "id": "string",
  "kind": "json",
  "name": "string",
  "createdAt": "2024-01-01T00:00:00Z",
  "storefrontId": "string",
  "enabled": true,
  "consecutiveFailures": 0,
  "lastError": "string",
  "lastErrorAt": "2024-01-01T00:00:00Z",
  "events": [
    "string"
  ],
  "oauthAppId": "string",
  "secretRotatedAt": "2024-01-01T00:00:00Z",
  "lastDeliveryAt": "2024-01-01T00:00:00Z",
  "destination": {},
  "eventDelivery": true,
  "hasBotToken": true,
  "headerNames": [
    "string"
  ]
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
curl -X POST "https://crossly.net/api/v1/webhooks" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"kind":"json","url":"string","botToken":"string","chatId":"string","channel":"string","headers":{},"events":["string"],"description":"string","name":"string","eventDelivery":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/webhooks', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"kind":"json","url":"string","botToken":"string","chatId":"string","channel":"string","headers":{},"events":["string"],"description":"string","name":"string","eventDelivery":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/webhooks",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"kind": "json", "url": "string", "botToken": "string", "chatId": "string", "channel": "string", "headers": {}, "events": ["string"], "description": "string", "name": "string", "eventDelivery": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/webhooks", strings.NewReader(`{"kind":"json","url":"string","botToken":"string","chatId":"string","channel":"string","headers":{},"events":["string"],"description":"string","name":"string","eventDelivery":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/webhooks');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"kind":"json","url":"string","botToken":"string","chatId":"string","channel":"string","headers":{},"events":["string"],"description":"string","name":"string","eventDelivery":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/webhooks')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"kind":"json","url":"string","botToken":"string","chatId":"string","channel":"string","headers":{},"events":["string"],"description":"string","name":"string","eventDelivery":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/webhooks"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"kind\":\"json\",\"url\":\"string\",\"botToken\":\"string\",\"chatId\":\"string\",\"channel\":\"string\",\"headers\":{},\"events\":[\"string\"],\"description\":\"string\",\"name\":\"string\",\"eventDelivery\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createwebhook](https://crossly.net/docs/ref-createwebhook). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
