<!-- Synced from https://crossly.net/docs/ref-updateappointmenttype.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change an appointment type; `active: false` disables it (booked appointments stand).

> Read this page on crossly.net: **[crossly.net/docs/ref-updateappointmenttype](https://crossly.net/docs/ref-updateappointmenttype)**, the always-current version.

## Change an appointment type; `active: false` disables it (booked appointments stand).

**`PATCH https://crossly.net/api/v1/appointments/types/{id}`** — Change an appointment type; `active: false` disables it (booked appointments stand).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | string | no |  |
| `description` | string | no |  |
| `purpose` | string | no | One of: `other` \| `authentication` \| `viewing` \| `consignment_intake` \| `wholesale_call`. |
| `durationMinutes` | number | no |  |
| `location` | object | no |  |
| `location.kind` | string | yes | One of: `phone` \| `video` \| `in_person`. |
| `location.value` | string | no |  |
| `bufferBeforeMinutes` | number | no |  |
| `bufferAfterMinutes` | number | no |  |
| `minimumNoticeMinutes` | number | no |  |
| `maxHorizonDays` | number | no |  |
| `active` | boolean | no |  |

```json
{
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
  "active": true
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/appointments/types`.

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
curl -X PATCH "https://crossly.net/api/v1/appointments/types/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"title":"string","description":"string","purpose":"other","durationMinutes":0,"location":{"kind":"phone","value":"string"},"bufferBeforeMinutes":0,"bufferAfterMinutes":0,"minimumNoticeMinutes":0,"maxHorizonDays":0,"active":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/appointments/types/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"title":"string","description":"string","purpose":"other","durationMinutes":0,"location":{"kind":"phone","value":"string"},"bufferBeforeMinutes":0,"bufferAfterMinutes":0,"minimumNoticeMinutes":0,"maxHorizonDays":0,"active":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/appointments/types/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"title": "string", "description": "string", "purpose": "other", "durationMinutes": 0, "location": {"kind": "phone", "value": "string"}, "bufferBeforeMinutes": 0, "bufferAfterMinutes": 0, "minimumNoticeMinutes": 0, "maxHorizonDays": 0, "active": True},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/appointments/types/{id}", strings.NewReader(`{"title":"string","description":"string","purpose":"other","durationMinutes":0,"location":{"kind":"phone","value":"string"},"bufferBeforeMinutes":0,"bufferAfterMinutes":0,"minimumNoticeMinutes":0,"maxHorizonDays":0,"active":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/appointments/types/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"title":"string","description":"string","purpose":"other","durationMinutes":0,"location":{"kind":"phone","value":"string"},"bufferBeforeMinutes":0,"bufferAfterMinutes":0,"minimumNoticeMinutes":0,"maxHorizonDays":0,"active":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/appointments/types/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"title":"string","description":"string","purpose":"other","durationMinutes":0,"location":{"kind":"phone","value":"string"},"bufferBeforeMinutes":0,"bufferAfterMinutes":0,"minimumNoticeMinutes":0,"maxHorizonDays":0,"active":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/appointments/types/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"title\":\"string\",\"description\":\"string\",\"purpose\":\"other\",\"durationMinutes\":0,\"location\":{\"kind\":\"phone\",\"value\":\"string\"},\"bufferBeforeMinutes\":0,\"bufferAfterMinutes\":0,\"minimumNoticeMinutes\":0,\"maxHorizonDays\":0,\"active\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateappointmenttype](https://crossly.net/docs/ref-updateappointmenttype). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
