<!-- Synced from https://crossly.net/docs/ref-getinventorysellthrough.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Cohort sell-through: of the items first listed in the window (default 30-60 days ago), the share sold within 30 days of listing, with n, immature items left out, and the change vs the previous window in percentage points (pp).

> Read this page on crossly.net: **[crossly.net/docs/ref-getinventorysellthrough](https://crossly.net/docs/ref-getinventorysellthrough)**, the always-current version.

## Cohort sell-through: of the items first listed in the window (default 30-60 days ago), the share sold within 30 days of listing, with n, immature items left out, and the change vs the previous window in percentage points (pp).

**`GET https://crossly.net/api/v1/inventory/sell-through`** — Cohort sell-through: of the items first listed in the window (default 30-60 days ago), the share sold within 30 days of listing, with n, immature items left out, and the change vs the previous window in percentage points (pp).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `start` | query | string | no |  |
| `end` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.current` | object | yes |  |
| `data.current.rate` | number | no |  |
| `data.current.cohortSize` | number | yes |  |
| `data.current.cohortSold` | number | yes |  |
| `data.current.maturityDays` | number | yes | Days the cohort was given to sell (the maturity it is measured at). |
| `data.current.tooYoungToJudge` | boolean | yes | True when no item in the window is mature yet. |
| `data.current.n` | number | yes |  |
| `data.current.immature` | number | yes |  |
| `data.previous` | object | yes |  |
| `data.previous.rate` | number | no |  |
| `data.previous.cohortSize` | number | yes |  |
| `data.previous.cohortSold` | number | yes |  |
| `data.previous.maturityDays` | number | yes | Days the cohort was given to sell (the maturity it is measured at). |
| `data.previous.tooYoungToJudge` | boolean | yes | True when no item in the window is mature yet. |
| `data.previous.n` | number | yes |  |
| `data.previous.immature` | number | yes |  |
| `data.comparison` | object | yes |  |
| `data.comparison.pctChange` |  | yes | Always null: a relative change of a rate is not reported. Read `pp`. |
| `data.comparison.pp` | number | no | Percentage points, null when not comparable. |
| `data.comparison.comparable` | boolean | yes |  |
| `data.comparison.reason` | string | no |  |
| `data.comparison.delta` | object | yes |  |
| `data.window` | object | yes |  |
| `data.window.start` | string | yes |  |
| `data.window.end` | string | yes |  |
| `data.cohort` | object | yes |  |
| `data.cohort.window` | object | yes |  |
| `data.cohort.maturityDays` | number | yes |  |
| `data.cohort.rate` | number | no |  |
| `data.cohort.sold` | number | yes |  |
| `data.cohort.n` | number | yes |  |
| `data.cohort.immature` | number | yes |  |
| `data.cohort.prev` | object | no |  |
| `data.cohort.delta` | object | yes |  |

```json
{
  "data": {
    "current": {
      "rate": 0,
      "cohortSize": 0,
      "cohortSold": 0,
      "maturityDays": 0,
      "tooYoungToJudge": true,
      "n": 0,
      "immature": 0
    },
    "previous": {
      "rate": 0,
      "cohortSize": 0,
      "cohortSold": 0,
      "maturityDays": 0,
      "tooYoungToJudge": true,
      "n": 0,
      "immature": 0
    },
    "comparison": {
      "pctChange": {},
      "pp": 0,
      "comparable": true,
      "reason": "string",
      "delta": {
        "state": "new",
        "pct": 0,
        "pp": 0,
        "prev": 0,
        "good": true
      }
    },
    "window": {
      "start": "string",
      "end": "string"
    },
    "cohort": {
      "window": {
        "from": "string",
        "to": "string"
      },
      "maturityDays": 0,
      "rate": 0,
      "sold": 0,
      "n": 0,
      "immature": 0,
      "prev": {
        "rate": 0,
        "n": 0
      },
      "delta": {
        "state": "new",
        "pct": 0,
        "pp": 0,
        "prev": 0,
        "good": true
      }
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
curl -X GET "https://crossly.net/api/v1/inventory/sell-through" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inventory/sell-through', {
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
    "https://crossly.net/api/v1/inventory/sell-through",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/inventory/sell-through", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inventory/sell-through');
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

uri = URI('https://crossly.net/api/v1/inventory/sell-through')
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
    .uri(URI.create("https://crossly.net/api/v1/inventory/sell-through"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getinventorysellthrough](https://crossly.net/docs/ref-getinventorysellthrough). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
