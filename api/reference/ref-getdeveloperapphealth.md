<!-- Synced from https://crossly.net/docs/ref-getdeveloperapphealth.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your app's API health: write-request counts by status class (24 h, 7 d) across every seller using it, top error codes with advice, a retry-storm flag, the last 50 failed requests (message and correlation id only on requests made with your own account), and from Atlas: how many people authorized the app and with which scopes (counts, never who) and the token endpoint's OAuth errors by code (e.g. invalid_grant) with the latest one.

> Read this page on crossly.net: **[crossly.net/docs/ref-getdeveloperapphealth](https://crossly.net/docs/ref-getdeveloperapphealth)**, the always-current version.

## Your app's API health: write-request counts by status class (24 h, 7 d) across every seller using it, top error codes with advice, a retry-storm flag, the last 50 failed requests (message and correlation id only on requests made with your own account), and from Atlas: how many people authorized the app and with which scopes (counts, never who) and the token endpoint's OAuth errors by code (e.g. invalid_grant) with the latest one.

**`GET https://crossly.net/api/v1/developer/apps/{appId}/health`** — Your app's API health: write-request counts by status class (24 h, 7 d) across every seller using it, top error codes with advice, a retry-storm flag, the last 50 failed requests (message and correlation id only on requests made with your own account), and from Atlas: how many people authorized the app and with which scopes (counts, never who) and the token endpoint's OAuth errors by code (e.g. invalid_grant) with the latest one.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.appId` | string | yes |  |
| `data.generatedAt` | string | yes |  |
| `data.coverage` | string | yes | What the numbers count (write requests; reads are not recorded per request). |
| `data.last24h` | object | yes |  |
| `data.last24h.total` | number | yes |  |
| `data.last24h.byClass` | object | yes |  |
| `data.last24h.failed` | number | yes | Failures (4xx + 5xx). |
| `data.last24h.errorRate` | number | yes | failed / total, 0..1, 0 when there were none. |
| `data.last24h.rateLimited` | number | yes | 429s, including Crossly's `retry_storm` refusals. |
| `data.last24h.planLimited` | number | yes | 402s: a seller at a plan limit (`plan_limit_reached`). |
| `data.last7d` | object | yes |  |
| `data.last7d.total` | number | yes |  |
| `data.last7d.byClass` | object | yes |  |
| `data.last7d.failed` | number | yes | Failures (4xx + 5xx). |
| `data.last7d.errorRate` | number | yes | failed / total, 0..1, 0 when there were none. |
| `data.last7d.rateLimited` | number | yes | 429s, including Crossly's `retry_storm` refusals. |
| `data.last7d.planLimited` | number | yes | 402s: a seller at a plan limit (`plan_limit_reached`). |
| `data.topErrors` | GetDeveloperAppHealthResponseDataTopErrors[] | yes |  |
| `data.topErrors.code` | string | yes |  |
| `data.topErrors.httpStatus` | number | yes |  |
| `data.topErrors.count7d` | number | yes |  |
| `data.topErrors.count24h` | number | yes |  |
| `data.topErrors.lastSeenAt` | string | yes |  |
| `data.topErrors.sampleRoute` | string | yes | The route template of the latest occurrence, e.g. `POST /api/v1/inventory`. |
| `data.topErrors.latestMessage` | string | no |  |
| `data.topErrors.messageSource` | string | no | yours: verbatim, from your own requests. shared: a redacted template several sellers got. null: hidden. One of: `shared` \| `yours`. |
| `data.topErrors.affectedInstalls` | number | yes | Distinct installs (sellers) that hit it in 7 days. A count, never who. |
| `data.topErrors.advice` | string | yes | What to do about it, from the status. |
| `data.retryStorm` | object | no | The worst storm in the last hour, or null. |
| `data.retryStorm.code` | string | yes |  |
| `data.retryStorm.route` | string | yes |  |
| `data.retryStorm.httpStatus` | number | yes |  |
| `data.retryStorm.countLastHour` | number | yes |  |
| `data.retryStorm.perMinute` | number | yes |  |
| `data.retryStorm.bucketsHit` | number | yes | 5-minute buckets of the last hour it appeared in (of `bucketsTotal`). |
| `data.retryStorm.bucketsTotal` | number | yes |  |
| `data.retryStorm.firstSeenAt` | string | yes |  |
| `data.retryStorm.lastSeenAt` | string | yes |  |
| `data.retryStorm.advice` | string | yes |  |
| `data.recentFailures` | GetDeveloperAppHealthResponseDataRecentFailures[] | yes |  |
| `data.recentFailures.at` | string | yes |  |
| `data.recentFailures.route` | string | yes |  |
| `data.recentFailures.httpStatus` | number | yes |  |
| `data.recentFailures.code` | string | yes |  |
| `data.recentFailures.yours` | boolean | yes | True when you were the acting user: only then are message and correlation id shown. |
| `data.recentFailures.correlationId` | string | no |  |
| `data.recentFailures.message` | string | no |  |
| `data.atlas` | object | no | What Atlas (the authorization server) knows that the request audit cannot see: who authorized the app (counts and scopes, never who) and the token endpoint's OAuth errors by code (atlas.ts). Null with `atlasNote` when the app is not on Atlas or Atlas could not be read. |
| `data.atlas.consents` | object | no |  |
| `data.atlas.tokenEndpoint` | object | no |  |
| `data.atlasNote` | string | no |  |
| `data.privacy` | string | yes |  |

```json
{
  "data": {
    "appId": "string",
    "generatedAt": "string",
    "coverage": "string",
    "last24h": {
      "total": 0,
      "byClass": {
        "5xx": 0,
        "3xx": 0,
        "2xx": 0,
        "4xx": 0
      },
      "failed": 0,
      "errorRate": 0,
      "rateLimited": 0,
      "planLimited": 0
    },
    "last7d": {
      "total": 0,
      "byClass": {
        "5xx": 0,
        "3xx": 0,
        "2xx": 0,
        "4xx": 0
      },
      "failed": 0,
      "errorRate": 0,
      "rateLimited": 0,
      "planLimited": 0
    },
    "topErrors": [
      {
        "code": "string",
        "httpStatus": 0,
        "count7d": 0,
        "count24h": 0,
        "lastSeenAt": "string",
        "sampleRoute": "string",
        "latestMessage": "string",
        "messageSource": "shared",
        "affectedInstalls": 0,
        "advice": "string"
      }
    ],
    "retryStorm": {
      "code": "string",
      "route": "string",
      "httpStatus": 0,
      "countLastHour": 0,
      "perMinute": 0,
      "bucketsHit": 0,
      "bucketsTotal": 0,
      "firstSeenAt": "string",
      "lastSeenAt": "string",
      "advice": "string"
    },
    "recentFailures": [
      {
        "at": "string",
        "route": "string",
        "httpStatus": 0,
        "code": "string",
        "yours": true,
        "correlationId": "string",
        "message": "string"
      }
    ],
    "atlas": {
      "consents": {
        "total": 0,
        "active": 0,
        "activeLast7d": 0,
        "scopes": [
          {}
        ],
        "lastUsedAt": "string",
        "truncated": true
      },
      "tokenEndpoint": {
        "days": 0,
        "calls": 0,
        "tokenIssuances": 0,
        "errors": 0,
        "rateLimited": 0,
        "errorsByCode": [
          {}
        ],
        "latestError": {
          "code": "string",
          "endpoint": "string",
          "at": "string"
        },
        "daily": [
          {}
        ]
      }
    },
    "atlasNote": "string",
    "privacy": "string"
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
curl -X GET "https://crossly.net/api/v1/developer/apps/{appId}/health" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/health', {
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
    "https://crossly.net/api/v1/developer/apps/{appId}/health",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/developer/apps/{appId}/health", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/health');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/health')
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/health"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getdeveloperapphealth](https://crossly.net/docs/ref-getdeveloperapphealth). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
