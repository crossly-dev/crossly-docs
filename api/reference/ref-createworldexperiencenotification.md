<!-- Synced from https://crossly.net/docs/ref-createworldexperiencenotification.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Send an approved template to one player (sub) or up to 100 (subs). Only players who turned notifications on, 13+, not banned, at most 2 a day per player and outside their quiet hours receive it; every other send is logged as suppressed with its reason.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldexperiencenotification](https://crossly.net/docs/ref-createworldexperiencenotification)**, the always-current version.

## Send an approved template to one player (sub) or up to 100 (subs). Only players who turned notifications on, 13+, not banned, at most 2 a day per player and outside their quiet hours receive it; every other send is logged as suppressed with its reason.

**`POST https://crossly.net/api/v1/worlds/experiences/{experienceId}/notifications`** — Send an approved template to one player (sub) or up to 100 (subs). Only players who turned notifications on, 13+, not banned, at most 2 a day per player and outside their quiet hours receive it; every other send is logged as suppressed with its reason.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `templateKey` | string | yes |  |
| `sub` | string | no |  |
| `subs` | string[] | no |  |
| `vars` | object | no |  |

```json
{
  "templateKey": "string",
  "sub": "string",
  "subs": [
    "string"
  ],
  "vars": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.results` | CreateWorldExperienceNotificationResponseDataResults[] | yes |  |
| `data.results.sub` | string | no |  |
| `data.results.status` | string | yes | One of: `sent` \| `suppressed`. |
| `data.results.reason` | string | no | One of: `quiet_hours` \| `rating` \| `age_unknown` \| `template_not_approved` \| `not_opted_in` \| `under_13` \| `experience_ban` \| `platform_ban` \| `blocked_creator` \| `player_daily_limit` \| `same_template_recently` \| `experience_hourly_limit` \| `unknown_player` \| `filtered`. |
| `data.sent` | number | yes |  |
| `data.suppressed` | number | yes |  |

```json
{
  "data": {
    "results": [
      {
        "sub": "string",
        "status": "sent",
        "reason": "quiet_hours"
      }
    ],
    "sent": 0,
    "suppressed": 0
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
curl -X POST "https://crossly.net/api/v1/worlds/experiences/{experienceId}/notifications" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"templateKey":"string","sub":"string","subs":["string"],"vars":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/notifications', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"templateKey":"string","sub":"string","subs":["string"],"vars":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/notifications",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"templateKey": "string", "sub": "string", "subs": ["string"], "vars": {}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/notifications", strings.NewReader(`{"templateKey":"string","sub":"string","subs":["string"],"vars":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/notifications');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"templateKey":"string","sub":"string","subs":["string"],"vars":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/notifications')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"templateKey":"string","sub":"string","subs":["string"],"vars":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/notifications"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"templateKey\":\"string\",\"sub\":\"string\",\"subs\":[\"string\"],\"vars\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldexperiencenotification](https://crossly.net/docs/ref-createworldexperiencenotification). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
