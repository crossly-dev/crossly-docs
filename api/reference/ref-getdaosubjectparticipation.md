<!-- Synced from https://crossly.net/docs/ref-getdaosubjectparticipation.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One holder's participation: votes, voting power over time, share.

> Read this page on crossly.net: **[crossly.net/docs/ref-getdaosubjectparticipation](https://crossly.net/docs/ref-getdaosubjectparticipation)**, the always-current version.

## One holder's participation: votes, voting power over time, share.

**`GET https://crossly.net/api/v1/dao/subjects/{subjectId}/participation`** — One holder's participation: votes, voting power over time, share.

Every vote the subject cast (with the frozen weight it carried), the voting power snapshotted for it at each proposal open (oldest first) with that proposal total, and the latest snapshot share of the total in bps. Amounts are strings of base units. Read-only; the subject must belong to the calling merchant.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `subjectId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.summary` | object | yes |  |
| `data.summary.eligibleProposals` | number | yes |  |
| `data.summary.votedProposals` | number | yes |  |
| `data.summary.turnoutBps` | number | no | voted / eligible in bps; null with nothing eligible. |
| `data.summary.liveWeight` | string | yes |  |
| `data.summary.shareBps` | number | no | The latest snapshot's share of the frozen total, in bps; null before any snapshot. |
| `data.summary.for` | number | yes |  |
| `data.summary.against` | number | yes |  |
| `data.summary.abstain` | number | yes |  |
| `data.votes` | GetDaoSubjectParticipationResponseDataVotes[] | yes |  |
| `data.votes.proposalId` | string | yes |  |
| `data.votes.title` | string | yes |  |
| `data.votes.status` | string | yes |  |
| `data.votes.choice` | string | yes | One of: `for` \| `against` \| `abstain`. |
| `data.votes.weight` | string | yes |  |
| `data.votes.votedAt` | string | yes |  |
| `data.power` | GetDaoSubjectParticipationResponseDataPower[] | yes |  |
| `data.power.proposalId` | string | yes |  |
| `data.power.title` | string | yes |  |
| `data.power.at` | string | yes | When the snapshot froze: the proposal's open (its row's creation as a fallback). |
| `data.power.weight` | string | yes |  |
| `data.power.totalVotingPower` | string | yes |  |
| `data.power.shareBps` | number | no | weight / total in bps; null when the total is 0. |

```json
{
  "data": {
    "summary": {
      "eligibleProposals": 0,
      "votedProposals": 0,
      "turnoutBps": 0,
      "liveWeight": "string",
      "shareBps": 0,
      "for": 0,
      "against": 0,
      "abstain": 0
    },
    "votes": [
      {
        "proposalId": "string",
        "title": "string",
        "status": "string",
        "choice": "for",
        "weight": "string",
        "votedAt": "string"
      }
    ],
    "power": [
      {
        "proposalId": "string",
        "title": "string",
        "at": "string",
        "weight": "string",
        "totalVotingPower": "string",
        "shareBps": 0
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/dao/subjects/{subjectId}/participation" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/dao/subjects/{subjectId}/participation', {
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
    "https://crossly.net/api/v1/dao/subjects/{subjectId}/participation",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/dao/subjects/{subjectId}/participation", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/dao/subjects/{subjectId}/participation');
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

uri = URI('https://crossly.net/api/v1/dao/subjects/{subjectId}/participation')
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
    .uri(URI.create("https://crossly.net/api/v1/dao/subjects/{subjectId}/participation"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getdaosubjectparticipation](https://crossly.net/docs/ref-getdaosubjectparticipation). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
