<!-- Synced from https://crossly.net/docs/ref-getvaultmarketjoint.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your joint vaults and the invitations waiting for you, with the gate (open, missing env), the joint terms in words and what each right allows. A JointVaultsHome object, not a collection.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketjoint](https://crossly.net/docs/ref-getvaultmarketjoint)**, the always-current version.

## Your joint vaults and the invitations waiting for you, with the gate (open, missing env), the joint terms in words and what each right allows. A JointVaultsHome object, not a collection.

**`GET https://crossly.net/api/v1/vault-markets/joint`** — Your joint vaults and the invitations waiting for you, with the gate (open, missing env), the joint terms in words and what each right allows. A JointVaultsHome object, not a collection.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `gate` | object | yes |  |
| `gate.open` | boolean | yes |  |
| `gate.missing` | string[] | yes |  |
| `gate.termsVersion` | string | no |  |
| `gate.terms` | string[] | yes |  |
| `gate.rights` | object | yes |  |
| `gate.rights.full` | string | yes |  |
| `gate.rights.view` | string | yes |  |
| `gate.rights.trade` | string | yes |  |
| `gate.limits` | object | yes |  |
| `gate.limits.maxMembers` | number | yes |  |
| `gate.limits.minActive` | number | yes |  |
| `gate.limits.inviteDays` | number | yes |  |
| `gate.limits.maxUnits` | number | yes |  |
| `vaults` | GetVaultMarketJointResponseVaults[] | yes |  |
| `vaults.id` | string | yes |  |
| `vaults.name` | string | yes |  |
| `vaults.status` | string | yes |  |
| `vaults.rights` | string | yes |  |
| `vaults.members` | number | yes |  |
| `vaults.units` | number | yes |  |
| `vaults.termsCurrent` | boolean | yes |  |
| `vaults.href` | string | yes |  |
| `invitations` | GetVaultMarketJointResponseInvitations[] | yes |  |
| `invitations.id` | string | yes |  |
| `invitations.name` | string | yes |  |
| `invitations.rights` | string | yes |  |
| `invitations.invitedBy` | string | yes |  |
| `invitations.expiresAt` | string | no |  |
| `invitations.members` | number | yes |  |

```json
{
  "gate": {
    "open": true,
    "missing": [
      "string"
    ],
    "termsVersion": "string",
    "terms": [
      "string"
    ],
    "rights": {
      "full": "string",
      "view": "string",
      "trade": "string"
    },
    "limits": {
      "maxMembers": 0,
      "minActive": 0,
      "inviteDays": 0,
      "maxUnits": 0
    }
  },
  "vaults": [
    {
      "id": "string",
      "name": "string",
      "status": "string",
      "rights": "string",
      "members": 0,
      "units": 0,
      "termsCurrent": true,
      "href": "string"
    }
  ],
  "invitations": [
    {
      "id": "string",
      "name": "string",
      "rights": "string",
      "invitedBy": "string",
      "expiresAt": "string",
      "members": 0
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
curl -X GET "https://crossly.net/api/v1/vault-markets/joint" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/joint', {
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
    "https://crossly.net/api/v1/vault-markets/joint",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/joint", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/joint');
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

uri = URI('https://crossly.net/api/v1/vault-markets/joint')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/joint"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketjoint](https://crossly.net/docs/ref-getvaultmarketjoint). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
