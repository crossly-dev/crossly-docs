<!-- Synced from https://crossly.net/docs/ref-createlistingschedule.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Schedule a publish, delist or relist of listings for a time, or on a drip over days.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingschedule](https://crossly.net/docs/ref-createlistingschedule)**, the always-current version.

## Schedule a publish, delist or relist of listings for a time, or on a drip over days.

**`POST https://crossly.net/api/v1/listings/schedule`** — Schedule a publish, delist or relist of listings for a time, or on a drip over days.

`verb` publish (default), delist or relist. mode `at`: every listing at `at`. mode `drip`: `perDay` a day from `startAt`, or spread across `times` ("HH:MM" in `tz`) each day. publish: `platforms` = where to publish (omitted = keep the ones booked); new marketplaces pass the plan, the monthly crosspost cap and the fee check (`confirmOverFreeQuota`). delist / relist: `platforms` omitted = every marketplace it is live on. Booking a listing again moves it. Returns { verb, scheduled, skipped[], firstAt, lastAt, days, message }.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `ids` | string[] | yes |  |
| `verb` | string | no | One of: `publish` \| `delist` \| `relist`. |
| `mode` | string | yes | One of: `at` \| `drip`. |
| `at` | string | no |  |
| `perDay` | integer | no |  |
| `startAt` | string | no |  |
| `times` | string[] | no |  |
| `tz` | string | no |  |
| `platforms` | string[] | no |  |
| `confirmOverFreeQuota` | boolean | no |  |

```json
{
  "ids": [
    "string"
  ],
  "verb": "publish",
  "mode": "at",
  "at": "2024-01-01T00:00:00Z",
  "perDay": 0,
  "startAt": "2024-01-01T00:00:00Z",
  "times": [
    "string"
  ],
  "tz": "string",
  "platforms": [
    "string"
  ],
  "confirmOverFreeQuota": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.verb` | string | yes | One of: `relist` \| `delist` \| `publish`. |
| `data.scheduled` | number | yes | Listings booked (or moved). |
| `data.skipped` | CreateListingScheduleResponseDataSkipped[] | yes | Listings left out, with why. |
| `data.skipped.listingId` | string | yes |  |
| `data.skipped.reason` | string | yes | One of: `not_found` \| `no_platforms` \| `not_live` \| `over_cap`. |
| `data.firstAt` | string | no |  |
| `data.lastAt` | string | no |  |
| `data.days` | number | yes | Days the booking spans (1 for mode 'at'). |
| `data.message` | string | yes |  |

```json
{
  "data": {
    "verb": "relist",
    "scheduled": 0,
    "skipped": [
      {
        "listingId": "string",
        "reason": "not_found"
      }
    ],
    "firstAt": "string",
    "lastAt": "string",
    "days": 0,
    "message": "string"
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
curl -X POST "https://crossly.net/api/v1/listings/schedule" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"ids":["string"],"verb":"publish","mode":"at","at":"2024-01-01T00:00:00Z","perDay":0,"startAt":"2024-01-01T00:00:00Z","times":["string"],"tz":"string","platforms":["string"],"confirmOverFreeQuota":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/schedule', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"ids":["string"],"verb":"publish","mode":"at","at":"2024-01-01T00:00:00Z","perDay":0,"startAt":"2024-01-01T00:00:00Z","times":["string"],"tz":"string","platforms":["string"],"confirmOverFreeQuota":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/schedule",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"ids": ["string"], "verb": "publish", "mode": "at", "at": "2024-01-01T00:00:00Z", "perDay": 0, "startAt": "2024-01-01T00:00:00Z", "times": ["string"], "tz": "string", "platforms": ["string"], "confirmOverFreeQuota": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/schedule", strings.NewReader(`{"ids":["string"],"verb":"publish","mode":"at","at":"2024-01-01T00:00:00Z","perDay":0,"startAt":"2024-01-01T00:00:00Z","times":["string"],"tz":"string","platforms":["string"],"confirmOverFreeQuota":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/schedule');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"ids":["string"],"verb":"publish","mode":"at","at":"2024-01-01T00:00:00Z","perDay":0,"startAt":"2024-01-01T00:00:00Z","times":["string"],"tz":"string","platforms":["string"],"confirmOverFreeQuota":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/schedule')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"ids":["string"],"verb":"publish","mode":"at","at":"2024-01-01T00:00:00Z","perDay":0,"startAt":"2024-01-01T00:00:00Z","times":["string"],"tz":"string","platforms":["string"],"confirmOverFreeQuota":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/schedule"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"ids\":[\"string\"],\"verb\":\"publish\",\"mode\":\"at\",\"at\":\"2024-01-01T00:00:00Z\",\"perDay\":0,\"startAt\":\"2024-01-01T00:00:00Z\",\"times\":[\"string\"],\"tz\":\"string\",\"platforms\":[\"string\"],\"confirmOverFreeQuota\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingschedule](https://crossly.net/docs/ref-createlistingschedule). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
