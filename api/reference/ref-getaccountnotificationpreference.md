<!-- Synced from https://crossly.net/docs/ref-getaccountnotificationpreference.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Which notifications reach you, per event and channel (email, push, in-app).

> Read this page on crossly.net: **[crossly.net/docs/ref-getaccountnotificationpreference](https://crossly.net/docs/ref-getaccountnotificationpreference)**, the always-current version.

## Which notifications reach you, per event and channel (email, push, in-app).

**`GET https://crossly.net/api/v1/account/notification-preferences`** — Which notifications reach you, per event and channel (email, push, in-app).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `channels` | GetAccountNotificationPreferenceResponseChannelsItem[] | yes |  |
| `groups` | GetAccountNotificationPreferenceResponseGroups[] | yes |  |
| `groups.events` | object[] | yes |  |
| `groups.id` | string | yes |  |
| `groups.label` | string | yes |  |
| `groups.description` | string | yes |  |
| `schedule` | object | no | When alerts reach you: quiet hours, the digest, per-store overrides (./notification-schedule.ts). |
| `schedule.stores` | object | yes | Per-store overrides, by storefront id. |
| `schedule.quietHours` | object | no |  |
| `schedule.quietHours.start` | string | yes | "HH:MM", 24-hour. |
| `schedule.quietHours.end` | string | yes | "HH:MM", 24-hour; before `start` = the quiet hours run past midnight. Never equal to `start`. |
| `schedule.quietHours.tz` | string | yes | IANA time zone the hours are in. |
| `schedule.quietHours.allowUrgent` | GetAccountNotificationPreferenceResponseScheduleQuietHoursAllowUrgentItem[] | yes | Groups that still reach you during quiet hours (a lost marketplace connection, say). |
| `schedule.digest` | object | yes |  |
| `schedule.digest.mode` | string | yes | One of: `off` \| `daily` \| `weekly`. |
| `schedule.digest.hour` | number | yes | 0–23, local hour in `tz` the digest goes out. |
| `schedule.digest.tz` | string | yes |  |
| `schedule.digest.groups` | GetAccountNotificationPreferenceResponseScheduleDigestGroupsItem[] | yes | The groups that wait for the digest instead of pinging one by one. |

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
curl -X GET "https://crossly.net/api/v1/account/notification-preferences" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/account/notification-preferences', {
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
    "https://crossly.net/api/v1/account/notification-preferences",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/account/notification-preferences", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/account/notification-preferences');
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

uri = URI('https://crossly.net/api/v1/account/notification-preferences')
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
    .uri(URI.create("https://crossly.net/api/v1/account/notification-preferences"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getaccountnotificationpreference](https://crossly.net/docs/ref-getaccountnotificationpreference). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
