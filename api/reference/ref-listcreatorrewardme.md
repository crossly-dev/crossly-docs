<!-- Synced from https://crossly.net/docs/ref-listcreatorrewardme.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your Creator Rewards: each month, each experience you own or are paid for (counted minutes and players, exclusions, its amount, your part).

> Read this page on crossly.net: **[crossly.net/docs/ref-listcreatorrewardme](https://crossly.net/docs/ref-listcreatorrewardme)**, the always-current version.

## Your Creator Rewards: each month, each experience you own or are paid for (counted minutes and players, exclusions, its amount, your part).

**`GET https://crossly.net/api/v1/creator-rewards/me`** — Your Creator Rewards: each month, each experience you own or are paid for (counted minutes and players, exclusions, its amount, your part).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListCreatorRewardMeItem[] | yes | The rows. |
| `data.experiences` | GetCreatorRewardMeResponseDataOneOfExperiences[] | yes |  |
| `data.experiences.experienceId` | string | yes |  |
| `data.experiences.name` | string | yes |  |
| `data.experiences.owner` | boolean | yes |  |
| `data.experiences.countedMinutes` | number | yes |  |
| `data.experiences.countedPlayers` | number | yes |  |
| `data.experiences.excluded` | object | yes |  |
| `data.experiences.retainedPlayers` | number | yes |  |
| `data.experiences.newPlayers` | number | yes |  |
| `data.experiences.weightedMinutes` | number | yes |  |
| `data.experiences.eligible` | boolean | yes |  |
| `data.experiences.ineligibleReason` | string | no |  |
| `data.experiences.amountCents` | number | yes |  |
| `data.experiences.poolSharePct` | number | yes |  |
| `data.experiences.yourCents` | number | yes |  |
| `data.yourCents` | number | yes |  |
| `data.month` | string | yes |  |
| `data.formulaVersion` | number | no |  |
| `data.retentionBonusBps` | number | no |  |
| `data.newPlayerBonusBps` | number | no |  |
| `data.termsVersion` | number | no |  |
| `data.poolShareBps` | number | no |  |
| `data.worldsNetCents` | number | no |  |
| `data.crosslyTakeCents` | number | no |  |
| `data.fundedCents` | number | no |  |
| `data.carriedInCents` | number | no |  |
| `data.poolCents` | number | no |  |
| `data.distributedCents` | number | no |  |
| `data.carriedOutCents` | number | no |  |
| `data.countedMinutes` | number | no |  |
| `data.weightedMinutes` | number | no |  |
| `data.eligibleExperiences` | number | no |  |
| `data.exclusions` | object | no |  |
| `data.calculatedAt` | string | no |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "experiences": [
        {
          "experienceId": "string",
          "name": "string",
          "owner": true,
          "countedMinutes": 0,
          "countedPlayers": 0,
          "excluded": {},
          "retainedPlayers": 0,
          "newPlayers": 0,
          "weightedMinutes": 0,
          "eligible": true,
          "ineligibleReason": "string",
          "amountCents": 0,
          "poolSharePct": 0,
          "yourCents": 0
        }
      ],
      "yourCents": 0,
      "month": "string",
      "formulaVersion": 0,
      "retentionBonusBps": 0,
      "newPlayerBonusBps": 0,
      "termsVersion": 0,
      "poolShareBps": 0,
      "worldsNetCents": 0,
      "crosslyTakeCents": 0,
      "fundedCents": 0,
      "carriedInCents": 0,
      "poolCents": 0,
      "distributedCents": 0,
      "carriedOutCents": 0,
      "countedMinutes": 0,
      "weightedMinutes": 0,
      "eligibleExperiences": 0,
      "exclusions": {},
      "calculatedAt": "string"
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/creator-rewards/me" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator-rewards/me', {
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
    "https://crossly.net/api/v1/creator-rewards/me",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/creator-rewards/me", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator-rewards/me');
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

uri = URI('https://crossly.net/api/v1/creator-rewards/me')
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
    .uri(URI.create("https://crossly.net/api/v1/creator-rewards/me"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listcreatorrewardme](https://crossly.net/docs/ref-listcreatorrewardme). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
