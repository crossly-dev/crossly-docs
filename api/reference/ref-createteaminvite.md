<!-- Synced from https://crossly.net/docs/ref-createteaminvite.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Invite someone to one or more stores, each with its permissions; returns the one-time accept URL.

> Read this page on crossly.net: **[crossly.net/docs/ref-createteaminvite](https://crossly.net/docs/ref-createteaminvite)**, the always-current version.

## Invite someone to one or more stores, each with its permissions; returns the one-time accept URL.

**`POST https://crossly.net/api/v1/team/invites`** — Invite someone to one or more stores, each with its permissions; returns the one-time accept URL.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `inviteeEmail` | string | yes |  |
| `stores` | CreateTeamMemberStoreRequest[] | yes |  |
| `stores.store` | string | yes |  |
| `stores.permissions` | string[] | no | The permissions they hold here. Following a role: the role's are always held, these add to them (overrides). |
| `stores.limits` | object | no |  |
| `stores.limits.refundCapCents` | number | no |  |
| `stores.limits.discountCapPct` | number | no |  |
| `stores.limits.adSpendCapCents` | number | no |  |
| `stores.limits.marketplaces` | string[] | no |  |
| `stores.roleId` | string | no | A saved team role to follow (team-custom-roles): its later edits reach this grant. null/absent = custom. |

```json
{
  "inviteeEmail": "string",
  "stores": [
    {
      "store": "string",
      "permissions": [
        "string"
      ],
      "limits": {
        "refundCapCents": 0,
        "discountCapPct": 0,
        "adSpendCapCents": 0,
        "marketplaces": [
          "string"
        ]
      },
      "roleId": "string"
    }
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.inviteeEmail` | string | yes |  |
| `data.stores` | CreateTeamInviteResponseDataStores[] | yes |  |
| `data.stores.storefrontId` | string | no |  |
| `data.expiresAt` | string | yes |  |
| `data.acceptUrl` | string | no |  |

```json
{
  "data": {
    "id": "string",
    "inviteeEmail": "string",
    "stores": [
      {
        "storefrontId": "string"
      }
    ],
    "expiresAt": "string",
    "acceptUrl": "string"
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
curl -X POST "https://crossly.net/api/v1/team/invites" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"inviteeEmail":"string","stores":[{"store":"string","permissions":["string"],"limits":{"refundCapCents":0,"discountCapPct":0,"adSpendCapCents":0,"marketplaces":["string"]},"roleId":"string"}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/team/invites', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"inviteeEmail":"string","stores":[{"store":"string","permissions":["string"],"limits":{"refundCapCents":0,"discountCapPct":0,"adSpendCapCents":0,"marketplaces":["string"]},"roleId":"string"}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/team/invites",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"inviteeEmail": "string", "stores": [{"store": "string", "permissions": ["string"], "limits": {"refundCapCents": 0, "discountCapPct": 0, "adSpendCapCents": 0, "marketplaces": ["string"]}, "roleId": "string"}]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/team/invites", strings.NewReader(`{"inviteeEmail":"string","stores":[{"store":"string","permissions":["string"],"limits":{"refundCapCents":0,"discountCapPct":0,"adSpendCapCents":0,"marketplaces":["string"]},"roleId":"string"}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/team/invites');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"inviteeEmail":"string","stores":[{"store":"string","permissions":["string"],"limits":{"refundCapCents":0,"discountCapPct":0,"adSpendCapCents":0,"marketplaces":["string"]},"roleId":"string"}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/team/invites')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"inviteeEmail":"string","stores":[{"store":"string","permissions":["string"],"limits":{"refundCapCents":0,"discountCapPct":0,"adSpendCapCents":0,"marketplaces":["string"]},"roleId":"string"}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/team/invites"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"inviteeEmail\":\"string\",\"stores\":[{\"store\":\"string\",\"permissions\":[\"string\"],\"limits\":{\"refundCapCents\":0,\"discountCapPct\":0,\"adSpendCapCents\":0,\"marketplaces\":[\"string\"]},\"roleId\":\"string\"}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createteaminvite](https://crossly.net/docs/ref-createteaminvite). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
