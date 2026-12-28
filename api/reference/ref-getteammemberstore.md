<!-- Synced from https://crossly.net/docs/ref-getteammemberstore.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A member's permissions and limits in one store (`all` = all current and future stores).

> Read this page on crossly.net: **[crossly.net/docs/ref-getteammemberstore](https://crossly.net/docs/ref-getteammemberstore)**, the always-current version.

## A member's permissions and limits in one store (`all` = all current and future stores).

**`GET https://crossly.net/api/v1/team/members/{id}/stores/{store}`** — A member's permissions and limits in one store (`all` = all current and future stores).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |
| `store` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.member` | object | yes |  |
| `data.member.id` | string | yes |  |
| `data.member.memberUserId` | string | yes |  |
| `data.member.email` | string | no |  |
| `data.member.displayName` | string | no |  |
| `data.member.role` | string | yes |  |
| `data.store` | object | yes |  |
| `data.store.key` | string | yes |  |
| `data.store.storefrontId` | string | no |  |
| `data.store.name` | string | yes |  |
| `data.access` | object | no | null when they are not in this store yet (the page then adds them). |
| `data.access.storefrontId` | string | no | null = the explicit "All current and future stores" entry. |
| `data.access.key` | string | yes | The path key: the store id, or 'all'. |
| `data.access.storeName` | string | yes |  |
| `data.access.permissions` | string[] | yes |  |
| `data.access.limits` | object | yes |  |
| `data.access.preset` | string | no | The preset the permissions match (viewer…admin), null = custom. |
| `data.access.presetLabel` | string | no |  |
| `data.access.legacy` | boolean | yes | A grant from before fine permissions (its catalogue scopes decide); saving it makes it explicit. |
| `data.access.summary` | string | yes |  |
| `data.access.updatedAt` | string | yes |  |
| `data.access.roleId` | string | no | The saved team role it follows (team-custom-roles), with its name; null = not following one. |
| `data.access.roleName` | string | no |  |
| `data.access.overrides` | string[] | no | What it holds on top of the role (empty when not following one). |
| `data.canEdit` | boolean | yes |  |
| `data.ceiling` | object | no | For a delegating teammate: the most they can give here (null = the owner, no ceiling). |
| `data.ceiling.permissions` | string[] | yes |  |
| `data.ceiling.limits` | object | yes |  |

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
curl -X GET "https://crossly.net/api/v1/team/members/{id}/stores/{store}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/team/members/{id}/stores/{store}', {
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
    "https://crossly.net/api/v1/team/members/{id}/stores/{store}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/team/members/{id}/stores/{store}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/team/members/{id}/stores/{store}');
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

uri = URI('https://crossly.net/api/v1/team/members/{id}/stores/{store}')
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
    .uri(URI.create("https://crossly.net/api/v1/team/members/{id}/stores/{store}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getteammemberstore](https://crossly.net/docs/ref-getteammemberstore). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
