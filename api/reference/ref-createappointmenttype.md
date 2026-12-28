<!-- Synced from https://crossly.net/docs/ref-createappointmenttype.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create an appointment type buyers can book on your store page: title, purpose, durationMinutes, location and limits.

> Read this page on crossly.net: **[crossly.net/docs/ref-createappointmenttype](https://crossly.net/docs/ref-createappointmenttype)**, the always-current version.

## Create an appointment type buyers can book on your store page: title, purpose, durationMinutes, location and limits.

**`POST https://crossly.net/api/v1/appointments/types`** — Create an appointment type buyers can book on your store page: title, purpose, durationMinutes, location and limits.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | string | yes |  |
| `durationMinutes` | number | yes |  |
| `location` | object | yes |  |
| `location.kind` | string | yes | One of: `phone` \| `video` \| `in_person`. |
| `location.value` | string | no |  |
| `description` | string | no |  |
| `purpose` | string | no | One of: `other` \| `authentication` \| `viewing` \| `consignment_intake` \| `wholesale_call`. |
| `bufferBeforeMinutes` | number | no |  |
| `bufferAfterMinutes` | number | no |  |
| `minimumNoticeMinutes` | number | no | How far ahead a buyer must book. Calendoro's own default is 4 hours. |
| `maxHorizonDays` | number | no | How many days ahead it can be booked. |
| `active` | boolean | no | False = disabled: hidden from buyers, existing bookings stand. |

```json
{
  "title": "string",
  "durationMinutes": 0,
  "location": {
    "kind": "phone",
    "value": "string"
  },
  "description": "string",
  "purpose": "other",
  "bufferBeforeMinutes": 0,
  "bufferAfterMinutes": 0,
  "minimumNoticeMinutes": 0,
  "maxHorizonDays": 0,
  "active": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes | Calendoro's event type id (`evt_…`). |
| `data.slug` | string | yes |  |
| `data.title` | string | yes |  |
| `data.description` | string | yes |  |
| `data.purpose` | string | yes | One of: `other` \| `authentication` \| `viewing` \| `consignment_intake` \| `wholesale_call`. |
| `data.durationMinutes` | number | yes |  |
| `data.location` | object | no |  |
| `data.location.kind` | string | yes | One of: `phone` \| `video` \| `in_person`. |
| `data.location.value` | string | no | The address (in person) or the number to call (phone); null for video. |
| `data.bufferBeforeMinutes` | number | yes |  |
| `data.bufferAfterMinutes` | number | yes |  |
| `data.minimumNoticeMinutes` | number | yes |  |
| `data.maxHorizonDays` | number | yes |  |
| `data.active` | boolean | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "slug": "string",
    "title": "string",
    "description": "string",
    "purpose": "other",
    "durationMinutes": 0,
    "location": {
      "kind": "phone",
      "value": "string"
    },
    "bufferBeforeMinutes": 0,
    "bufferAfterMinutes": 0,
    "minimumNoticeMinutes": 0,
    "maxHorizonDays": 0,
    "active": true,
    "createdAt": "string",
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
curl -X POST "https://crossly.net/api/v1/appointments/types" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"title":"string","durationMinutes":0,"location":{"kind":"phone","value":"string"},"description":"string","purpose":"other","bufferBeforeMinutes":0,"bufferAfterMinutes":0,"minimumNoticeMinutes":0,"maxHorizonDays":0,"active":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/appointments/types', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"title":"string","durationMinutes":0,"location":{"kind":"phone","value":"string"},"description":"string","purpose":"other","bufferBeforeMinutes":0,"bufferAfterMinutes":0,"minimumNoticeMinutes":0,"maxHorizonDays":0,"active":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/appointments/types",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"title": "string", "durationMinutes": 0, "location": {"kind": "phone", "value": "string"}, "description": "string", "purpose": "other", "bufferBeforeMinutes": 0, "bufferAfterMinutes": 0, "minimumNoticeMinutes": 0, "maxHorizonDays": 0, "active": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/appointments/types", strings.NewReader(`{"title":"string","durationMinutes":0,"location":{"kind":"phone","value":"string"},"description":"string","purpose":"other","bufferBeforeMinutes":0,"bufferAfterMinutes":0,"minimumNoticeMinutes":0,"maxHorizonDays":0,"active":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/appointments/types');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"title":"string","durationMinutes":0,"location":{"kind":"phone","value":"string"},"description":"string","purpose":"other","bufferBeforeMinutes":0,"bufferAfterMinutes":0,"minimumNoticeMinutes":0,"maxHorizonDays":0,"active":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/appointments/types')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"title":"string","durationMinutes":0,"location":{"kind":"phone","value":"string"},"description":"string","purpose":"other","bufferBeforeMinutes":0,"bufferAfterMinutes":0,"minimumNoticeMinutes":0,"maxHorizonDays":0,"active":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/appointments/types"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"title\":\"string\",\"durationMinutes\":0,\"location\":{\"kind\":\"phone\",\"value\":\"string\"},\"description\":\"string\",\"purpose\":\"other\",\"bufferBeforeMinutes\":0,\"bufferAfterMinutes\":0,\"minimumNoticeMinutes\":0,\"maxHorizonDays\":0,\"active\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createappointmenttype](https://crossly.net/docs/ref-createappointmenttype). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
