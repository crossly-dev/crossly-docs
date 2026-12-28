<!-- Synced from https://crossly.net/docs/ref-getvaultmarketjointbyid.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One joint vault (active members only): members and rights, the units in it at the mark with each owner of record, totals, recent joint trades, and the activity from the audit trail.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketjointbyid](https://crossly.net/docs/ref-getvaultmarketjointbyid)**, the always-current version.

## One joint vault (active members only): members and rights, the units in it at the mark with each owner of record, totals, recent joint trades, and the activity from the audit trail.

**`GET https://crossly.net/api/v1/vault-markets/joint/{id}`** — One joint vault (active members only): members and rights, the units in it at the mark with each owner of record, totals, recent joint trades, and the activity from the audit trail.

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
| `id` | string | yes |  |
| `name` | string | yes |  |
| `status` | string | yes |  |
| `createdAt` | string | yes |  |
| `me` | object | yes |  |
| `me.rights` | string | yes |  |
| `me.termsCurrent` | boolean | yes |  |
| `me.canTrade` | boolean | yes |  |
| `me.canManage` | boolean | yes |  |
| `members` | GetVaultMarketJointByIdResponseMembers[] | yes |  |
| `members.userId` | string | yes |  |
| `members.name` | string | yes |  |
| `members.rights` | string | yes |  |
| `members.status` | string | yes |  |
| `members.joinedAt` | string | no |  |
| `members.expiresAt` | string | no |  |
| `units` | GetVaultMarketJointByIdResponseUnits[] | yes |  |
| `units.vaultItemId` | string | yes |  |
| `units.name` | string | yes |  |
| `units.imageUrl` | string | no |  |
| `units.grade` | string | no |  |
| `units.condition` | string | yes |  |
| `units.bookKey` | string | no |  |
| `units.ownerUserId` | string | yes |  |
| `units.ownerName` | string | yes |  |
| `units.mine` | boolean | yes |  |
| `units.onBook` | boolean | yes |  |
| `units.markCents` | number | no |  |
| `units.valueCents` | number | yes |  |
| `units.valueSource` | string | yes | One of: `none` \| `mark` \| `insured` \| `declared`. |
| `totals` | object | yes |  |
| `totals.units` | number | yes |  |
| `totals.valueCents` | number | yes |  |
| `totals.unpriced` | number | yes |  |
| `trades` | GetVaultMarketJointByIdResponseTrades[] | yes |  |
| `trades.initiatorName` | string | yes |  |
| `trades.ownerName` | string | yes |  |
| `trades.id` | string | yes |  |
| `trades.side` | string | yes | One of: `buy` \| `sell`. |
| `trades.bookKey` | string | yes |  |
| `trades.quantity` | number | yes |  |
| `trades.limitCents` | number | yes |  |
| `trades.status` | string | yes |  |
| `trades.refuseReason` | string | no |  |
| `trades.orderId` | string | no |  |
| `trades.orderStatus` | string | no |  |
| `trades.filledQuantity` | number | yes |  |
| `trades.avgFillCents` | number | no |  |
| `trades.initiatorUserId` | string | yes |  |
| `trades.ownerUserId` | string | yes |  |
| `trades.createdAt` | string | yes |  |
| `eligible` | GetVaultMarketJointByIdResponseEligible[] | yes |  |
| `eligible.vaultItemId` | string | yes |  |
| `eligible.name` | string | yes |  |
| `eligible.imageUrl` | string | no |  |
| `eligible.grade` | string | no |  |
| `activity` | GetVaultMarketJointByIdResponseActivity[] | yes |  |
| `activity.seq` | number | yes |  |
| `activity.at` | string | yes |  |
| `activity.kind` | string | yes |  |
| `activity.what` | string | yes |  |
| `activity.by` | string | yes |  |
| `activity.source` | string | yes |  |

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
  "id": "string",
  "name": "string",
  "status": "string",
  "createdAt": "string",
  "me": {
    "rights": "string",
    "termsCurrent": true,
    "canTrade": true,
    "canManage": true
  },
  "members": [
    {
      "userId": "string",
      "name": "string",
      "rights": "string",
      "status": "string",
      "joinedAt": "string",
      "expiresAt": "string"
    }
  ],
  "units": [
    {
      "vaultItemId": "string",
      "name": "string",
      "imageUrl": "string",
      "grade": "string",
      "condition": "string",
      "bookKey": "string",
      "ownerUserId": "string",
      "ownerName": "string",
      "mine": true,
      "onBook": true,
      "markCents": 0,
      "valueCents": 0,
      "valueSource": "none"
    }
  ],
  "totals": {
    "units": 0,
    "valueCents": 0,
    "unpriced": 0
  },
  "trades": [
    {
      "initiatorName": "string",
      "ownerName": "string",
      "id": "string",
      "side": "buy",
      "bookKey": "string",
      "quantity": 0,
      "limitCents": 0,
      "status": "string",
      "refuseReason": "string",
      "orderId": "string",
      "orderStatus": "string",
      "filledQuantity": 0,
      "avgFillCents": 0,
      "initiatorUserId": "string",
      "ownerUserId": "string",
      "createdAt": "string"
    }
  ],
  "eligible": [
    {
      "vaultItemId": "string",
      "name": "string",
      "imageUrl": "string",
      "grade": "string"
    }
  ],
  "activity": [
    {
      "seq": 0,
      "at": "string",
      "kind": "string",
      "what": "string",
      "by": "string",
      "source": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/joint/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/joint/{id}', {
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
    "https://crossly.net/api/v1/vault-markets/joint/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/joint/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/joint/{id}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/joint/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/joint/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketjointbyid](https://crossly.net/docs/ref-getvaultmarketjointbyid). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
