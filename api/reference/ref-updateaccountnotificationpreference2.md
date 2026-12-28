<!-- Synced from https://crossly.net/docs/ref-updateaccountnotificationpreference2.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Set quiet hours and the daily or weekly digest, for you or for one store you work in.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateaccountnotificationpreference2](https://crossly.net/docs/ref-updateaccountnotificationpreference2)**, the always-current version.

## Set quiet hours and the daily or weekly digest, for you or for one store you work in.

**`PATCH https://crossly.net/api/v1/account/notification-preferences`** — Set quiet hours and the daily or weekly digest, for you or for one store you work in.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `storefrontId` | string | no | The store whose override this edits; absent / null = your own schedule. |
| `quietHours` | object | no | null = no quiet hours. |
| `quietHours.start` | string | yes | "HH:MM", 24-hour. |
| `quietHours.end` | string | yes | "HH:MM", 24-hour; before `start` = the quiet hours run past midnight. |
| `quietHours.tz` | string | yes | IANA time zone ("America/New_York"). |
| `quietHours.allowUrgent` | string[] | no | Groups that still reach you during quiet hours. |
| `digest` | object | no |  |
| `digest.mode` | string | yes | One of: `off` \| `daily` \| `weekly`. |
| `digest.hour` | number | yes | 0–23, the local hour it goes out. |
| `digest.tz` | string | yes |  |
| `digest.groups` | string[] | yes | The groups that wait for the digest. |
| `digest.weekday` | number | no | 0 = Sunday … 6 = Saturday: the day a weekly digest goes out. |
| `inherit` | UpdateAccountNotificationPreference2RequestInheritItem[] | no | A store only: these parts follow your own schedule again. |

```json
{
  "storefrontId": "string",
  "quietHours": {
    "start": "string",
    "end": "string",
    "tz": "string",
    "allowUrgent": [
      "string"
    ]
  },
  "digest": {
    "mode": "off",
    "hour": 0,
    "tz": "string",
    "groups": [
      "string"
    ],
    "weekday": 0
  },
  "inherit": [
    "quietHours"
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
curl -X PATCH "https://crossly.net/api/v1/account/notification-preferences" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"storefrontId":"string","quietHours":{"start":"string","end":"string","tz":"string","allowUrgent":["string"]},"digest":{"mode":"off","hour":0,"tz":"string","groups":["string"],"weekday":0},"inherit":["quietHours"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/account/notification-preferences', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"storefrontId":"string","quietHours":{"start":"string","end":"string","tz":"string","allowUrgent":["string"]},"digest":{"mode":"off","hour":0,"tz":"string","groups":["string"],"weekday":0},"inherit":["quietHours"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/account/notification-preferences",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"storefrontId": "string", "quietHours": {"start": "string", "end": "string", "tz": "string", "allowUrgent": ["string"]}, "digest": {"mode": "off", "hour": 0, "tz": "string", "groups": ["string"], "weekday": 0}, "inherit": ["quietHours"]},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/account/notification-preferences", strings.NewReader(`{"storefrontId":"string","quietHours":{"start":"string","end":"string","tz":"string","allowUrgent":["string"]},"digest":{"mode":"off","hour":0,"tz":"string","groups":["string"],"weekday":0},"inherit":["quietHours"]}`))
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
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"storefrontId":"string","quietHours":{"start":"string","end":"string","tz":"string","allowUrgent":["string"]},"digest":{"mode":"off","hour":0,"tz":"string","groups":["string"],"weekday":0},"inherit":["quietHours"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/account/notification-preferences')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"storefrontId":"string","quietHours":{"start":"string","end":"string","tz":"string","allowUrgent":["string"]},"digest":{"mode":"off","hour":0,"tz":"string","groups":["string"],"weekday":0},"inherit":["quietHours"]}'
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
    .method("PATCH", BodyPublishers.ofString("{\"storefrontId\":\"string\",\"quietHours\":{\"start\":\"string\",\"end\":\"string\",\"tz\":\"string\",\"allowUrgent\":[\"string\"]},\"digest\":{\"mode\":\"off\",\"hour\":0,\"tz\":\"string\",\"groups\":[\"string\"],\"weekday\":0},\"inherit\":[\"quietHours\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateaccountnotificationpreference2](https://crossly.net/docs/ref-updateaccountnotificationpreference2). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
