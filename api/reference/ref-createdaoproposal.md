<!-- Synced from https://crossly.net/docs/ref-createdaoproposal.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Raise a proposal. Starts as a draft.

> Read this page on crossly.net: **[crossly.net/docs/ref-createdaoproposal](https://crossly.net/docs/ref-createdaoproposal)**, the always-current version.

## Raise a proposal. Starts as a draft.

**`POST https://crossly.net/api/v1/dao/proposals`** — Raise a proposal. Starts as a draft.

Requires staked CBX above `minProposeWeight`, and one in-flight proposal at a time. The limits bound a denial of ATTENTION rather than of service — attention is the resource a DAO actually runs on. `beneficiaryKind` is a CLOSED set and there is deliberately no stakers, holders, airdrop or distribution option. A proposal whose beneficiaries are the voters would be a self-payment, and a distribution decided by its own recipients is a dividend whatever it is called. The DAO decides WHAT to fund, never WHO gets paid. A `policy` proposal requests no funds and must omit the amount; every other kind must supply one. proposalKind (default spend) raises a Crossly Funding pool proposal instead: pool_allocation (beneficiary funding_pool, an amount), pool_parameter, spend_category or supplier_allowlist (beneficiary policy, with params). A passed pool proposal is applied by the operator; it never pays the voters.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `subjectId` | string | yes |  |
| `title` | string | yes |  |
| `body` | string | yes |  |
| `beneficiaryKind` | string | yes | One of: `marketing` \| `policy` \| `grant` \| `community_event` \| `charity` \| `funding_pool`. |
| `beneficiaryNote` | string | no |  |
| `requestedBaseUnits` | string | no |  |
| `proposalKind` | string | no | One of: `spend` \| `pool_parameter` \| `pool_allocation` \| `spend_category` \| `supplier_allowlist`. |
| `params` | object | no |  |
| `quorumBps` | number | no |  |
| `passThresholdBps` | number | no |  |
| `charityGoal` | object | no |  |
| `charityGoal.charitySlug` | string | yes |  |
| `charityGoal.title` | string | yes |  |
| `charityGoal.mission` | string | yes |  |
| `charityGoal.targetCents` | number | yes |  |
| `charityGoal.endsAt` | string | no |  |

```json
{
  "subjectId": "string",
  "title": "string",
  "body": "string",
  "beneficiaryKind": "marketing",
  "beneficiaryNote": "string",
  "requestedBaseUnits": "string",
  "proposalKind": "spend",
  "params": {},
  "quorumBps": 0,
  "passThresholdBps": 0,
  "charityGoal": {
    "charitySlug": "string",
    "title": "string",
    "mission": "string",
    "targetCents": 0,
    "endsAt": "string"
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.title` | string | yes |  |
| `data.body` | string | yes |  |
| `data.beneficiaryKind` | string | yes |  |
| `data.beneficiaryNote` | string | no |  |
| `data.requestedBaseUnits` | string | no |  |
| `data.status` | string | yes |  |
| `data.totalVotingPower` | string | yes |  |
| `data.powerFor` | string | yes |  |
| `data.powerAgainst` | string | yes |  |
| `data.powerAbstain` | string | yes |  |
| `data.quorumBps` | number | yes |  |
| `data.passThresholdBps` | number | yes |  |
| `data.opensAt` | string | no |  |
| `data.closesAt` | string | no |  |
| `data.talliedAt` | string | no |  |
| `data.vetoedReason` | string | no |  |
| `data.charityGoalId` | string | no |  |
| `data.proposalKind` | string | yes |  |
| `data.params` | object | no |  |
| `data.createdAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "title": "string",
    "body": "string",
    "beneficiaryKind": "string",
    "beneficiaryNote": "string",
    "requestedBaseUnits": "string",
    "status": "string",
    "totalVotingPower": "string",
    "powerFor": "string",
    "powerAgainst": "string",
    "powerAbstain": "string",
    "quorumBps": 0,
    "passThresholdBps": 0,
    "opensAt": "string",
    "closesAt": "string",
    "talliedAt": "string",
    "vetoedReason": "string",
    "charityGoalId": "string",
    "proposalKind": "string",
    "params": {},
    "createdAt": "string"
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
curl -X POST "https://crossly.net/api/v1/dao/proposals" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"subjectId":"string","title":"string","body":"string","beneficiaryKind":"marketing","beneficiaryNote":"string","requestedBaseUnits":"string","proposalKind":"spend","params":{},"quorumBps":0,"passThresholdBps":0,"charityGoal":{"charitySlug":"string","title":"string","mission":"string","targetCents":0,"endsAt":"string"}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/dao/proposals', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"subjectId":"string","title":"string","body":"string","beneficiaryKind":"marketing","beneficiaryNote":"string","requestedBaseUnits":"string","proposalKind":"spend","params":{},"quorumBps":0,"passThresholdBps":0,"charityGoal":{"charitySlug":"string","title":"string","mission":"string","targetCents":0,"endsAt":"string"}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/dao/proposals",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"subjectId": "string", "title": "string", "body": "string", "beneficiaryKind": "marketing", "beneficiaryNote": "string", "requestedBaseUnits": "string", "proposalKind": "spend", "params": {}, "quorumBps": 0, "passThresholdBps": 0, "charityGoal": {"charitySlug": "string", "title": "string", "mission": "string", "targetCents": 0, "endsAt": "string"}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/dao/proposals", strings.NewReader(`{"subjectId":"string","title":"string","body":"string","beneficiaryKind":"marketing","beneficiaryNote":"string","requestedBaseUnits":"string","proposalKind":"spend","params":{},"quorumBps":0,"passThresholdBps":0,"charityGoal":{"charitySlug":"string","title":"string","mission":"string","targetCents":0,"endsAt":"string"}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/dao/proposals');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"subjectId":"string","title":"string","body":"string","beneficiaryKind":"marketing","beneficiaryNote":"string","requestedBaseUnits":"string","proposalKind":"spend","params":{},"quorumBps":0,"passThresholdBps":0,"charityGoal":{"charitySlug":"string","title":"string","mission":"string","targetCents":0,"endsAt":"string"}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/dao/proposals')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"subjectId":"string","title":"string","body":"string","beneficiaryKind":"marketing","beneficiaryNote":"string","requestedBaseUnits":"string","proposalKind":"spend","params":{},"quorumBps":0,"passThresholdBps":0,"charityGoal":{"charitySlug":"string","title":"string","mission":"string","targetCents":0,"endsAt":"string"}}'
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
    .uri(URI.create("https://crossly.net/api/v1/dao/proposals"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"subjectId\":\"string\",\"title\":\"string\",\"body\":\"string\",\"beneficiaryKind\":\"marketing\",\"beneficiaryNote\":\"string\",\"requestedBaseUnits\":\"string\",\"proposalKind\":\"spend\",\"params\":{},\"quorumBps\":0,\"passThresholdBps\":0,\"charityGoal\":{\"charitySlug\":\"string\",\"title\":\"string\",\"mission\":\"string\",\"targetCents\":0,\"endsAt\":\"string\"}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createdaoproposal](https://crossly.net/docs/ref-createdaoproposal). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
