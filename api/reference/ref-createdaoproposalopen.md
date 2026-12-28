<!-- Synced from https://crossly.net/docs/ref-createdaoproposalopen.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Put your draft to a vote. Snapshots voting power.

> Read this page on crossly.net: **[crossly.net/docs/ref-createdaoproposalopen](https://crossly.net/docs/ref-createdaoproposalopen)**, the always-current version.

## Put your draft to a vote. Snapshots voting power.

**`POST https://crossly.net/api/v1/dao/proposals/{id}/open`** — Put your draft to a vote. Snapshots voting power.

ONLY THE PROPOSER may open their own draft. Opening puts something to a binding vote in somebody's name, and authorship and that decision both belong to them. Opening writes a per-subject voting-power snapshot and freezes the quorum denominator. Nothing recomputes either afterwards, which is what stops acquire-vote-sell. Refuses when nobody holds enough staked CBX to vote — opening then would guarantee a failed quorum, waste a week and read as the feature being broken.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `subjectId` | string | yes |  |
| `votingDays` | number | no |  |

```json
{
  "subjectId": "string",
  "votingDays": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.eligibleVoters` | number | yes |  |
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
    "eligibleVoters": 0,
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
curl -X POST "https://crossly.net/api/v1/dao/proposals/{id}/open" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"subjectId":"string","votingDays":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/dao/proposals/{id}/open', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"subjectId":"string","votingDays":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/dao/proposals/{id}/open",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"subjectId": "string", "votingDays": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/dao/proposals/{id}/open", strings.NewReader(`{"subjectId":"string","votingDays":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/dao/proposals/{id}/open');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"subjectId":"string","votingDays":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/dao/proposals/{id}/open')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"subjectId":"string","votingDays":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/dao/proposals/{id}/open"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"subjectId\":\"string\",\"votingDays\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createdaoproposalopen](https://crossly.net/docs/ref-createdaoproposalopen). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
