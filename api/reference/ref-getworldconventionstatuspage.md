<!-- Synced from https://crossly.net/docs/ref-getworldconventionstatuspage.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The status page: sellers, booths filled per tier, walk-ins, sales of brought listings, booth fees paid and owed.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldconventionstatuspage](https://crossly.net/docs/ref-getworldconventionstatuspage)**, the always-current version.

## The status page: sellers, booths filled per tier, walk-ins, sales of brought listings, booth fees paid and owed.

**`GET https://crossly.net/api/v1/world/conventions/{id}/status-page`** — The status page: sellers, booths filled per tier, walk-ins, sales of brought listings, booth fees paid and owed.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `conventionId` | string | yes |  |
| `status` | string | yes |  |
| `sellers` | object | yes |  |
| `sellers.applied` | number | yes |  |
| `sellers.accepted` | number | yes |  |
| `sellers.checkedIn` | number | yes |  |
| `sellers.declined` | number | yes |  |
| `booths` | GetWorldConventionStatusPageResponseBooths[] | yes |  |
| `booths.tierId` | string | yes |  |
| `booths.name` | string | yes |  |
| `booths.size` | string | yes | One of: `small` \| `large` \| `medium`. |
| `booths.count` | number | yes |  |
| `booths.filled` | number | yes |  |
| `attendance` | object | yes |  |
| `attendance.walkIns` | number | yes |  |
| `sales` | object | yes |  |
| `sales.count` | number | yes |  |
| `sales.grossCents` | number | yes |  |
| `sales.shareCents` | number | yes |  |
| `money` | object | yes |  |
| `money.boothFeesCents` | number | yes |  |
| `money.boothFeesPaid` | number | yes |  |
| `money.boothFeesOwed` | number | yes |  |

```json
{
  "conventionId": "string",
  "status": "string",
  "sellers": {
    "applied": 0,
    "accepted": 0,
    "checkedIn": 0,
    "declined": 0
  },
  "booths": [
    {
      "tierId": "string",
      "name": "string",
      "size": "small",
      "count": 0,
      "filled": 0
    }
  ],
  "attendance": {
    "walkIns": 0
  },
  "sales": {
    "count": 0,
    "grossCents": 0,
    "shareCents": 0
  },
  "money": {
    "boothFeesCents": 0,
    "boothFeesPaid": 0,
    "boothFeesOwed": 0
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
curl -X GET "https://crossly.net/api/v1/world/conventions/{id}/status-page" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/conventions/{id}/status-page', {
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
    "https://crossly.net/api/v1/world/conventions/{id}/status-page",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/conventions/{id}/status-page", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/conventions/{id}/status-page');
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

uri = URI('https://crossly.net/api/v1/world/conventions/{id}/status-page')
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
    .uri(URI.create("https://crossly.net/api/v1/world/conventions/{id}/status-page"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldconventionstatuspage](https://crossly.net/docs/ref-getworldconventionstatuspage). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
