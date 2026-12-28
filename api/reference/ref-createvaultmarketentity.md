<!-- Synced from https://crossly.net/docs/ref-createvaultmarketentity.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Open an entity account: you become its admin and the custodian partner starts KYB (its own flow; Crossly keeps only its reference). Needs a verified ID and the custodian (503 names what is missing).

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketentity](https://crossly.net/docs/ref-createvaultmarketentity)**, the always-current version.

## Open an entity account: you become its admin and the custodian partner starts KYB (its own flow; Crossly keeps only its reference). Needs a verified ID and the custodian (503 names what is missing).

**`POST https://crossly.net/api/v1/vault-markets/entities`** — Open an entity account: you become its admin and the custodian partner starts KYB (its own flow; Crossly keeps only its reference). Needs a verified ID and the custodian (503 names what is missing).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `legalName` | string | yes |  |
| `entityType` | string | yes | One of: `llc` \| `lp` \| `corp` \| `trust` \| `spv`. |
| `jurisdiction` | string | yes |  |
| `lei` | string | no |  |
| `taxClassification` | string | no |  |

```json
{
  "legalName": "string",
  "entityType": "llc",
  "jurisdiction": "string",
  "lei": "string",
  "taxClassification": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `onboardingUrl` | string | no |  |
| `entity` | object | yes |  |
| `entity.caps` | object | yes |  |
| `entity.caps.maxOrderNotionalCents` | number | no | Per-order notional, cents. |
| `entity.caps.maxUnitsPerKey` | number | no | Units of one key held or working at once. |
| `entity.caps.maxGrossCents` | number | no | Gross (long + short) and net exposure at the mark, cents. |
| `entity.caps.maxNetCents` | number | no |  |
| `entity.caps.maxLeverageX100` | number | no | 100 = no leverage. |
| `entity.capsRaised` | boolean | yes |  |
| `entity.usdOnly` | boolean | yes |  |
| `entity.usdElectedAt` | object | no |  |
| `myRole` | string | yes | One of: `viewer` \| `trader` \| `admin` \| `ops` \| `risk`. |
| `can` | object | yes |  |
| `can.trade` | boolean | yes |  |
| `can.manage` | boolean | yes |  |
| `can.kill` | boolean | yes |  |
| `can.marks` | boolean | yes |  |
| `can.read` | boolean | yes |  |
| `members` | GetVaultMarketEntityByIdResponseMembers[] | yes |  |
| `members.id` | string | yes |  |
| `members.userId` | string | yes |  |
| `members.email` | string | no |  |
| `members.name` | string | no |  |
| `members.role` | string | yes |  |
| `members.status` | string | yes |  |
| `members.invitedAt` | string | yes |  |
| `members.acceptedAt` | string | no |  |
| `subaccounts` | GetVaultMarketEntityByIdResponseSubaccounts[] | yes |  |
| `subaccounts.id` | string | yes |  |
| `subaccounts.accountId` | string | yes |  |
| `subaccounts.name` | string | yes |  |
| `subaccounts.strategyTag` | string | no |  |
| `subaccounts.status` | string | yes |  |
| `subaccounts.atCustodian` | boolean | yes |  |
| `subaccounts.limits` | object | no |  |
| `subaccounts.effectiveLimits` | object | yes |  |
| `subaccounts.effectiveLimits.maxOrderNotionalCents` | number | no | Per-order notional, cents. |
| `subaccounts.effectiveLimits.maxUnitsPerKey` | number | no | Units of one key held or working at once. |
| `subaccounts.effectiveLimits.maxGrossCents` | number | no | Gross (long + short) and net exposure at the mark, cents. |
| `subaccounts.effectiveLimits.maxNetCents` | number | no |  |
| `subaccounts.effectiveLimits.maxLeverageX100` | number | no | 100 = no leverage. |
| `subaccounts.halted` | boolean | yes |  |
| `subaccounts.createdAt` | string | yes |  |
| `halts` | GetVaultMarketEntityByIdResponseHalts[] | yes |  |
| `halts.id` | string | yes |  |
| `halts.subaccountId` | string | no |  |
| `halts.reason` | string | yes |  |
| `halts.createdBy` | string | no |  |
| `halts.createdAt` | string | yes |  |

```json
{
  "onboardingUrl": "string",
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
curl -X POST "https://crossly.net/api/v1/vault-markets/entities" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"legalName":"string","entityType":"llc","jurisdiction":"string","lei":"string","taxClassification":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/entities', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"legalName":"string","entityType":"llc","jurisdiction":"string","lei":"string","taxClassification":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/entities",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"legalName": "string", "entityType": "llc", "jurisdiction": "string", "lei": "string", "taxClassification": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/entities", strings.NewReader(`{"legalName":"string","entityType":"llc","jurisdiction":"string","lei":"string","taxClassification":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/entities');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"legalName":"string","entityType":"llc","jurisdiction":"string","lei":"string","taxClassification":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/entities')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"legalName":"string","entityType":"llc","jurisdiction":"string","lei":"string","taxClassification":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/entities"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"legalName\":\"string\",\"entityType\":\"llc\",\"jurisdiction\":\"string\",\"lei\":\"string\",\"taxClassification\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketentity](https://crossly.net/docs/ref-createvaultmarketentity). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
