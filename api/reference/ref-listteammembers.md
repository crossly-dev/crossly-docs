<!-- Synced from https://crossly.net/docs/ref-listteammembers.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# List team members with the stores each staffs (search, store, preset, permission, status, last active).

> Read this page on crossly.net: **[crossly.net/docs/ref-listteammembers](https://crossly.net/docs/ref-listteammembers)**, the always-current version.

## List team members with the stores each staffs (search, store, preset, permission, status, last active).

**`GET https://crossly.net/api/v1/team/members`** — List team members with the stores each staffs (search, store, preset, permission, status, last active).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `store` | query | string | no | A store id, or 'all' (members holding the all-stores entry). |
| `role` | query | string | no | A preset id (viewer…admin), 'custom', the account role 'account_admin', or `role:<id>` (a saved team role's followers). |
| `permission` | query | string | no |  |
| `status` | query | string | no | active = reaches at least one store; no_stores = a seat with no store yet. |
| `lastActive` | query | string | no |  |
| `sort` | query | string | no |  |
| `q` | query | string | no |  |
| `page` | query | number | no |  |
| `pageSize` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListTeamMembersItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.memberUserId` | string | yes |  |
| `data.email` | string | no |  |
| `data.displayName` | string | no |  |
| `data.avatarUrl` | string | no |  |
| `data.role` | string | yes |  |
| `data.addedAt` | string | yes |  |
| `data.lastActiveAt` | string | no |  |
| `data.stores` | GetTeamMemberResponseDataStores[] | yes |  |
| `data.stores.storefrontId` | string | no | null = the explicit "All current and future stores" entry. |
| `data.stores.key` | string | yes | The path key: the store id, or 'all'. |
| `data.stores.storeName` | string | yes |  |
| `data.stores.permissions` | string[] | yes |  |
| `data.stores.limits` | object | yes |  |
| `data.stores.preset` | string | no | The preset the permissions match (viewer…admin), null = custom. |
| `data.stores.presetLabel` | string | no |  |
| `data.stores.legacy` | boolean | yes | A grant from before fine permissions (its catalogue scopes decide); saving it makes it explicit. |
| `data.stores.summary` | string | yes |  |
| `data.stores.updatedAt` | string | yes |  |
| `data.stores.roleId` | string | no | The saved team role it follows (team-custom-roles), with its name; null = not following one. |
| `data.stores.roleName` | string | no |  |
| `data.stores.overrides` | string[] | no | What it holds on top of the role (empty when not following one). |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "id": "string",
      "memberUserId": "string",
      "email": "string",
      "displayName": "string",
      "avatarUrl": "string",
      "role": "string",
      "addedAt": "string",
      "lastActiveAt": "string",
      "stores": [
        {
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
        }
      ]
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/team/members" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/team/members', {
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
    "https://crossly.net/api/v1/team/members",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/team/members", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/team/members');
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

uri = URI('https://crossly.net/api/v1/team/members')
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
    .uri(URI.create("https://crossly.net/api/v1/team/members"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listteammembers](https://crossly.net/docs/ref-listteammembers). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
