<!-- Synced from https://crossly.net/docs/ref-getcreatorrewardformula.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The Creator Rewards formula: the pool's share of Crossly's Crossly Carnival take in force, the counting rules, and any scheduled change (announced at least 90 days ahead).

> Read this page on crossly.net: **[crossly.net/docs/ref-getcreatorrewardformula](https://crossly.net/docs/ref-getcreatorrewardformula)**, the always-current version.

## The Creator Rewards formula: the pool's share of Crossly's Crossly Carnival take in force, the counting rules, and any scheduled change (announced at least 90 days ahead).

**`GET https://crossly.net/api/v1/creator-rewards/formula`** — The Creator Rewards formula: the pool's share of Crossly's Crossly Carnival take in force, the counting rules, and any scheduled change (announced at least 90 days ahead).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.formula` | object | yes |  |
| `data.formula.retentionBonusBps` | number | yes |  |
| `data.formula.newPlayerBonusBps` | number | yes |  |
| `data.formula.weight` | string | yes |  |
| `data.formula.retained` | string | yes |  |
| `data.formula.newPlayer` | string | yes |  |
| `data.formula.eligibility` | string | yes |  |
| `data.poolShareBps` | number | yes |  |
| `data.termsVersion` | number | yes |  |
| `data.noticeDays` | number | yes |  |
| `data.scheduled` | GetCreatorRewardFormulaResponseDataScheduled[] | yes |  |
| `data.scheduled.version` | number | yes |  |
| `data.scheduled.poolShareBps` | number | yes |  |
| `data.scheduled.formula` | object | yes |  |
| `data.scheduled.announcedAt` | string | yes |  |
| `data.scheduled.effectiveAt` | string | yes |  |
| `data.scheduled.summary` | string | yes |  |
| `data.rules` | object | yes |  |
| `data.rules.sessionCapMinutes` | number | yes |  |
| `data.rules.playerPerExperienceCapMinutes` | number | yes |  |
| `data.rules.minAccountAgeDays` | number | yes |  |
| `data.rules.minCountedPlayers` | number | yes |  |
| `data.rules.minCountedMinutes` | number | yes |  |
| `data.rules.notCounted` | string[] | yes |  |
| `data.rules.timing` | string | yes |  |
| `data.rules.funding` | string | yes |  |

```json
{
  "data": {
    "formula": {
      "retentionBonusBps": 0,
      "newPlayerBonusBps": 0,
      "weight": "string",
      "retained": "string",
      "newPlayer": "string",
      "eligibility": "string"
    },
    "poolShareBps": 0,
    "termsVersion": 0,
    "noticeDays": 0,
    "scheduled": [
      {
        "version": 0,
        "poolShareBps": 0,
        "formula": {
          "retentionBonusBps": 0,
          "newPlayerBonusBps": 0
        },
        "announcedAt": "string",
        "effectiveAt": "string",
        "summary": "string"
      }
    ],
    "rules": {
      "sessionCapMinutes": 0,
      "playerPerExperienceCapMinutes": 0,
      "minAccountAgeDays": 0,
      "minCountedPlayers": 0,
      "minCountedMinutes": 0,
      "notCounted": [
        "string"
      ],
      "timing": "string",
      "funding": "string"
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
curl -X GET "https://crossly.net/api/v1/creator-rewards/formula" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator-rewards/formula', {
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
    "https://crossly.net/api/v1/creator-rewards/formula",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/creator-rewards/formula", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator-rewards/formula');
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

uri = URI('https://crossly.net/api/v1/creator-rewards/formula')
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
    .uri(URI.create("https://crossly.net/api/v1/creator-rewards/formula"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getcreatorrewardformula](https://crossly.net/docs/ref-getcreatorrewardformula). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
