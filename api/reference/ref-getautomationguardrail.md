<!-- Synced from https://crossly.net/docs/ref-getautomationguardrail.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Get the store's automation guardrails.

> Read this page on crossly.net: **[crossly.net/docs/ref-getautomationguardrail](https://crossly.net/docs/ref-getautomationguardrail)**, the always-current version.

## Get the store's automation guardrails.

**`GET https://crossly.net/api/v1/automation/guardrails`** — Get the store's automation guardrails.

`paused` / `pausedUntil` (and `pausedNow`, whether the pause is in force), `quietHours` ({ start, end, tz, days }), `platformCaps` (the seller's own daily limits; missing = recommended), `limits` (every daily limit in force with its recommended value), and price safety: `maxSingleDropBps`, `maxDropPer30dBps`, `protectedTags`, `minMarginBps` (basis points; null = off). `timezone` is the zone days and quiet hours are counted in.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.storeId` | string | no | null when the seller has no store yet (the defaults are shown; the first save creates the store). |
| `data.pausedNow` | boolean | yes | The pause is in force right now (paused, and its date, if any, still ahead). |
| `data.timezone` | string | yes | The zone days and quiet hours are counted in. |
| `data.limits` | AutomationResponseDataLimits[] | yes | Every daily limit in force, recommended values alongside. |
| `data.limits.platform` | string | yes |  |
| `data.limits.action` | string | yes | One of: `offers` \| `shares` \| `follows` \| `relists` \| `price_changes` \| `likes`. |
| `data.limits.cap` | number | yes |  |
| `data.limits.recommended` | number | no |  |
| `data.limits.custom` | boolean | yes |  |
| `data.paused` | boolean | yes |  |
| `data.pausedUntil` | string | no | ISO time the pause lifts by itself; null = until resumed. |
| `data.quietHours` | object | no |  |
| `data.quietHours.start` | string | yes | 'HH:MM', 24-hour. |
| `data.quietHours.end` | string | yes |  |
| `data.quietHours.tz` | string | no | IANA zone; null = the seller's own zone. |
| `data.quietHours.days` | number[] | no | Weekdays (0 = Sunday) the window STARTS on; empty or missing = every day. |
| `data.platformCaps` | object | yes |  |
| `data.maxSingleDropBps` | number | no |  |
| `data.maxDropPer30dBps` | number | no |  |
| `data.protectedTags` | string[] | yes |  |
| `data.minMarginBps` | number | no |  |
| `data.updatedAt` | string | no |  |

```json
{
  "data": {
    "storeId": "string",
    "pausedNow": true,
    "timezone": "string",
    "limits": [
      {
        "platform": "string",
        "action": "offers",
        "cap": 0,
        "recommended": 0,
        "custom": true
      }
    ],
    "paused": true,
    "pausedUntil": "string",
    "quietHours": {
      "start": "string",
      "end": "string",
      "tz": "string",
      "days": [
        0
      ]
    },
    "platformCaps": {},
    "maxSingleDropBps": 0,
    "maxDropPer30dBps": 0,
    "protectedTags": [
      "string"
    ],
    "minMarginBps": 0,
    "updatedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/automation/guardrails" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/automation/guardrails', {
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
    "https://crossly.net/api/v1/automation/guardrails",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/automation/guardrails", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/automation/guardrails');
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

uri = URI('https://crossly.net/api/v1/automation/guardrails')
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
    .uri(URI.create("https://crossly.net/api/v1/automation/guardrails"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getautomationguardrail](https://crossly.net/docs/ref-getautomationguardrail). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
