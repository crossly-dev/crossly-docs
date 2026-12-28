<!-- Synced from https://crossly.net/docs/ref-getanalytictoday.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Today's checklist + 14-day activity streak.

> Read this page on crossly.net: **[crossly.net/docs/ref-getanalytictoday](https://crossly.net/docs/ref-getanalytictoday)**, the always-current version.

## Today's checklist + 14-day activity streak.

**`GET https://crossly.net/api/v1/analytics/today`** — Today's checklist + 14-day activity streak.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `checklist` | object | yes |  |
| `checklist.ordersToShip` | number | yes |  |
| `checklist.unreadMessages` | number | yes |  |
| `checklist.listingsStaleEnoughToRelist` | number | yes |  |
| `checklist.draftsWaiting` | number | yes |  |
| `streak` | object | yes |  |
| `streak.current` | number | yes |  |
| `streak.longest` | number | yes |  |
| `streak.lastActiveDate` | string | no |  |
| `activitySparkline` | number[] | yes |  |
| `inbox` | object | yes |  |
| `inbox.unread` | number | yes | Unread conversations + unopened offers — the Unread tab's rows (services/inbox/attention.ts). |
| `inbox.awaitingReply` | number | yes | Threads and offers waiting on the seller — the Needs reply tab's rows. |
| `inbox.medianResponseHours` | number | no | Median hours from a buyer's question to the seller's reply, last 90 days; null below MIN_ANSWERED. |
| `inbox.answered` | number | yes | Questions answered in the window (the median's sample). |

```json
{
  "checklist": {
    "ordersToShip": 0,
    "unreadMessages": 0,
    "listingsStaleEnoughToRelist": 0,
    "draftsWaiting": 0
  },
  "streak": {
    "current": 0,
    "longest": 0,
    "lastActiveDate": "string"
  },
  "activitySparkline": [
    0
  ],
  "inbox": {
    "unread": 0,
    "awaitingReply": 0,
    "medianResponseHours": 0,
    "answered": 0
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
curl -X GET "https://crossly.net/api/v1/analytics/today" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/today', {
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
    "https://crossly.net/api/v1/analytics/today",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/today", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/today');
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

uri = URI('https://crossly.net/api/v1/analytics/today')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/today"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getanalytictoday](https://crossly.net/docs/ref-getanalytictoday). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
