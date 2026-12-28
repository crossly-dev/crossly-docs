<!-- Synced from https://crossly.net/docs/ref-createworldexperiencetransferrequest.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Ask another Crossly account (handle or email) to take over a 3D game you own. One waiting request per game; it expires after 14 days.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldexperiencetransferrequest](https://crossly.net/docs/ref-createworldexperiencetransferrequest)**, the always-current version.

## Ask another Crossly account (handle or email) to take over a 3D game you own. One waiting request per game; it expires after 14 days.

**`POST https://crossly.net/api/v1/worlds/experiences/{experienceId}/transfer-requests`** — Ask another Crossly account (handle or email) to take over a 3D game you own. One waiting request per game; it expires after 14 days.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `to` | string | yes |  |
| `note` | string | no |  |

```json
{
  "to": "string",
  "note": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.experienceId` | string | yes |  |
| `data.gameName` | string | yes |  |
| `data.direction` | string | yes | incoming = you were asked; outgoing = you asked. One of: `incoming` \| `outgoing`. |
| `data.from` | object | yes |  |
| `data.from.userId` | string | yes |  |
| `data.from.handle` | string | no |  |
| `data.from.displayName` | string | no |  |
| `data.to` | object | yes |  |
| `data.to.userId` | string | yes |  |
| `data.to.handle` | string | no |  |
| `data.to.displayName` | string | no |  |
| `data.status` | string | yes | The effective status (a lapsed pending request reads as expired). One of: `expired` \| `pending` \| `cancelled` \| `accepted` \| `declined`. |
| `data.note` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.expiresAt` | string | yes |  |
| `data.decidedAt` | string | no |  |
| `data.actions` | ListWorldTransferRequestsItemActionsItem[] | yes | What the caller may do now. |

```json
{
  "data": {
    "id": "string",
    "experienceId": "string",
    "gameName": "string",
    "direction": "incoming",
    "from": {
      "userId": "string",
      "handle": "string",
      "displayName": "string"
    },
    "to": {
      "userId": "string",
      "handle": "string",
      "displayName": "string"
    },
    "status": "expired",
    "note": "string",
    "createdAt": "string",
    "expiresAt": "string",
    "decidedAt": "string",
    "actions": [
      "accept"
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
curl -X POST "https://crossly.net/api/v1/worlds/experiences/{experienceId}/transfer-requests" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"to":"string","note":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/transfer-requests', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"to":"string","note":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/transfer-requests",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"to": "string", "note": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/transfer-requests", strings.NewReader(`{"to":"string","note":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/transfer-requests');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"to":"string","note":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/transfer-requests')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"to":"string","note":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/transfer-requests"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"to\":\"string\",\"note\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldexperiencetransferrequest](https://crossly.net/docs/ref-createworldexperiencetransferrequest). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
