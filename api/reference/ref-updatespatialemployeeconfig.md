<!-- Synced from https://crossly.net/docs/ref-updatespatialemployeeconfig.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create or replace the shop employee in one of your rooms.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatespatialemployeeconfig](https://crossly.net/docs/ref-updatespatialemployeeconfig)**, the always-current version.

## Create or replace the shop employee in one of your rooms.

**`PUT https://crossly.net/api/v1/spatial/employee/config`** — Create or replace the shop employee in one of your rooms.

A full replace, not a patch: every field is written from this body, so read GET /api/v1/spatial/employee/config first and send it back changed. Owner-only — a room this account does not own answers 404, the same as one that does not exist. `brainKind` is idle (stands there), rules (`rules` evaluated in order, first match wins, max 12) or agent (your endpoint decides, and an endpoint URL is then required). A rule is `{ when, afterSeconds?, do: { act, line?, offerId?, itemId? } }`; `when` and `do.act` must come from the published vocabularies and anything else is a 400. NOTHING IN A RULE CARRIES A PRICE — `do.offerId` is a key into your own offers and the server prices it, so an employee can propose a discount it cannot grant. `displayName` and `do.line` must be printable ASCII: they are drawn in the room from a fixed glyph atlas and anything else renders as a floating box, so they are refused rather than silently rewritten. `agentEndpointUrl` is resolved and validated before it is stored — a public-looking hostname that answers with a private address is refused here rather than accepted and then never called. THE SIGNING SECRET IS RETURNED AT MOST ONCE, in the response that MINTS it: when you pass `rotateSecret: true`, or when you set an agent endpoint on a room that had no secret. Store it then — there is no read path that will ever return it again, and `hasAgentSecret` is all any GET will say. Send an Idempotency-Key if you might retry a rotation: without one, a retried rotate mints a SECOND secret and invalidates the one you just received. Saving anything also CLEARS a suspension — if the employee was paused for want of COSM it is back on the floor, and will be paused again by the next refused charge. Note what this endpoint cannot do: it cannot start a conversation. Engagements are emitted by the room as it is drawn, and they are what costs money.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `sceneId` | string | yes |  |
| `enabled` | boolean | yes |  |
| `displayName` | string | yes |  |
| `brainKind` | string | yes | One of: `rules` \| `idle` \| `agent`. |
| `avatarKey` | string | no |  |
| `rules` |  | no | Deliberately `unknown`, exactly as the dashboard route has it. `parseRules` checks every field against the shared trigger/act vocabulary and refuses anything outside it. A zod mirror here would be a second definition of that vocabulary, free to drift from the one the evaluator actually uses. |
| `agentEndpointUrl` | string | no |  |
| `rotateSecret` | boolean | no |  |

```json
{
  "sceneId": "string",
  "enabled": true,
  "displayName": "string",
  "brainKind": "rules",
  "avatarKey": "string",
  "rules": {},
  "agentEndpointUrl": "string",
  "rotateSecret": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.secret` | string | no |  |
| `data.sceneId` | string | yes |  |
| `data.config` | object | yes |  |
| `data.config.brainKind` | string | yes | One of: `rules` \| `idle` \| `agent` \| `byok`. |
| `data.config.rules` | object[] | yes |  |
| `data.config.agentEndpointUrl` | string | no |  |
| `data.config.hasAgentSecret` | boolean | yes | Whether a secret exists, which is all a form needs to know. |
| `data.config.suspendedAt` | string | no |  |
| `data.config.suspendedReason` | string | no |  |
| `data.config.enabled` | boolean | yes |  |
| `data.config.avatarKey` | string | yes |  |
| `data.config.displayName` | string | yes |  |

```json
{
  "data": {
    "secret": "string",
    "sceneId": "string",
    "config": {
      "brainKind": "rules",
      "rules": [
        {}
      ],
      "agentEndpointUrl": "string",
      "hasAgentSecret": true,
      "suspendedAt": "string",
      "suspendedReason": "string",
      "enabled": true,
      "avatarKey": "string",
      "displayName": "string"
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
curl -X PUT "https://crossly.net/api/v1/spatial/employee/config" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"sceneId":"string","enabled":true,"displayName":"string","brainKind":"rules","avatarKey":"string","rules":{},"agentEndpointUrl":"string","rotateSecret":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/spatial/employee/config', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"sceneId":"string","enabled":true,"displayName":"string","brainKind":"rules","avatarKey":"string","rules":{},"agentEndpointUrl":"string","rotateSecret":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/spatial/employee/config",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"sceneId": "string", "enabled": True, "displayName": "string", "brainKind": "rules", "avatarKey": "string", "rules": {}, "agentEndpointUrl": "string", "rotateSecret": True},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/spatial/employee/config", strings.NewReader(`{"sceneId":"string","enabled":true,"displayName":"string","brainKind":"rules","avatarKey":"string","rules":{},"agentEndpointUrl":"string","rotateSecret":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/spatial/employee/config');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"sceneId":"string","enabled":true,"displayName":"string","brainKind":"rules","avatarKey":"string","rules":{},"agentEndpointUrl":"string","rotateSecret":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/spatial/employee/config')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"sceneId":"string","enabled":true,"displayName":"string","brainKind":"rules","avatarKey":"string","rules":{},"agentEndpointUrl":"string","rotateSecret":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/spatial/employee/config"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"sceneId\":\"string\",\"enabled\":true,\"displayName\":\"string\",\"brainKind\":\"rules\",\"avatarKey\":\"string\",\"rules\":{},\"agentEndpointUrl\":\"string\",\"rotateSecret\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatespatialemployeeconfig](https://crossly.net/docs/ref-updatespatialemployeeconfig). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
