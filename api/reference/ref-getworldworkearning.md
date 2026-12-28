<!-- Synced from https://crossly.net/docs/ref-getworldworkearning.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What your shifts paid, by rail.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldworkearning](https://crossly.net/docs/ref-getworldworkearning)**, the always-current version.

## What your shifts paid, by rail.

**`GET https://crossly.net/api/v1/world/work/earnings`** — What your shifts paid, by rail.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.totals` | object | yes |  |
| `data.totals.cash` | object | yes |  |
| `data.totals.cbx` | object | yes |  |
| `data.totals.bucks` | object | yes |  |
| `data.lines` | GetWorldWorkEarningResponseDataLines[] | yes |  |
| `data.lines.assignmentId` | string | yes |  |
| `data.lines.shiftTitle` | string | yes |  |
| `data.lines.place` | string | yes |  |
| `data.lines.endedAt` | string | yes |  |
| `data.lines.rail` | string | yes | One of: `cash` \| `cbx` \| `bucks`. |
| `data.lines.cents` | number | no |  |
| `data.lines.state` | string | yes | One of: `pending` \| `failed` \| `paid` \| `held_for_onboarding`. |
| `data.lines.failure` | string | no |  |
| `data.connect` | object | yes |  |
| `data.connect.status` | string | yes |  |
| `data.connect.needsOnboarding` | boolean | yes |  |

```json
{
  "data": {
    "totals": {
      "cash": {
        "paidCents": 0,
        "pendingCents": 0,
        "heldCents": 0
      },
      "cbx": {
        "paidCents": 0,
        "pendingCents": 0,
        "heldCents": 0
      },
      "bucks": {
        "paidCents": 0,
        "pendingCents": 0,
        "heldCents": 0
      }
    },
    "lines": [
      {
        "assignmentId": "string",
        "shiftTitle": "string",
        "place": "string",
        "endedAt": "string",
        "rail": "cash",
        "cents": 0,
        "state": "pending",
        "failure": "string"
      }
    ],
    "connect": {
      "status": "string",
      "needsOnboarding": true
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
curl -X GET "https://crossly.net/api/v1/world/work/earnings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/work/earnings', {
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
    "https://crossly.net/api/v1/world/work/earnings",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/work/earnings", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/work/earnings');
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

uri = URI('https://crossly.net/api/v1/world/work/earnings')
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
    .uri(URI.create("https://crossly.net/api/v1/world/work/earnings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldworkearning](https://crossly.net/docs/ref-getworldworkearning). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
