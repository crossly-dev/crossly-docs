<!-- Synced from https://crossly.net/docs/ref-getworldvenuequote.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What a hall costs for those days (startsOn, endsOn), the full-refund date, and whether it is free.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldvenuequote](https://crossly.net/docs/ref-getworldvenuequote)**, the always-current version.

## What a hall costs for those days (startsOn, endsOn), the full-refund date, and whether it is free.

**`GET https://crossly.net/api/v1/world/venues/{id}/quote`** — What a hall costs for those days (startsOn, endsOn), the full-refund date, and whether it is free.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |
| `startsOn` | query | string | yes |  |
| `endsOn` | query | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `venueId` | string | yes |  |
| `startsOn` | string | yes |  |
| `endsOn` | string | yes |  |
| `days` | number | yes |  |
| `dayCents` | number | yes |  |
| `totalCents` | number | yes |  |
| `fullRefundUntil` | string | yes | The last day a cancellation gives the whole rent back (YYYY-MM-DD). |
| `available` | boolean | yes |  |
| `venue` | object | yes |  |
| `venue.id` | string | yes |  |
| `venue.slug` | string | yes |  |
| `venue.name` | string | yes |  |
| `venue.building` | string | yes |  |
| `venue.size` | string | yes | One of: `hall_s` \| `hall_m` \| `hall_l` \| `full_floor`. |
| `venue.widthM` | number | yes |  |
| `venue.depthM` | number | yes |  |
| `venue.maxBooths` | number | yes |  |
| `venue.dayCents` | number | yes |  |

```json
{
  "venueId": "string",
  "startsOn": "string",
  "endsOn": "string",
  "days": 0,
  "dayCents": 0,
  "totalCents": 0,
  "fullRefundUntil": "string",
  "available": true,
  "venue": {
    "id": "string",
    "slug": "string",
    "name": "string",
    "building": "string",
    "size": "hall_s",
    "widthM": 0,
    "depthM": 0,
    "maxBooths": 0,
    "dayCents": 0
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
curl -X GET "https://crossly.net/api/v1/world/venues/{id}/quote?startsOn=<startsOn>&endsOn=<endsOn>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/venues/{id}/quote?startsOn=<startsOn>&endsOn=<endsOn>', {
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
    "https://crossly.net/api/v1/world/venues/{id}/quote?startsOn=<startsOn>&endsOn=<endsOn>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/venues/{id}/quote?startsOn=<startsOn>&endsOn=<endsOn>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/venues/{id}/quote?startsOn=<startsOn>&endsOn=<endsOn>');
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

uri = URI('https://crossly.net/api/v1/world/venues/{id}/quote?startsOn=<startsOn>&endsOn=<endsOn>')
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
    .uri(URI.create("https://crossly.net/api/v1/world/venues/{id}/quote?startsOn=<startsOn>&endsOn=<endsOn>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldvenuequote](https://crossly.net/docs/ref-getworldvenuequote). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
