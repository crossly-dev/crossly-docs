<!-- Synced from https://crossly.net/docs/ref-createworldstaffpostingstatus.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Open, pause or close a posting.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldstaffpostingstatus](https://crossly.net/docs/ref-createworldstaffpostingstatus)**, the always-current version.

## Open, pause or close a posting.

**`POST https://crossly.net/api/v1/world/staff/postings/{id}/status`** — Open, pause or close a posting.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `status` | string | yes | One of: `paused` \| `open` \| `closed`. |

```json
{
  "status": "paused"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/world/staff/postings`.

```json
{
  "data": {
    "id": "string",
    "storefrontId": "string",
    "target": {
      "kind": "string",
      "id": "string",
      "slug": "string",
      "name": "string"
    },
    "role": "string",
    "title": "string",
    "description": "string",
    "visibility": "private",
    "pay": {
      "rail": "cash",
      "basis": "shift",
      "cents": 0,
      "bps": 0
    },
    "timezone": "string",
    "recurrence": {
      "freq": "weekly",
      "days": [
        0
      ],
      "until": "string",
      "count": 0
    },
    "startsAt": "string",
    "endsAt": "string",
    "whitelist": {
      "mode": "team",
      "userIds": [
        "string"
      ]
    },
    "blacklist": [
      "string"
    ],
    "minWorkerRep": 0,
    "requiredBadges": [
      "string"
    ],
    "maxStaff": 0,
    "autoApprove": {
      "minRep": 0,
      "teamMembers": true,
      "previousWorkers": true
    },
    "breaks": {
      "everyMinutes": 0,
      "minutes": 0,
      "paid": true
    },
    "checkIn": {
      "graceMinutes": 0,
      "presenceRatio": 0,
      "requireCheckIn": true
    },
    "noShow": {
      "penaltyRep": 0,
      "strikesToBlock": 0
    },
    "notes": "string",
    "status": "paused",
    "createdAt": "string"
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
curl -X POST "https://crossly.net/api/v1/world/staff/postings/{id}/status" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"status":"paused"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/staff/postings/{id}/status', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"status":"paused"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/world/staff/postings/{id}/status",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"status": "paused"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/world/staff/postings/{id}/status", strings.NewReader(`{"status":"paused"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/staff/postings/{id}/status');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"status":"paused"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/world/staff/postings/{id}/status')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"status":"paused"}'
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
    .uri(URI.create("https://crossly.net/api/v1/world/staff/postings/{id}/status"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"status\":\"paused\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldstaffpostingstatus](https://crossly.net/docs/ref-createworldstaffpostingstatus). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
