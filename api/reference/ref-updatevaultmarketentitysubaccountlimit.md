<!-- Synced from https://crossly.net/docs/ref-updatevaultmarketentitysubaccountlimit.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Admin: set a sub-account's limits (per-order notional, units per key, gross, net, leverage), held to the entity's caps. `limits: null` clears them.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatevaultmarketentitysubaccountlimit](https://crossly.net/docs/ref-updatevaultmarketentitysubaccountlimit)**, the always-current version.

## Admin: set a sub-account's limits (per-order notional, units per key, gross, net, leverage), held to the entity's caps. `limits: null` clears them.

**`PUT https://crossly.net/api/v1/vault-markets/entities/{id}/subaccounts/{subId}/limits`** — Admin: set a sub-account's limits (per-order notional, units per key, gross, net, leverage), held to the entity's caps. `limits: null` clears them.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |
| `subId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `limits` | object | no |  |
| `limits.maxOrderNotionalCents` | number | no |  |
| `limits.maxUnitsPerKey` | number | no |  |
| `limits.maxGrossCents` | number | no |  |
| `limits.maxNetCents` | number | no |  |
| `limits.maxLeverageX100` | number | no |  |

```json
{
  "limits": {
    "maxOrderNotionalCents": 0,
    "maxUnitsPerKey": 0,
    "maxGrossCents": 0,
    "maxNetCents": 0,
    "maxLeverageX100": 0
  }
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
curl -X PUT "https://crossly.net/api/v1/vault-markets/entities/{id}/subaccounts/{subId}/limits" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"limits":{"maxOrderNotionalCents":0,"maxUnitsPerKey":0,"maxGrossCents":0,"maxNetCents":0,"maxLeverageX100":0}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/entities/{id}/subaccounts/{subId}/limits', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"limits":{"maxOrderNotionalCents":0,"maxUnitsPerKey":0,"maxGrossCents":0,"maxNetCents":0,"maxLeverageX100":0}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/vault-markets/entities/{id}/subaccounts/{subId}/limits",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"limits": {"maxOrderNotionalCents": 0, "maxUnitsPerKey": 0, "maxGrossCents": 0, "maxNetCents": 0, "maxLeverageX100": 0}},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/vault-markets/entities/{id}/subaccounts/{subId}/limits", strings.NewReader(`{"limits":{"maxOrderNotionalCents":0,"maxUnitsPerKey":0,"maxGrossCents":0,"maxNetCents":0,"maxLeverageX100":0}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/entities/{id}/subaccounts/{subId}/limits');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"limits":{"maxOrderNotionalCents":0,"maxUnitsPerKey":0,"maxGrossCents":0,"maxNetCents":0,"maxLeverageX100":0}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/entities/{id}/subaccounts/{subId}/limits')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"limits":{"maxOrderNotionalCents":0,"maxUnitsPerKey":0,"maxGrossCents":0,"maxNetCents":0,"maxLeverageX100":0}}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/entities/{id}/subaccounts/{subId}/limits"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"limits\":{\"maxOrderNotionalCents\":0,\"maxUnitsPerKey\":0,\"maxGrossCents\":0,\"maxNetCents\":0,\"maxLeverageX100\":0}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatevaultmarketentitysubaccountlimit](https://crossly.net/docs/ref-updatevaultmarketentitysubaccountlimit). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
