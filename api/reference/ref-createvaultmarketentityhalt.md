<!-- Synced from https://crossly.net/docs/ref-createvaultmarketentityhalt.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Admin or risk: the firm kill switch. Halts the entity (no `subaccountId`) or one sub-account: open orders on it are cancelled and no new ones are placed until cleared.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketentityhalt](https://crossly.net/docs/ref-createvaultmarketentityhalt)**, the always-current version.

## Admin or risk: the firm kill switch. Halts the entity (no `subaccountId`) or one sub-account: open orders on it are cancelled and no new ones are placed until cleared.

**`POST https://crossly.net/api/v1/vault-markets/entities/{id}/halts`** — Admin or risk: the firm kill switch. Halts the entity (no `subaccountId`) or one sub-account: open orders on it are cancelled and no new ones are placed until cleared.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `reason` | string | yes |  |
| `subaccountId` | string | no |  |

```json
{
  "reason": "string",
  "subaccountId": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `haltId` | string | yes |  |
| `cancelled` | number | yes |  |
| `view` | object | yes |  |
| `view.entity` | object | yes |  |
| `view.entity.caps` | object | yes |  |
| `view.entity.capsRaised` | boolean | yes |  |
| `view.entity.usdOnly` | boolean | yes |  |
| `view.entity.usdElectedAt` | object | no |  |
| `view.myRole` | string | yes | One of: `viewer` \| `trader` \| `admin` \| `ops` \| `risk`. |
| `view.can` | object | yes |  |
| `view.can.trade` | boolean | yes |  |
| `view.can.manage` | boolean | yes |  |
| `view.can.kill` | boolean | yes |  |
| `view.can.marks` | boolean | yes |  |
| `view.can.read` | boolean | yes |  |
| `view.members` | GetVaultMarketEntityByIdResponseMembers[] | yes |  |
| `view.members.id` | string | yes |  |
| `view.members.userId` | string | yes |  |
| `view.members.email` | string | no |  |
| `view.members.name` | string | no |  |
| `view.members.role` | string | yes |  |
| `view.members.status` | string | yes |  |
| `view.members.invitedAt` | string | yes |  |
| `view.members.acceptedAt` | string | no |  |
| `view.subaccounts` | CreateVaultMarketEntityHaltResponseViewSubaccounts[] | yes |  |
| `view.subaccounts.id` | string | yes |  |
| `view.subaccounts.accountId` | string | yes |  |
| `view.subaccounts.name` | string | yes |  |
| `view.subaccounts.strategyTag` | string | no |  |
| `view.subaccounts.status` | string | yes |  |
| `view.subaccounts.atCustodian` | boolean | yes |  |
| `view.subaccounts.limits` | object | no |  |
| `view.subaccounts.effectiveLimits` | object | yes |  |
| `view.subaccounts.halted` | boolean | yes |  |
| `view.subaccounts.createdAt` | string | yes |  |
| `view.halts` | GetVaultMarketEntityByIdResponseHalts[] | yes |  |
| `view.halts.id` | string | yes |  |
| `view.halts.subaccountId` | string | no |  |
| `view.halts.reason` | string | yes |  |
| `view.halts.createdBy` | string | no |  |
| `view.halts.createdAt` | string | yes |  |

```json
{
  "haltId": "string",
  "cancelled": 0,
  "view": {
    "entity": {
      "caps": {
        "maxOrderNotionalCents": 0,
        "maxUnitsPerKey": 0,
        "maxGrossCents": 0,
        "maxNetCents": 0,
        "maxLeverageX100": 0
      },
      "capsRaised": true,
      "usdOnly": true,
      "usdElectedAt": {}
    },
    "myRole": "viewer",
    "can": {
      "trade": true,
      "manage": true,
      "kill": true,
      "marks": true,
      "read": true
    },
    "members": [
      {
        "id": "string",
        "userId": "string",
        "email": "string",
        "name": "string",
        "role": "string",
        "status": "string",
        "invitedAt": "string",
        "acceptedAt": "string"
      }
    ],
    "subaccounts": [
      {
        "id": "string",
        "accountId": "string",
        "name": "string",
        "strategyTag": "string",
        "status": "string",
        "atCustodian": true,
        "limits": {},
        "effectiveLimits": {},
        "halted": true,
        "createdAt": "string"
      }
    ],
    "halts": [
      {
        "id": "string",
        "subaccountId": "string",
        "reason": "string",
        "createdBy": "string",
        "createdAt": "string"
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
curl -X POST "https://crossly.net/api/v1/vault-markets/entities/{id}/halts" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"reason":"string","subaccountId":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/entities/{id}/halts', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"reason":"string","subaccountId":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/entities/{id}/halts",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"reason": "string", "subaccountId": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/entities/{id}/halts", strings.NewReader(`{"reason":"string","subaccountId":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/entities/{id}/halts');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"reason":"string","subaccountId":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/entities/{id}/halts')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"reason":"string","subaccountId":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/entities/{id}/halts"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"reason\":\"string\",\"subaccountId\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketentityhalt](https://crossly.net/docs/ref-createvaultmarketentityhalt). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
