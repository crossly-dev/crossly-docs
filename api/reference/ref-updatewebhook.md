<!-- Synced from https://crossly.net/docs/ref-updatewebhook.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit a webhook: name, description, events, enabled, eventDelivery, and its destination fields (url, botToken, chatId, channel, headers). The type never changes.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatewebhook](https://crossly.net/docs/ref-updatewebhook)**, the always-current version.

## Edit a webhook: name, description, events, enabled, eventDelivery, and its destination fields (url, botToken, chatId, channel, headers). The type never changes.

**`PATCH https://crossly.net/api/v1/webhooks/{id}`** — Edit a webhook: name, description, events, enabled, eventDelivery, and its destination fields (url, botToken, chatId, channel, headers). The type never changes.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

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
| `eventDelivery` | boolean | no |  |
| `enabled` | boolean | no |  |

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
  "eventDelivery": true,
  "enabled": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `webhook` | object | yes |  |
| `webhook.url` | string | yes |  |
| `webhook.description` | string | no |  |
| `webhook.id` | string | yes |  |
| `webhook.kind` | string | yes | One of: `json` \| `teams` \| `telegram` \| `discord` \| `slack` \| `google_chat` \| `mattermost` \| `basecamp` \| `zapier`. |
| `webhook.name` | string | no |  |
| `webhook.createdAt` | string | yes |  |
| `webhook.storefrontId` | string | no |  |
| `webhook.enabled` | boolean | yes |  |
| `webhook.consecutiveFailures` | number | yes |  |
| `webhook.lastError` | string | no |  |
| `webhook.lastErrorAt` | string | no |  |
| `webhook.events` | string[] | yes |  |
| `webhook.oauthAppId` | string | no |  |
| `webhook.secretRotatedAt` | string | no |  |
| `webhook.lastDeliveryAt` | string | no |  |
| `webhook.destination` | object | yes |  |
| `webhook.eventDelivery` | boolean | yes |  |
| `webhook.hasBotToken` | boolean | yes |  |
| `webhook.headerNames` | string[] | yes | json: the custom header NAMES (values are credentials and never leave the api). |

```json
{
  "webhook": {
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
curl -X PATCH "https://crossly.net/api/v1/webhooks/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"kind":"json","url":"string","botToken":"string","chatId":"string","channel":"string","headers":{},"events":["string"],"description":"string","name":"string","eventDelivery":true,"enabled":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/webhooks/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"kind":"json","url":"string","botToken":"string","chatId":"string","channel":"string","headers":{},"events":["string"],"description":"string","name":"string","eventDelivery":true,"enabled":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/webhooks/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"kind": "json", "url": "string", "botToken": "string", "chatId": "string", "channel": "string", "headers": {}, "events": ["string"], "description": "string", "name": "string", "eventDelivery": True, "enabled": True},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/webhooks/{id}", strings.NewReader(`{"kind":"json","url":"string","botToken":"string","chatId":"string","channel":"string","headers":{},"events":["string"],"description":"string","name":"string","eventDelivery":true,"enabled":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/webhooks/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"kind":"json","url":"string","botToken":"string","chatId":"string","channel":"string","headers":{},"events":["string"],"description":"string","name":"string","eventDelivery":true,"enabled":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/webhooks/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"kind":"json","url":"string","botToken":"string","chatId":"string","channel":"string","headers":{},"events":["string"],"description":"string","name":"string","eventDelivery":true,"enabled":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/webhooks/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"kind\":\"json\",\"url\":\"string\",\"botToken\":\"string\",\"chatId\":\"string\",\"channel\":\"string\",\"headers\":{},\"events\":[\"string\"],\"description\":\"string\",\"name\":\"string\",\"eventDelivery\":true,\"enabled\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatewebhook](https://crossly.net/docs/ref-updatewebhook). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
