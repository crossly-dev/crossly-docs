<!-- Synced from https://crossly.net/docs/ref-getautomationactivityoutcome.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What sharing and relisting earned: likes, offers and sales in the 72 hours after.

> Read this page on crossly.net: **[crossly.net/docs/ref-getautomationactivityoutcome](https://crossly.net/docs/ref-getautomationactivityoutcome)**, the always-current version.

## What sharing and relisting earned: likes, offers and sales in the 72 hours after.

**`GET https://crossly.net/api/v1/automation/activity/outcomes`** — What sharing and relisting earned: likes, offers and sales in the 72 hours after.

`treated`: listings shared, relisted or bumped in the range, with likes, offers and sales `per` action in the 72 hours after it (`byKind` splits share / relist / bump). `untreated`: listings live somewhere with none of those in the range, `per` listing per 72 hours. `lift` = treated ÷ untreated (null when there is nothing to compare).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `range` | query | string | no | The window: last 24 hours, 7 days or 30 days. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.range` | string | yes | One of: `24h` \| `7d` \| `30d`. |
| `data.since` | string | yes |  |
| `data.until` | string | yes |  |
| `data.windowHours` | number | yes |  |
| `data.treated` | object | yes |  |
| `data.treated.n` | number | yes | Treated: shares / relists counted. Untreated: listings counted. |
| `data.treated.totals` | object | yes |  |
| `data.treated.per` | object | yes |  |
| `data.treated.listings` | number | yes |  |
| `data.byKind` | GetAutomationActivityOutcomeResponseDataByKind[] | yes |  |
| `data.byKind.kind` | string | yes | One of: `share` \| `relist` \| `bump`. |
| `data.byKind.n` | number | yes | Treated: shares / relists counted. Untreated: listings counted. |
| `data.byKind.totals` | object | yes |  |
| `data.byKind.per` | object | yes |  |
| `data.untreated` | object | yes |  |
| `data.untreated.n` | number | yes | Treated: shares / relists counted. Untreated: listings counted. |
| `data.untreated.totals` | object | yes |  |
| `data.untreated.per` | object | yes |  |
| `data.lift` | object | yes | treated.per ÷ untreated.per (null when the untreated rate is 0 or there is nothing to compare). |
| `data.lift.likes` | number | no |  |
| `data.lift.offers` | number | no |  |
| `data.lift.sales` | number | no |  |

```json
{
  "data": {
    "range": "24h",
    "since": "string",
    "until": "string",
    "windowHours": 0,
    "treated": {
      "n": 0,
      "totals": {
        "likes": 0,
        "offers": 0,
        "sales": 0
      },
      "per": {
        "likes": 0,
        "offers": 0,
        "sales": 0
      },
      "listings": 0
    },
    "byKind": [
      {
        "kind": "share",
        "n": 0,
        "totals": {
          "likes": 0,
          "offers": 0,
          "sales": 0
        },
        "per": {
          "likes": 0,
          "offers": 0,
          "sales": 0
        }
      }
    ],
    "untreated": {
      "n": 0,
      "totals": {
        "likes": 0,
        "offers": 0,
        "sales": 0
      },
      "per": {
        "likes": 0,
        "offers": 0,
        "sales": 0
      }
    },
    "lift": {
      "likes": 0,
      "offers": 0,
      "sales": 0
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
curl -X GET "https://crossly.net/api/v1/automation/activity/outcomes" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/automation/activity/outcomes', {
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
    "https://crossly.net/api/v1/automation/activity/outcomes",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/automation/activity/outcomes", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/automation/activity/outcomes');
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

uri = URI('https://crossly.net/api/v1/automation/activity/outcomes')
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
    .uri(URI.create("https://crossly.net/api/v1/automation/activity/outcomes"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getautomationactivityoutcome](https://crossly.net/docs/ref-getautomationactivityoutcome). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
