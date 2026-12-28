<!-- Synced from https://crossly.net/docs/ref-updateautomationguardrail.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Update the store's automation guardrails.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateautomationguardrail](https://crossly.net/docs/ref-updateautomationguardrail)**, the always-current version.

## Update the store's automation guardrails.

**`PUT https://crossly.net/api/v1/automation/guardrails`** — Update the store's automation guardrails.

Only the fields sent change. `platformCaps` replaces the seller's own daily limits (`{ poshmark: { shares: 6000 } }`; a missing action uses the recommended limit, max 100000). `quietHours` is `{ start: "HH:MM", end: "HH:MM", tz?, days? }` (days 0 = Sunday) or null. Price safety is in basis points (2500 = 25%), null = off. Returns the guardrails.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `paused` | boolean | no |  |
| `pausedUntil` | string | no |  |
| `quietHours` | object | no |  |
| `quietHours.start` | string | yes | 'HH:MM', 24-hour. |
| `quietHours.end` | string | yes |  |
| `quietHours.tz` | string | no | IANA zone; null = the seller's own zone. |
| `quietHours.days` | number[] | no | Weekdays (0 = Sunday) the window STARTS on; empty or missing = every day. |
| `platformCaps` | object | no |  |
| `maxSingleDropBps` | number | no |  |
| `maxDropPer30dBps` | number | no |  |
| `protectedTags` | string[] | no |  |
| `minMarginBps` | number | no |  |

```json
{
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
  "minMarginBps": 0
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/automation/guardrails`.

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
curl -X PUT "https://crossly.net/api/v1/automation/guardrails" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"paused":true,"pausedUntil":"string","quietHours":{"start":"string","end":"string","tz":"string","days":[0]},"platformCaps":{},"maxSingleDropBps":0,"maxDropPer30dBps":0,"protectedTags":["string"],"minMarginBps":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/automation/guardrails', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"paused":true,"pausedUntil":"string","quietHours":{"start":"string","end":"string","tz":"string","days":[0]},"platformCaps":{},"maxSingleDropBps":0,"maxDropPer30dBps":0,"protectedTags":["string"],"minMarginBps":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/automation/guardrails",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"paused": True, "pausedUntil": "string", "quietHours": {"start": "string", "end": "string", "tz": "string", "days": [0]}, "platformCaps": {}, "maxSingleDropBps": 0, "maxDropPer30dBps": 0, "protectedTags": ["string"], "minMarginBps": 0},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/automation/guardrails", strings.NewReader(`{"paused":true,"pausedUntil":"string","quietHours":{"start":"string","end":"string","tz":"string","days":[0]},"platformCaps":{},"maxSingleDropBps":0,"maxDropPer30dBps":0,"protectedTags":["string"],"minMarginBps":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/automation/guardrails');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"paused":true,"pausedUntil":"string","quietHours":{"start":"string","end":"string","tz":"string","days":[0]},"platformCaps":{},"maxSingleDropBps":0,"maxDropPer30dBps":0,"protectedTags":["string"],"minMarginBps":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/automation/guardrails')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"paused":true,"pausedUntil":"string","quietHours":{"start":"string","end":"string","tz":"string","days":[0]},"platformCaps":{},"maxSingleDropBps":0,"maxDropPer30dBps":0,"protectedTags":["string"],"minMarginBps":0}'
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
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"paused\":true,\"pausedUntil\":\"string\",\"quietHours\":{\"start\":\"string\",\"end\":\"string\",\"tz\":\"string\",\"days\":[0]},\"platformCaps\":{},\"maxSingleDropBps\":0,\"maxDropPer30dBps\":0,\"protectedTags\":[\"string\"],\"minMarginBps\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateautomationguardrail](https://crossly.net/docs/ref-updateautomationguardrail). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
