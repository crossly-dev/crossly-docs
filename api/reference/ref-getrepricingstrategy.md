<!-- Synced from https://crossly.net/docs/ref-getrepricingstrategy.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The repricing strategies with the settings each takes, the settings every strategy takes, how often an assignment can check, and the approval modes.

> Read this page on crossly.net: **[crossly.net/docs/ref-getrepricingstrategy](https://crossly.net/docs/ref-getrepricingstrategy)**, the always-current version.

## The repricing strategies with the settings each takes, the settings every strategy takes, how often an assignment can check, and the approval modes.

**`GET https://crossly.net/api/v1/repricing/strategies`** — The repricing strategies with the settings each takes, the settings every strategy takes, how often an assignment can check, and the approval modes.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.items` | GetRepricingStrategyResponseDataItems[] | yes |  |
| `data.items.kind` | string | yes | One of: `undercut_lowest` \| `match_market` \| `scheduled_decay` \| `raise_back` \| `sold_median`. |
| `data.items.label` | string | yes |  |
| `data.items.description` | string | yes |  |
| `data.items.usesComps` | boolean | yes | Whether it reads competing listings (and so holds on thin data). |
| `data.items.direction` | string | yes | Which way it may move a price. One of: `both` \| `up` \| `down`. |
| `data.items.params` | object[] | yes |  |
| `data.common` | GetRepricingStrategyResponseDataCommon[] | yes |  |
| `data.common.key` | string | yes |  |
| `data.common.label` | string | yes |  |
| `data.common.type` | string | yes | One of: `number` \| `select` \| `integer` \| `percent` \| `cents`. |
| `data.common.min` | number | no |  |
| `data.common.max` | number | no |  |
| `data.common.options` | object[] | no |  |
| `data.common.description` | string | no |  |
| `data.checkEveryHours` | number[] | yes |  |
| `data.approvalModes` | string[] | yes |  |

```json
{
  "data": {
    "items": [
      {
        "kind": "undercut_lowest",
        "label": "string",
        "description": "string",
        "usesComps": true,
        "direction": "both",
        "params": [
          {}
        ]
      }
    ],
    "common": [
      {
        "key": "string",
        "label": "string",
        "type": "number",
        "min": 0,
        "max": 0,
        "options": [
          {}
        ],
        "description": "string"
      }
    ],
    "checkEveryHours": [
      0
    ],
    "approvalModes": [
      "string"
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
curl -X GET "https://crossly.net/api/v1/repricing/strategies" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/repricing/strategies', {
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
    "https://crossly.net/api/v1/repricing/strategies",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/repricing/strategies", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/repricing/strategies');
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

uri = URI('https://crossly.net/api/v1/repricing/strategies')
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
    .uri(URI.create("https://crossly.net/api/v1/repricing/strategies"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getrepricingstrategy](https://crossly.net/docs/ref-getrepricingstrategy). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
