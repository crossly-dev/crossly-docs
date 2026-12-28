<!-- Synced from https://crossly.net/docs/ref-getstallstreetaerial.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A street from above for booking: every spot with its owner, booth size, counter capacity and price, the street events, and who is booked on each date.

> Read this page on crossly.net: **[crossly.net/docs/ref-getstallstreetaerial](https://crossly.net/docs/ref-getstallstreetaerial)**, the always-current version.

## A street from above for booking: every spot with its owner, booth size, counter capacity and price, the street events, and who is booked on each date.

**`GET https://crossly.net/api/v1/stalls/streets/{slug}/aerial`** — A street from above for booking: every spot with its owner, booth size, counter capacity and price, the street events, and who is booked on each date.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |
| `from` | query | string | no |  |
| `days` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `street` | object | yes |  |
| `street.slug` | string | yes |  |
| `street.name` | string | yes |  |
| `street.platform` | boolean | yes |  |
| `street.span` | number | yes |  |
| `from` | string | yes |  |
| `days` | GetStallStreetAerialResponseDays[] | yes |  |
| `days.date` | string | yes |  |
| `days.key` | string | yes |  |
| `days.layout` | string | yes |  |
| `days.taken` | object[] | yes |  |
| `events` | GetStallStreetAerialResponseEvents[] | yes |  |
| `events.eventId` | string | yes |  |
| `events.kind` | string | yes | One of: `night_market` \| `swap_meet`. |
| `events.label` | string | yes |  |
| `events.title` | string | yes |  |
| `events.startsAt` | string | yes |  |
| `events.endsAt` | string | yes |  |
| `events.layout` | string | yes | One of: `night_market` \| `swap_meet`. |
| `events.taken` | object[] | yes |  |
| `layouts` | object | yes |  |
| `links` | object | yes | "Go to street": the Worlds app first, the web world as the fallback. |
| `links.app` | string | yes |  |
| `links.web` | string | yes |  |

```json
{
  "street": {
    "slug": "string",
    "name": "string",
    "platform": true,
    "span": 0
  },
  "from": "string",
  "days": [
    {
      "date": "string",
      "key": "string",
      "layout": "string",
      "taken": [
        {}
      ]
    }
  ],
  "events": [
    {
      "eventId": "string",
      "kind": "night_market",
      "label": "string",
      "title": "string",
      "startsAt": "string",
      "endsAt": "string",
      "layout": "night_market",
      "taken": [
        {}
      ]
    }
  ],
  "layouts": {},
  "links": {
    "app": "string",
    "web": "string"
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
curl -X GET "https://crossly.net/api/v1/stalls/streets/{slug}/aerial" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/stalls/streets/{slug}/aerial', {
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
    "https://crossly.net/api/v1/stalls/streets/{slug}/aerial",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/stalls/streets/{slug}/aerial", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/stalls/streets/{slug}/aerial');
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

uri = URI('https://crossly.net/api/v1/stalls/streets/{slug}/aerial')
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
    .uri(URI.create("https://crossly.net/api/v1/stalls/streets/{slug}/aerial"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getstallstreetaerial](https://crossly.net/docs/ref-getstallstreetaerial). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
