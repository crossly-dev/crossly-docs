<!-- Synced from https://crossly.net/docs/ref-createcbxcampaign.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a campaign in draft.

> Read this page on crossly.net: **[crossly.net/docs/ref-createcbxcampaign](https://crossly.net/docs/ref-createcbxcampaign)**, the always-current version.

## Create a campaign in draft.

**`POST https://crossly.net/api/v1/cbx/campaigns`** — Create a campaign in draft.

Nothing is paid until it is previewed, approved and executed. Available metrics: accruals_count, accrued_cents, spend_count, spend_base_units — all of them measure activity inside the window. `capPerSubject` is worth setting on a proportional campaign: without it one large participant can take almost the whole pool, which makes the event pointless for everybody else.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `budgetBaseUnits` |  | yes |  |
| `windowStart` | string | yes |  |
| `windowEnd` | string | yes |  |
| `weighting` | object | yes |  |
| `weighting.metric` | string | yes | One of: `accruals_count` \| `accrued_cents` \| `spend_count` \| `spend_base_units`. |
| `weighting.mode` | string | no | One of: `equal` \| `proportional`. |
| `weighting.capPerSubject` | number | no |  |
| `sponsorAccountId` | string | no |  |
| `eligibility` | object | no |  |
| `eligibility.minMetric` | object | no |  |
| `eligibility.minMetric.metric` | string | yes | One of: `accruals_count` \| `accrued_cents` \| `spend_count` \| `spend_base_units`. |
| `eligibility.minMetric.value` | number | yes |  |

```json
{
  "name": "string",
  "budgetBaseUnits": {},
  "windowStart": "string",
  "windowEnd": "string",
  "weighting": {
    "metric": "accruals_count",
    "mode": "equal",
    "capPerSubject": 0
  },
  "sponsorAccountId": "string",
  "eligibility": {
    "minMetric": {
      "metric": "accruals_count",
      "value": 0
    }
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.campaignId` | string | yes |  |
| `data.status` | string | yes |  |

```json
{
  "data": {
    "campaignId": "string",
    "status": "string"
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
curl -X POST "https://crossly.net/api/v1/cbx/campaigns" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","budgetBaseUnits":{},"windowStart":"string","windowEnd":"string","weighting":{"metric":"accruals_count","mode":"equal","capPerSubject":0},"sponsorAccountId":"string","eligibility":{"minMetric":{"metric":"accruals_count","value":0}}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/cbx/campaigns', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","budgetBaseUnits":{},"windowStart":"string","windowEnd":"string","weighting":{"metric":"accruals_count","mode":"equal","capPerSubject":0},"sponsorAccountId":"string","eligibility":{"minMetric":{"metric":"accruals_count","value":0}}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/cbx/campaigns",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "budgetBaseUnits": {}, "windowStart": "string", "windowEnd": "string", "weighting": {"metric": "accruals_count", "mode": "equal", "capPerSubject": 0}, "sponsorAccountId": "string", "eligibility": {"minMetric": {"metric": "accruals_count", "value": 0}}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/cbx/campaigns", strings.NewReader(`{"name":"string","budgetBaseUnits":{},"windowStart":"string","windowEnd":"string","weighting":{"metric":"accruals_count","mode":"equal","capPerSubject":0},"sponsorAccountId":"string","eligibility":{"minMetric":{"metric":"accruals_count","value":0}}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/cbx/campaigns');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","budgetBaseUnits":{},"windowStart":"string","windowEnd":"string","weighting":{"metric":"accruals_count","mode":"equal","capPerSubject":0},"sponsorAccountId":"string","eligibility":{"minMetric":{"metric":"accruals_count","value":0}}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/cbx/campaigns')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","budgetBaseUnits":{},"windowStart":"string","windowEnd":"string","weighting":{"metric":"accruals_count","mode":"equal","capPerSubject":0},"sponsorAccountId":"string","eligibility":{"minMetric":{"metric":"accruals_count","value":0}}}'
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
    .uri(URI.create("https://crossly.net/api/v1/cbx/campaigns"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"budgetBaseUnits\":{},\"windowStart\":\"string\",\"windowEnd\":\"string\",\"weighting\":{\"metric\":\"accruals_count\",\"mode\":\"equal\",\"capPerSubject\":0},\"sponsorAccountId\":\"string\",\"eligibility\":{\"minMetric\":{\"metric\":\"accruals_count\",\"value\":0}}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createcbxcampaign](https://crossly.net/docs/ref-createcbxcampaign). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
