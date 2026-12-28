<!-- Synced from https://crossly.net/docs/ref-getfundingcontrol.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your funding spend controls: approved uses, supplier allow/block lists, the approval threshold, the two-person rule and each team member’s funding limit.

> Read this page on crossly.net: **[crossly.net/docs/ref-getfundingcontrol](https://crossly.net/docs/ref-getfundingcontrol)**, the always-current version.

## Your funding spend controls: approved uses, supplier allow/block lists, the approval threshold, the two-person rule and each team member’s funding limit.

**`GET https://crossly.net/api/v1/funding/controls`** — Your funding spend controls: approved uses, supplier allow/block lists, the approval threshold, the two-person rule and each team member’s funding limit.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.policy` | object | yes |  |
| `data.policy.allowedUses` | GetFundingControlResponseDataPolicyAllowedUsesItem[] | no |  |
| `data.policy.allowedCounterpartyIds` | string[] | yes |  |
| `data.policy.blockedCounterpartyIds` | string[] | yes |  |
| `data.policy.approvalThresholdCents` | number | no |  |
| `data.policy.twoPersonRule` | boolean | yes |  |
| `data.policy.updatedAt` | string | no |  |
| `data.members` | DeleteFundingMemberResponseDataMembers[] | yes |  |
| `data.members.id` | string | yes |  |
| `data.members.memberUserId` | string | yes |  |
| `data.members.limitCents` | number | yes |  |
| `data.members.period` | string | yes | One of: `month` \| `draw`. |
| `data.members.updatedAt` | string | yes |  |
| `data.effectiveUses` | GetFundingControlResponseDataEffectiveUsesItem[] | yes |  |
| `data.uses` | GetFundingControlResponseDataUses[] | yes |  |
| `data.uses.id` | string | yes | One of: `ads` \| `wholesale_on_crossly` \| `verified_wholesaler` \| `shipping_labels` \| `crossly_fees` \| `vault_fees`. |
| `data.uses.label` | string | yes |  |
| `data.uses.description` | string | yes | One line for the form and the "Where it can be spent" card. |
| `data.uses.channel` | string | yes | One of: `wholesale_lot` \| `platform_services`. |
| `data.uses.operatorCounterparty` | boolean | yes | Crossly is the counterparty (the grant is spent to the operator). |
| `data.uses.kind` | string | yes | Inventory (the underwritten use) or working capital. One of: `inventory` \| `working_capital`. |
| `data.pool` | object | yes |  |
| `data.pool.live` | boolean | yes |  |
| `data.pool.reason` | string | no | One of: `no_mint` \| `no_pool` \| `no_price` \| `no_capacity`. |
| `data.pool.allowedUses` | string[] | no |  |

```json
{
  "data": {
    "policy": {
      "allowedUses": [
        "ads"
      ],
      "allowedCounterpartyIds": [
        "string"
      ],
      "blockedCounterpartyIds": [
        "string"
      ],
      "approvalThresholdCents": 0,
      "twoPersonRule": true,
      "updatedAt": "string"
    },
    "members": [
      {
        "id": "string",
        "memberUserId": "string",
        "limitCents": 0,
        "period": "month",
        "updatedAt": "string"
      }
    ],
    "effectiveUses": [
      "ads"
    ],
    "uses": [
      {
        "id": "ads",
        "label": "string",
        "description": "string",
        "channel": "wholesale_lot",
        "operatorCounterparty": true,
        "kind": "inventory"
      }
    ],
    "pool": {
      "live": true,
      "reason": "no_mint",
      "allowedUses": [
        "string"
      ]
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
curl -X GET "https://crossly.net/api/v1/funding/controls" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/funding/controls', {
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
    "https://crossly.net/api/v1/funding/controls",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/funding/controls", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/funding/controls');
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

uri = URI('https://crossly.net/api/v1/funding/controls')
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
    .uri(URI.create("https://crossly.net/api/v1/funding/controls"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getfundingcontrol](https://crossly.net/docs/ref-getfundingcontrol). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
