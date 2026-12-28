<!-- Synced from https://crossly.net/docs/ref-updateteammembergovernance.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Set or clear a teammate's access window (end date) and working hours.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateteammembergovernance](https://crossly.net/docs/ref-updateteammembergovernance)**, the always-current version.

## Set or clear a teammate's access window (end date) and working hours.

**`PATCH https://crossly.net/api/v1/team/members/{id}/governance`** — Set or clear a teammate's access window (end date) and working hours.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `accessExpiresAt` | string | no | When their access ends (ISO 8601, in the future); null = no end date. |
| `workingHours` | object | no | When they may work; null = any time. |
| `workingHours.tz` | string | yes | IANA time zone ("America/New_York"). |
| `workingHours.days` | number[] | yes | 0 = Sunday … 6 = Saturday: the days a window starts on. |
| `workingHours.start` | string | yes | "HH:MM", 24-hour. |
| `workingHours.end` | string | yes | "HH:MM", 24-hour; before `start` = an overnight window. |

```json
{
  "accessExpiresAt": "string",
  "workingHours": {
    "tz": "string",
    "days": [
      0
    ],
    "start": "string",
    "end": "string"
  }
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/team/members/{id}/governance`.

```json
{
  "data": {
    "accessExpiresAt": "string",
    "workingHours": {
      "tz": "string",
      "days": [
        {}
      ],
      "start": "string",
      "end": "string"
    },
    "accessSummary": "string",
    "hoursSummary": "string",
    "state": "active",
    "canManage": true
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
curl -X PATCH "https://crossly.net/api/v1/team/members/{id}/governance" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"accessExpiresAt":"string","workingHours":{"tz":"string","days":[0],"start":"string","end":"string"}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/team/members/{id}/governance', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"accessExpiresAt":"string","workingHours":{"tz":"string","days":[0],"start":"string","end":"string"}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/team/members/{id}/governance",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"accessExpiresAt": "string", "workingHours": {"tz": "string", "days": [0], "start": "string", "end": "string"}},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/team/members/{id}/governance", strings.NewReader(`{"accessExpiresAt":"string","workingHours":{"tz":"string","days":[0],"start":"string","end":"string"}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/team/members/{id}/governance');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"accessExpiresAt":"string","workingHours":{"tz":"string","days":[0],"start":"string","end":"string"}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/team/members/{id}/governance')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"accessExpiresAt":"string","workingHours":{"tz":"string","days":[0],"start":"string","end":"string"}}'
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
    .uri(URI.create("https://crossly.net/api/v1/team/members/{id}/governance"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"accessExpiresAt\":\"string\",\"workingHours\":{\"tz\":\"string\",\"days\":[0],\"start\":\"string\",\"end\":\"string\"}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateteammembergovernance](https://crossly.net/docs/ref-updateteammembergovernance). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
