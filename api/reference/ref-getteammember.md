<!-- Synced from https://crossly.net/docs/ref-getteammember.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One team member: added, last active and the stores they staff.

> Read this page on crossly.net: **[crossly.net/docs/ref-getteammember](https://crossly.net/docs/ref-getteammember)**, the always-current version.

## One team member: added, last active and the stores they staff.

**`GET https://crossly.net/api/v1/team/members/{id}`** — One team member: added, last active and the stores they staff.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.addableStores` | GetTeamMemberResponseDataAddableStores[] | yes | Stores the caller could add them to (not yet granted, and the caller may manage). |
| `data.addableStores.id` | string | yes |  |
| `data.addableStores.name` | string | yes |  |
| `data.addableStores.status` | string | yes |  |
| `data.addableStores.key` | string | yes |  |
| `data.canAddAllStores` | boolean | yes | Whether "All current and future stores" can be added (owner only, not held yet). |
| `data.canRemove` | boolean | yes | Remove from the whole team: the owner's alone. |
| `data.manageable` | object | yes | Per store key: whether the caller may change or remove that store's access. |
| `data.isSelf` | boolean | yes |  |
| `data.governance` | object | yes |  |
| `data.governance.accessExpiresAt` | string | no | ISO; null = no end date. |
| `data.governance.workingHours` | object | no |  |
| `data.governance.accessSummary` | string | yes | "Ends Dec 3, 2026" / "No end date". |
| `data.governance.hoursSummary` | string | yes | "Mon–Fri, 09:00–17:00 (America/New_York)" / "Any time". |
| `data.governance.state` | string | yes | Right now, by the seat's own rules (the business's two-step rule is on the security page). One of: `active` \| `access_expired` \| `outside_working_hours`. |
| `data.governance.canManage` | boolean | yes | Only the owner changes them. |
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

```json
{
  "data": {
    "addableStores": [
      {
        "id": "string",
        "name": "string",
        "status": "string",
        "key": "string"
      }
    ],
    "canAddAllStores": true,
    "canRemove": true,
    "manageable": {},
    "isSelf": true,
    "governance": {
      "accessExpiresAt": "string",
      "workingHours": {
        "tz": "string",
        "days": [
          {}
        ],
        "start": "string",
        "end": "string"
      },
      "accessSummary": "string",
      "hoursSummary": "string",
      "state": "active",
      "canManage": true
    },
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
curl -X GET "https://crossly.net/api/v1/team/members/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/team/members/{id}', {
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
    "https://crossly.net/api/v1/team/members/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/team/members/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/team/members/{id}');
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

uri = URI('https://crossly.net/api/v1/team/members/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/team/members/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getteammember](https://crossly.net/docs/ref-getteammember). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
