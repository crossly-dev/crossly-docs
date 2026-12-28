<!-- Synced from https://crossly.net/docs/ref-updateteamalertrouting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Set who gets one alert group's alerts in a store (teammates, the owner, channels).

> Read this page on crossly.net: **[crossly.net/docs/ref-updateteamalertrouting](https://crossly.net/docs/ref-updateteamalertrouting)**, the always-current version.

## Set who gets one alert group's alerts in a store (teammates, the owner, channels).

**`PATCH https://crossly.net/api/v1/team/alert-routing`** — Set who gets one alert group's alerts in a store (teammates, the owner, channels).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `group` | string | yes | The alert group (sales, listings, accounts, automations, vault, business, rentals, growth). |
| `memberUserIds` | string[] | yes | The teammates (user ids) who get this group's alerts in the store; [] = nobody but the owner. |
| `storefrontId` | string | no | The store; absent = the store this request works in (X-Storefront-Id), else the default store. |
| `includeOwner` | boolean | no | Whether the owner still gets them too (default true). |
| `channels` | object | no | false on a channel = the routed teammates never get this group on it. |
| `channels.email` | boolean | no |  |
| `channels.push` | boolean | no |  |
| `channels.inApp` | boolean | no |  |

```json
{
  "group": "string",
  "memberUserIds": [
    "string"
  ],
  "storefrontId": "string",
  "includeOwner": true,
  "channels": {
    "email": true,
    "push": true,
    "inApp": true
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.storefrontId` | string | yes |  |
| `data.storeName` | string | yes |  |
| `data.canManage` | boolean | yes | The owner, or a teammate with team.manage in this store. |
| `data.members` | GetTeamAlertRoutingResponseDataMembers[] | yes | The teammates who work in this store (who may be picked). |
| `data.members.userId` | string | yes |  |
| `data.members.name` | string | yes |  |
| `data.members.email` | string | no |  |
| `data.groups` | UpdateTeamAlertRoutingResponseDataGroups[] | yes |  |
| `data.groups.rule` | object | yes |  |
| `data.groups.id` | string | yes |  |
| `data.groups.label` | string | yes |  |
| `data.groups.description` | string | yes |  |

```json
{
  "data": {
    "storefrontId": "string",
    "storeName": "string",
    "canManage": true,
    "members": [
      {
        "userId": "string",
        "name": "string",
        "email": "string"
      }
    ],
    "groups": [
      {
        "rule": {},
        "id": "string",
        "label": "string",
        "description": "string"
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
curl -X PATCH "https://crossly.net/api/v1/team/alert-routing" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"group":"string","memberUserIds":["string"],"storefrontId":"string","includeOwner":true,"channels":{"email":true,"push":true,"inApp":true}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/team/alert-routing', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"group":"string","memberUserIds":["string"],"storefrontId":"string","includeOwner":true,"channels":{"email":true,"push":true,"inApp":true}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/team/alert-routing",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"group": "string", "memberUserIds": ["string"], "storefrontId": "string", "includeOwner": True, "channels": {"email": True, "push": True, "inApp": True}},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/team/alert-routing", strings.NewReader(`{"group":"string","memberUserIds":["string"],"storefrontId":"string","includeOwner":true,"channels":{"email":true,"push":true,"inApp":true}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/team/alert-routing');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"group":"string","memberUserIds":["string"],"storefrontId":"string","includeOwner":true,"channels":{"email":true,"push":true,"inApp":true}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/team/alert-routing')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"group":"string","memberUserIds":["string"],"storefrontId":"string","includeOwner":true,"channels":{"email":true,"push":true,"inApp":true}}'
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
    .uri(URI.create("https://crossly.net/api/v1/team/alert-routing"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"group\":\"string\",\"memberUserIds\":[\"string\"],\"storefrontId\":\"string\",\"includeOwner\":true,\"channels\":{\"email\":true,\"push\":true,\"inApp\":true}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateteamalertrouting](https://crossly.net/docs/ref-updateteamalertrouting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
