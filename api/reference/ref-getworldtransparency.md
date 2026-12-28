<!-- Synced from https://crossly.net/docs/ref-getworldtransparency.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One month's transparency report (YYYY-MM): reports by reason and source, decisions and median time to decide, actions by kind and issuer, appeals and overturn rate, publish reviews, second reviews of creator bans.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldtransparency](https://crossly.net/docs/ref-getworldtransparency)**, the always-current version.

## One month's transparency report (YYYY-MM): reports by reason and source, decisions and median time to decide, actions by kind and issuer, appeals and overturn rate, publish reviews, second reviews of creator bans.

**`GET https://crossly.net/api/v1/worlds/transparency/{month}`** — One month's transparency report (YYYY-MM): reports by reason and source, decisions and median time to decide, actions by kind and issuer, appeals and overturn rate, publish reviews, second reviews of creator bans.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `month` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.month` | string | yes |  |
| `data.generatedAt` | string | yes |  |
| `data.totals` | object | yes |  |
| `data.totals.reports` | number | yes |  |
| `data.totals.actions` | number | yes |  |
| `data.totals.appeals` | number | yes |  |
| `data.reportsByReason` | GetWorldTransparencyResponseDataReportsByReason[] | yes |  |
| `data.reportsByReason.key` | string | yes |  |
| `data.reportsByReason.label` | string | yes |  |
| `data.reportsByReason.count` | number | yes |  |
| `data.reportsBySource` | GetWorldTransparencyResponseDataReportsByReason[] | yes |  |
| `data.reportsBySource.key` | string | yes |  |
| `data.reportsBySource.label` | string | yes |  |
| `data.reportsBySource.count` | number | yes |  |
| `data.reportsSevere` | number | yes |  |
| `data.reportsDecided` | object | yes |  |
| `data.reportsDecided.actioned` | number | yes |  |
| `data.reportsDecided.dismissed` | number | yes |  |
| `data.reportsDecided.open` | number | yes |  |
| `data.medianHoursToDecision` | number | no |  |
| `data.actionsByKind` | GetWorldTransparencyResponseDataReportsByReason[] | yes |  |
| `data.actionsByKind.key` | string | yes |  |
| `data.actionsByKind.label` | string | yes |  |
| `data.actionsByKind.count` | number | yes |  |
| `data.actionsByIssuer` | GetWorldTransparencyResponseDataReportsByReason[] | yes |  |
| `data.actionsByIssuer.key` | string | yes |  |
| `data.actionsByIssuer.label` | string | yes |  |
| `data.actionsByIssuer.count` | number | yes |  |
| `data.altCarries` | number | yes |  |
| `data.appeals` | object | yes |  |
| `data.appeals.filed` | number | yes |  |
| `data.appeals.upheld` | number | yes |  |
| `data.appeals.overturned` | number | yes |  |
| `data.appeals.open` | number | yes |  |
| `data.appeals.overturnRate` | number | no |  |
| `data.publishReviews` | object | yes |  |
| `data.publishReviews.approved` | number | yes |  |
| `data.publishReviews.rejected` | number | yes |  |
| `data.publishReviews.changesRequested` | number | yes |  |
| `data.secondReviews` | object | yes |  |
| `data.secondReviews.approved` | number | yes |  |
| `data.secondReviews.rejected` | number | yes |  |
| `data.parentLinks` | number | yes |  |
| `data.matureEligibleAccounts` | number | yes |  |
| `data.publishedAt` | string | yes |  |

```json
{
  "data": {
    "month": "string",
    "generatedAt": "string",
    "totals": {
      "reports": 0,
      "actions": 0,
      "appeals": 0
    },
    "reportsByReason": [
      {
        "key": "string",
        "label": "string",
        "count": 0
      }
    ],
    "reportsBySource": [
      {
        "key": "string",
        "label": "string",
        "count": 0
      }
    ],
    "reportsSevere": 0,
    "reportsDecided": {
      "actioned": 0,
      "dismissed": 0,
      "open": 0
    },
    "medianHoursToDecision": 0,
    "actionsByKind": [
      {
        "key": "string",
        "label": "string",
        "count": 0
      }
    ],
    "actionsByIssuer": [
      {
        "key": "string",
        "label": "string",
        "count": 0
      }
    ],
    "altCarries": 0,
    "appeals": {
      "filed": 0,
      "upheld": 0,
      "overturned": 0,
      "open": 0,
      "overturnRate": 0
    },
    "publishReviews": {
      "approved": 0,
      "rejected": 0,
      "changesRequested": 0
    },
    "secondReviews": {
      "approved": 0,
      "rejected": 0
    },
    "parentLinks": 0,
    "matureEligibleAccounts": 0,
    "publishedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/worlds/transparency/{month}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/transparency/{month}', {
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
    "https://crossly.net/api/v1/worlds/transparency/{month}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/transparency/{month}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/transparency/{month}');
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

uri = URI('https://crossly.net/api/v1/worlds/transparency/{month}')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/transparency/{month}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldtransparency](https://crossly.net/docs/ref-getworldtransparency). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
