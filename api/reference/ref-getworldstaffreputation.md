<!-- Synced from https://crossly.net/docs/ref-getworldstaffreputation.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your employer reputation, rated by the people who worked your public jobs.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldstaffreputation](https://crossly.net/docs/ref-getworldstaffreputation)**, the always-current version.

## Your employer reputation, rated by the people who worked your public jobs.

**`GET https://crossly.net/api/v1/world/staff/reputation`** — Your employer reputation, rated by the people who worked your public jobs.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.score` | object | yes |  |
| `data.score.stars` | number | yes | 1.0 .. 5.0, one decimal. |
| `data.score.tenths` | number | yes | The same in tenths (the unit postings store `min_worker_rep` in). |
| `data.score.count` | number | yes |  |
| `data.score.isNew` | boolean | yes | True while too few ratings exist to say much ("New"). |
| `data.dimensions` | object | yes |  |
| `data.dimensions.paidOnTime` | number | no |  |
| `data.dimensions.accurate` | number | no |  |
| `data.dimensions.conduct` | number | no |  |
| `data.ratings` | GetWorldStaffReputationResponseDataRatings[] | yes |  |
| `data.ratings.shiftId` | string | yes |  |
| `data.ratings.shiftTitle` | string | yes |  |
| `data.ratings.at` | string | yes |  |
| `data.ratings.mean` | number | yes |  |
| `data.ratings.scores` | object | yes |  |
| `data.ratings.comment` | string | no |  |
| `data.ratings.by` | string | yes | The rater's display name (public employees are named; nothing else about them). |

```json
{
  "data": {
    "score": {
      "stars": 0,
      "tenths": 0,
      "count": 0,
      "isNew": true
    },
    "dimensions": {
      "paidOnTime": 0,
      "accurate": 0,
      "conduct": 0
    },
    "ratings": [
      {
        "shiftId": "string",
        "shiftTitle": "string",
        "at": "string",
        "mean": 0,
        "scores": {},
        "comment": "string",
        "by": "string"
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/world/staff/reputation" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/staff/reputation', {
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
    "https://crossly.net/api/v1/world/staff/reputation",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/staff/reputation", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/staff/reputation');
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

uri = URI('https://crossly.net/api/v1/world/staff/reputation')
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
    .uri(URI.create("https://crossly.net/api/v1/world/staff/reputation"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldstaffreputation](https://crossly.net/docs/ref-getworldstaffreputation). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
