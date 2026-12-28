<!-- Synced from https://crossly.net/docs/ref-createworldexperiencejoin.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Join as the token's owner: a server and a 60-second single-use ticket for wss …/v1/realtime/worlds/{serverId}. 202 while a new server boots.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldexperiencejoin](https://crossly.net/docs/ref-createworldexperiencejoin)**, the always-current version.

## Join as the token's owner: a server and a 60-second single-use ticket for wss …/v1/realtime/worlds/{serverId}. 202 while a new server boots.

**`POST https://crossly.net/api/v1/worlds/experiences/{experienceId}/join`** — Join as the token's owner: a server and a 60-second single-use ticket for wss …/v1/realtime/worlds/{serverId}. 202 while a new server boots.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `placeId` | string | no |  |
| `followUserId` | string | no |  |
| `reservedCode` | string | no |  |
| `testVersionId` | string | no | Studio cloud playtest: join this test version of the place (owner only). |
| `serverId` | string | no | A public server picked from the game page's server list (409 server_full / server_gone when it cannot take you). |
| `platform` | string | no | The client joining (analytics breakdowns + live-ops platform targeting). One of: `app` \| `web` \| `godot`. |
| `clientScripts` | boolean | no | The client runs LocalScripts (03 §3.2): a Crossly World build with the client script engine. |
| `source` | string | no | Where the player came from: plaza, search, share, listing, notification, friend, … (acquisition reports). |
| `pings` | object | no | Round trips the client measured per region (GET …/worlds/regions probe URLs), ms: the join routes to the nearest region with room. |

```json
{
  "placeId": "string",
  "followUserId": "string",
  "reservedCode": "string",
  "testVersionId": "string",
  "serverId": "string",
  "platform": "app",
  "clientScripts": true,
  "source": "string",
  "pings": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.status` | string | yes |  |
| `data.serverId` | string | yes |  |
| `data.experienceId` | string | yes |  |
| `data.placeId` | string | yes |  |
| `data.region` | string | yes |  |
| `data.url` | string | no |  |
| `data.ticket` | string | no |  |
| `data.ticketExpiresAt` | string | no |  |
| `data.protocolVersion` | number | no |  |
| `data.subprotocol` | string | no |  |
| `data.reason` | string | yes |  |
| `data.retryAfterMs` | number | no |  |

```json
{
  "data": {
    "status": "string",
    "serverId": "string",
    "experienceId": "string",
    "placeId": "string",
    "region": "string",
    "url": "string",
    "ticket": "string",
    "ticketExpiresAt": "string",
    "protocolVersion": 0,
    "subprotocol": "string",
    "reason": "string",
    "retryAfterMs": 0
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
curl -X POST "https://crossly.net/api/v1/worlds/experiences/{experienceId}/join" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"placeId":"string","followUserId":"string","reservedCode":"string","testVersionId":"string","serverId":"string","platform":"app","clientScripts":true,"source":"string","pings":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/join', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"placeId":"string","followUserId":"string","reservedCode":"string","testVersionId":"string","serverId":"string","platform":"app","clientScripts":true,"source":"string","pings":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/join",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"placeId": "string", "followUserId": "string", "reservedCode": "string", "testVersionId": "string", "serverId": "string", "platform": "app", "clientScripts": True, "source": "string", "pings": {}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/join", strings.NewReader(`{"placeId":"string","followUserId":"string","reservedCode":"string","testVersionId":"string","serverId":"string","platform":"app","clientScripts":true,"source":"string","pings":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/join');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"placeId":"string","followUserId":"string","reservedCode":"string","testVersionId":"string","serverId":"string","platform":"app","clientScripts":true,"source":"string","pings":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/join')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"placeId":"string","followUserId":"string","reservedCode":"string","testVersionId":"string","serverId":"string","platform":"app","clientScripts":true,"source":"string","pings":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/join"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"placeId\":\"string\",\"followUserId\":\"string\",\"reservedCode\":\"string\",\"testVersionId\":\"string\",\"serverId\":\"string\",\"platform\":\"app\",\"clientScripts\":true,\"source\":\"string\",\"pings\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldexperiencejoin](https://crossly.net/docs/ref-createworldexperiencejoin). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
