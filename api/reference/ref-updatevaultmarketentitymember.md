<!-- Synced from https://crossly.net/docs/ref-updatevaultmarketentitymember.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Admin: change a member's role, limits or sub-accounts. The last admin cannot be demoted.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatevaultmarketentitymember](https://crossly.net/docs/ref-updatevaultmarketentitymember)**, the always-current version.

## Admin: change a member's role, limits or sub-accounts. The last admin cannot be demoted.

**`PATCH https://crossly.net/api/v1/vault-markets/entities/{id}/members/{memberId}`** — Admin: change a member's role, limits or sub-accounts. The last admin cannot be demoted.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |
| `memberId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `role` | string | no | One of: `viewer` \| `trader` \| `admin` \| `ops` \| `risk`. |
| `limits` | object | no |  |
| `limits.maxOrderNotionalCents` | number | no |  |
| `limits.maxUnitsPerKey` | number | no |  |
| `limits.maxGrossCents` | number | no |  |
| `limits.maxNetCents` | number | no |  |
| `limits.maxLeverageX100` | number | no |  |
| `subaccountIds` | string[] | no |  |

```json
{
  "role": "viewer",
  "limits": {
    "maxOrderNotionalCents": 0,
    "maxUnitsPerKey": 0,
    "maxGrossCents": 0,
    "maxNetCents": 0,
    "maxLeverageX100": 0
  },
  "subaccountIds": [
    "string"
  ]
}
```

### Responses

**200** — OK

Fields: as for `200` of `PUT /v1/vault-markets/entities/{id}/usd-election`.

```json
{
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
      "effectiveLimits": {
        "maxOrderNotionalCents": 0,
        "maxUnitsPerKey": 0,
        "maxGrossCents": 0,
        "maxNetCents": 0,
        "maxLeverageX100": 0
      },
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
curl -X PATCH "https://crossly.net/api/v1/vault-markets/entities/{id}/members/{memberId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"role":"viewer","limits":{"maxOrderNotionalCents":0,"maxUnitsPerKey":0,"maxGrossCents":0,"maxNetCents":0,"maxLeverageX100":0},"subaccountIds":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/entities/{id}/members/{memberId}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"role":"viewer","limits":{"maxOrderNotionalCents":0,"maxUnitsPerKey":0,"maxGrossCents":0,"maxNetCents":0,"maxLeverageX100":0},"subaccountIds":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/vault-markets/entities/{id}/members/{memberId}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"role": "viewer", "limits": {"maxOrderNotionalCents": 0, "maxUnitsPerKey": 0, "maxGrossCents": 0, "maxNetCents": 0, "maxLeverageX100": 0}, "subaccountIds": ["string"]},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/vault-markets/entities/{id}/members/{memberId}", strings.NewReader(`{"role":"viewer","limits":{"maxOrderNotionalCents":0,"maxUnitsPerKey":0,"maxGrossCents":0,"maxNetCents":0,"maxLeverageX100":0},"subaccountIds":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/entities/{id}/members/{memberId}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"role":"viewer","limits":{"maxOrderNotionalCents":0,"maxUnitsPerKey":0,"maxGrossCents":0,"maxNetCents":0,"maxLeverageX100":0},"subaccountIds":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/entities/{id}/members/{memberId}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"role":"viewer","limits":{"maxOrderNotionalCents":0,"maxUnitsPerKey":0,"maxGrossCents":0,"maxNetCents":0,"maxLeverageX100":0},"subaccountIds":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/entities/{id}/members/{memberId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"role\":\"viewer\",\"limits\":{\"maxOrderNotionalCents\":0,\"maxUnitsPerKey\":0,\"maxGrossCents\":0,\"maxNetCents\":0,\"maxLeverageX100\":0},\"subaccountIds\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatevaultmarketentitymember](https://crossly.net/docs/ref-updatevaultmarketentitymember). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
