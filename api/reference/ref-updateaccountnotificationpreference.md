<!-- Synced from https://crossly.net/docs/ref-updateaccountnotificationpreference.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Turn notifications on or off per event and channel (email, push, in-app).

> Read this page on crossly.net: **[crossly.net/docs/ref-updateaccountnotificationpreference](https://crossly.net/docs/ref-updateaccountnotificationpreference)**, the always-current version.

## Turn notifications on or off per event and channel (email, push, in-app).

**`PUT https://crossly.net/api/v1/account/notification-preferences`** — Turn notifications on or off per event and channel (email, push, in-app).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `changes` | UpdateAccountNotificationPreferenceRequestChanges[] | yes |  |
| `changes.eventId` | string | yes |  |
| `changes.channel` | string | yes | One of: `email` \| `push` \| `inApp`. |
| `changes.on` | boolean | yes |  |

```json
{
  "changes": [
    {
      "eventId": "string",
      "channel": "email",
      "on": true
    }
  ]
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/account/notification-preferences`.

```json
{
  "channels": [
    "email"
  ],
  "groups": [
    {
      "events": [
        {}
      ],
      "id": "string",
      "label": "string",
      "description": "string"
    }
  ],
  "schedule": {
    "stores": {},
    "quietHours": {
      "start": "string",
      "end": "string",
      "tz": "string",
      "allowUrgent": [
        "sales"
      ]
    },
    "digest": {
      "mode": "off",
      "hour": 0,
      "tz": "string",
      "groups": [
        "sales"
      ]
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
curl -X PUT "https://crossly.net/api/v1/account/notification-preferences" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"changes":[{"eventId":"string","channel":"email","on":true}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/account/notification-preferences', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"changes":[{"eventId":"string","channel":"email","on":true}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/account/notification-preferences",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"changes": [{"eventId": "string", "channel": "email", "on": True}]},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/account/notification-preferences", strings.NewReader(`{"changes":[{"eventId":"string","channel":"email","on":true}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/account/notification-preferences');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"changes":[{"eventId":"string","channel":"email","on":true}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/account/notification-preferences')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"changes":[{"eventId":"string","channel":"email","on":true}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/account/notification-preferences"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"changes\":[{\"eventId\":\"string\",\"channel\":\"email\",\"on\":true}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateaccountnotificationpreference](https://crossly.net/docs/ref-updateaccountnotificationpreference). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
