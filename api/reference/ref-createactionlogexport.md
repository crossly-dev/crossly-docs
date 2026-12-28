<!-- Synced from https://crossly.net/docs/ref-createactionlogexport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Queue an export of the Activity Log: every event (csv, ndjson, pdf) or a summary report (pdf, ndjson). Poll GET /api/v1/action-log/exports/{exportId}, then download it. Exports never contain IP addresses.

> Read this page on crossly.net: **[crossly.net/docs/ref-createactionlogexport](https://crossly.net/docs/ref-createactionlogexport)**, the always-current version.

## Queue an export of the Activity Log: every event (csv, ndjson, pdf) or a summary report (pdf, ndjson). Poll GET /api/v1/action-log/exports/{exportId}, then download it. Exports never contain IP addresses.

**`POST https://crossly.net/api/v1/action-log/exports`** — Queue an export of the Activity Log: every event (csv, ndjson, pdf) or a summary report (pdf, ndjson). Poll GET /api/v1/action-log/exports/{exportId}, then download it. Exports never contain IP addresses.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `format` | string | yes | One of: `csv` \| `pdf` \| `ndjson`. |
| `report` | string | no | One of: `events` \| `summary`. Default: `events`. |
| `filters` | object | no | The list filters, applied exactly as the list applies them, for every format and for summary reports. |
| `filters.action` | string | no | A canonical action key (`listing.delist`, see the public action catalog) or a legacy action word. |
| `filters.actorUserId` | string | no | Only what one team member did. |
| `filters.status` | string | no | One of: `success` \| `failure`. |
| `filters.targetType` | string | no | With targetId: events about that object (any of their targets). |
| `filters.targetId` | string | no |  |
| `filters.area` | string | no | A seller area: every action of that area (the grouped filter of the dashboard). One of: `listings` \| `inventory` \| `orders` \| `shipping` \| `messages` \| `automations` \| `connections` \| `settings` \| `billing` \| `account` \| `emails`. |
| `filters.platform` | string | no | Platform id (`ebay`, `poshmark`, ...). |
| `filters.category` | string | no |  |
| `filters.source` | string | no |  |
| `filters.q` | string | no | A search in the activity query language (`action:listing.* -outcome:failure "free text"`), ANDed with the other filters. POST /api/v1/action-log/search/translate turns a question in words into one. |
| `filters.since` | string | no | Inclusive lower bound on when the action happened. |
| `filters.until` | string | no | Exclusive upper bound. |

```json
{
  "format": "csv",
  "report": "events",
  "filters": {
    "action": "string",
    "actorUserId": "string",
    "status": "success",
    "targetType": "string",
    "targetId": "string",
    "area": "listings",
    "platform": "string",
    "category": "string",
    "source": "string",
    "q": "string",
    "since": "2024-01-01T00:00:00Z",
    "until": "2024-01-01T00:00:00Z"
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `state` | string | yes |  |
| `format` | string | yes |  |
| `report` | string | yes |  |
| `empty` | boolean | yes |  |
| `rows` | number | no |  |
| `error` | string | no |  |
| `createdAt` | string | yes |  |
| `expiresAt` | string | no |  |

```json
{
  "id": "string",
  "state": "string",
  "format": "string",
  "report": "string",
  "empty": true,
  "rows": 0,
  "error": "string",
  "createdAt": "string",
  "expiresAt": "string"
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
curl -X POST "https://crossly.net/api/v1/action-log/exports" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"format":"csv","report":"events","filters":{"action":"string","actorUserId":"string","status":"success","targetType":"string","targetId":"string","area":"listings","platform":"string","category":"string","source":"string","q":"string","since":"2024-01-01T00:00:00Z","until":"2024-01-01T00:00:00Z"}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/action-log/exports', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"format":"csv","report":"events","filters":{"action":"string","actorUserId":"string","status":"success","targetType":"string","targetId":"string","area":"listings","platform":"string","category":"string","source":"string","q":"string","since":"2024-01-01T00:00:00Z","until":"2024-01-01T00:00:00Z"}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/action-log/exports",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"format": "csv", "report": "events", "filters": {"action": "string", "actorUserId": "string", "status": "success", "targetType": "string", "targetId": "string", "area": "listings", "platform": "string", "category": "string", "source": "string", "q": "string", "since": "2024-01-01T00:00:00Z", "until": "2024-01-01T00:00:00Z"}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/action-log/exports", strings.NewReader(`{"format":"csv","report":"events","filters":{"action":"string","actorUserId":"string","status":"success","targetType":"string","targetId":"string","area":"listings","platform":"string","category":"string","source":"string","q":"string","since":"2024-01-01T00:00:00Z","until":"2024-01-01T00:00:00Z"}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/action-log/exports');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"format":"csv","report":"events","filters":{"action":"string","actorUserId":"string","status":"success","targetType":"string","targetId":"string","area":"listings","platform":"string","category":"string","source":"string","q":"string","since":"2024-01-01T00:00:00Z","until":"2024-01-01T00:00:00Z"}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/action-log/exports')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"format":"csv","report":"events","filters":{"action":"string","actorUserId":"string","status":"success","targetType":"string","targetId":"string","area":"listings","platform":"string","category":"string","source":"string","q":"string","since":"2024-01-01T00:00:00Z","until":"2024-01-01T00:00:00Z"}}'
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
    .uri(URI.create("https://crossly.net/api/v1/action-log/exports"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"format\":\"csv\",\"report\":\"events\",\"filters\":{\"action\":\"string\",\"actorUserId\":\"string\",\"status\":\"success\",\"targetType\":\"string\",\"targetId\":\"string\",\"area\":\"listings\",\"platform\":\"string\",\"category\":\"string\",\"source\":\"string\",\"q\":\"string\",\"since\":\"2024-01-01T00:00:00Z\",\"until\":\"2024-01-01T00:00:00Z\"}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createactionlogexport](https://crossly.net/docs/ref-createactionlogexport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
