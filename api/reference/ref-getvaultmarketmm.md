<!-- Synced from https://crossly.net/docs/ref-getvaultmarketmm.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your market-maker programmes, the last 30 days of obligations, rebates earned (paid only from fees already taken), and the rules.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketmm](https://crossly.net/docs/ref-getvaultmarketmm)**, the always-current version.

## Your market-maker programmes, the last 30 days of obligations, rebates earned (paid only from fees already taken), and the rules.

**`GET https://crossly.net/api/v1/vault-markets/mm`** — Your market-maker programmes, the last 30 days of obligations, rebates earned (paid only from fees already taken), and the rules.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `programs` | CreateVaultMarketMmLpResponse[] | yes |  |
| `programs.id` | string | yes |  |
| `programs.program` | string | yes | One of: `lp` \| `dmm`. |
| `programs.bookKey` | string | yes |  |
| `programs.key` | object | no |  |
| `programs.key.variantId` | string | yes |  |
| `programs.key.condition` | string | yes |  |
| `programs.key.gradeKey` | string | no |  |
| `programs.status` | string | yes |  |
| `programs.meeting` | boolean | yes |  |
| `programs.level` | string | no |  |
| `programs.displayName` | string | no |  |
| `programs.appliedAt` | string | yes |  |
| `programs.approvedAt` | string | no |  |
| `programs.revokedAt` | string | no |  |
| `programs.revokeReason` | string | no |  |
| `obligations` | GetVaultMarketMmResponseObligations[] | yes |  |
| `obligations.coveragePct` | number | no |  |
| `obligations.updatedAt` | string | yes |  |
| `obligations.userId` | string | yes |  |
| `obligations.day` | string | yes |  |
| `obligations.reasons` | string[] | no |  |
| `obligations.tier` | string | no |  |
| `obligations.program` | string | yes |  |
| `obligations.bookKey` | string | yes |  |
| `obligations.level` | string | no |  |
| `obligations.samples` | number | yes |  |
| `obligations.inSpread` | number | yes |  |
| `obligations.inHalfSpread` | number | yes |  |
| `obligations.callsTotal` | number | yes |  |
| `obligations.callsJoined` | number | yes |  |
| `obligations.rfqInvited` | number | yes |  |
| `obligations.rfqAnsweredFast` | number | yes |  |
| `obligations.met` | boolean | no |  |
| `obligations.coverageBps` | number | no |  |
| `rebates` | GetVaultMarketMmResponseRebates[] | yes |  |
| `rebates.id` | string | yes |  |
| `rebates.period` | string | yes |  |
| `rebates.bookKey` | string | yes |  |
| `rebates.program` | string | yes |  |
| `rebates.cents` | number | yes |  |
| `rebates.status` | string | yes |  |
| `rebates.paidAt` | string | no |  |
| `rules` | object | yes |  |
| `rules.spreadCapBps` | object | yes |  |
| `rules.spreadCapBps.C` | number | yes |  |
| `rules.spreadCapBps.A` | number | yes |  |
| `rules.spreadCapBps.B` | number | yes |  |
| `rules.spreadCapBps.D` | number | yes |  |
| `rules.dmmUptimeBps` | object | yes |  |
| `rules.dmmUptimeBps.C` | number | yes |  |
| `rules.dmmUptimeBps.A` | number | yes |  |
| `rules.dmmUptimeBps.B` | number | yes |  |
| `rules.dmmUptimeBps.D` | number | yes |  |
| `rules.lpCoverageBps` | object | yes |  |
| `rules.lpCoverageBps.basic` | number | yes |  |
| `rules.lpCoverageBps.plus` | number | yes |  |
| `rules.rfqAnswerSeconds` | number | yes |  |
| `rules.rfqAnswerRateBps` | number | yes |  |

```json
{
  "programs": [
    {
      "id": "string",
      "program": "lp",
      "bookKey": "string",
      "key": {
        "variantId": "string",
        "condition": "string",
        "gradeKey": "string"
      },
      "status": "string",
      "meeting": true,
      "level": "string",
      "displayName": "string",
      "appliedAt": "string",
      "approvedAt": "string",
      "revokedAt": "string",
      "revokeReason": "string"
    }
  ],
  "obligations": [
    {
      "coveragePct": 0,
      "updatedAt": "2024-01-01T00:00:00Z",
      "userId": "string",
      "day": "string",
      "reasons": [
        "string"
      ],
      "tier": "string",
      "program": "string",
      "bookKey": "string",
      "level": "string",
      "samples": 0,
      "inSpread": 0,
      "inHalfSpread": 0,
      "callsTotal": 0,
      "callsJoined": 0,
      "rfqInvited": 0,
      "rfqAnsweredFast": 0,
      "met": true,
      "coverageBps": 0
    }
  ],
  "rebates": [
    {
      "id": "string",
      "period": "string",
      "bookKey": "string",
      "program": "string",
      "cents": 0,
      "status": "string",
      "paidAt": "string"
    }
  ],
  "rules": {
    "spreadCapBps": {
      "C": 0,
      "A": 0,
      "B": 0,
      "D": 0
    },
    "dmmUptimeBps": {
      "C": 0,
      "A": 0,
      "B": 0,
      "D": 0
    },
    "lpCoverageBps": {
      "basic": 0,
      "plus": 0
    },
    "rfqAnswerSeconds": 0,
    "rfqAnswerRateBps": 0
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
curl -X GET "https://crossly.net/api/v1/vault-markets/mm" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/mm', {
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
    "https://crossly.net/api/v1/vault-markets/mm",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/mm", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/mm');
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

uri = URI('https://crossly.net/api/v1/vault-markets/mm')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/mm"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketmm](https://crossly.net/docs/ref-getvaultmarketmm). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
