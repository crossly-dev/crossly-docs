<!-- Synced from https://crossly.net/docs/ref-createvaultmarketentitysubaccount.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Admin: open a sub-account once the custodian approved the entity; its limits are held to the entity's caps.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketentitysubaccount](https://crossly.net/docs/ref-createvaultmarketentitysubaccount)**, the always-current version.

## Admin: open a sub-account once the custodian approved the entity; its limits are held to the entity's caps.

**`POST https://crossly.net/api/v1/vault-markets/entities/{id}/subaccounts`** — Admin: open a sub-account once the custodian approved the entity; its limits are held to the entity's caps.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `strategyTag` | string | no |  |
| `limits` | object | no |  |
| `limits.maxOrderNotionalCents` | number | no |  |
| `limits.maxUnitsPerKey` | number | no |  |
| `limits.maxGrossCents` | number | no |  |
| `limits.maxNetCents` | number | no |  |
| `limits.maxLeverageX100` | number | no |  |

```json
{
  "name": "string",
  "strategyTag": "string",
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
curl -X POST "https://crossly.net/api/v1/vault-markets/entities/{id}/subaccounts" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","strategyTag":"string","limits":{"maxOrderNotionalCents":0,"maxUnitsPerKey":0,"maxGrossCents":0,"maxNetCents":0,"maxLeverageX100":0}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/entities/{id}/subaccounts', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","strategyTag":"string","limits":{"maxOrderNotionalCents":0,"maxUnitsPerKey":0,"maxGrossCents":0,"maxNetCents":0,"maxLeverageX100":0}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/entities/{id}/subaccounts",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "strategyTag": "string", "limits": {"maxOrderNotionalCents": 0, "maxUnitsPerKey": 0, "maxGrossCents": 0, "maxNetCents": 0, "maxLeverageX100": 0}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/entities/{id}/subaccounts", strings.NewReader(`{"name":"string","strategyTag":"string","limits":{"maxOrderNotionalCents":0,"maxUnitsPerKey":0,"maxGrossCents":0,"maxNetCents":0,"maxLeverageX100":0}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/entities/{id}/subaccounts');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","strategyTag":"string","limits":{"maxOrderNotionalCents":0,"maxUnitsPerKey":0,"maxGrossCents":0,"maxNetCents":0,"maxLeverageX100":0}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/entities/{id}/subaccounts')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","strategyTag":"string","limits":{"maxOrderNotionalCents":0,"maxUnitsPerKey":0,"maxGrossCents":0,"maxNetCents":0,"maxLeverageX100":0}}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/entities/{id}/subaccounts"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"strategyTag\":\"string\",\"limits\":{\"maxOrderNotionalCents\":0,\"maxUnitsPerKey\":0,\"maxGrossCents\":0,\"maxNetCents\":0,\"maxLeverageX100\":0}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketentitysubaccount](https://crossly.net/docs/ref-createvaultmarketentitysubaccount). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
