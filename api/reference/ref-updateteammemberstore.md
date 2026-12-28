<!-- Synced from https://crossly.net/docs/ref-updateteammemberstore.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Set a member's permissions and limits in one store.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateteammemberstore](https://crossly.net/docs/ref-updateteammemberstore)**, the always-current version.

## Set a member's permissions and limits in one store.

**`PUT https://crossly.net/api/v1/team/members/{id}/stores/{store}`** — Set a member's permissions and limits in one store.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |
| `store` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `permissions` | string[] | no | The permissions they hold here. Following a role: the role's are always held, these add to them (overrides). |
| `limits` | object | no |  |
| `limits.refundCapCents` | number | no |  |
| `limits.discountCapPct` | number | no |  |
| `limits.adSpendCapCents` | number | no |  |
| `limits.marketplaces` | string[] | no |  |
| `roleId` | string | no | A saved team role to follow (team-custom-roles): its later edits reach this grant. null/absent = custom. |

```json
{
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
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/team/members/{id}/stores/{store}`.

```json
{
  "data": {
    "member": {
      "id": "string",
      "memberUserId": "string",
      "email": "string",
      "displayName": "string",
      "role": "string"
    },
    "store": {
      "key": "string",
      "storefrontId": "string",
      "name": "string"
    },
    "access": {
      "storefrontId": "string",
      "key": "string",
      "storeName": "string",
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
      "preset": "string",
      "presetLabel": "string",
      "legacy": true,
      "summary": "string",
      "updatedAt": "string",
      "roleId": "string",
      "roleName": "string",
      "overrides": [
        "string"
      ]
    },
    "canEdit": true,
    "ceiling": {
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
      }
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
curl -X PUT "https://crossly.net/api/v1/team/members/{id}/stores/{store}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"permissions":["string"],"limits":{"refundCapCents":0,"discountCapPct":0,"adSpendCapCents":0,"marketplaces":["string"]},"roleId":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/team/members/{id}/stores/{store}', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"permissions":["string"],"limits":{"refundCapCents":0,"discountCapPct":0,"adSpendCapCents":0,"marketplaces":["string"]},"roleId":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/team/members/{id}/stores/{store}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"permissions": ["string"], "limits": {"refundCapCents": 0, "discountCapPct": 0, "adSpendCapCents": 0, "marketplaces": ["string"]}, "roleId": "string"},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/team/members/{id}/stores/{store}", strings.NewReader(`{"permissions":["string"],"limits":{"refundCapCents":0,"discountCapPct":0,"adSpendCapCents":0,"marketplaces":["string"]},"roleId":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/team/members/{id}/stores/{store}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"permissions":["string"],"limits":{"refundCapCents":0,"discountCapPct":0,"adSpendCapCents":0,"marketplaces":["string"]},"roleId":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/team/members/{id}/stores/{store}')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"permissions":["string"],"limits":{"refundCapCents":0,"discountCapPct":0,"adSpendCapCents":0,"marketplaces":["string"]},"roleId":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/team/members/{id}/stores/{store}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"permissions\":[\"string\"],\"limits\":{\"refundCapCents\":0,\"discountCapPct\":0,\"adSpendCapCents\":0,\"marketplaces\":[\"string\"]},\"roleId\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateteammemberstore](https://crossly.net/docs/ref-updateteammemberstore). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
