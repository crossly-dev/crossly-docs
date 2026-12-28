<!-- Synced from https://crossly.net/docs/ref-getlivestreampromote.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A show’s promo state: its own toggles (overrides), the store defaults, the effective toggles, when the 15-minute reminder is due and what was already sent (stories, pushes, email).

> Read this page on crossly.net: **[crossly.net/docs/ref-getlivestreampromote](https://crossly.net/docs/ref-getlivestreampromote)**, the always-current version.

## A show’s promo state: its own toggles (overrides), the store defaults, the effective toggles, when the 15-minute reminder is due and what was already sent (stories, pushes, email).

**`GET https://crossly.net/api/v1/live-streams/{id}/promote`** — A show’s promo state: its own toggles (overrides), the store defaults, the effective toggles, when the 15-minute reminder is due and what was already sent (stories, pushes, email).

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
| `data` | object | yes |  |
| `data.showId` | string | yes |  |
| `data.status` | string | yes |  |
| `data.overrides` | object | yes | The show's own promo toggles over the store's defaults (live-promote.ts). |
| `data.overrides.story` | boolean | no |  |
| `data.overrides.push` | boolean | no |  |
| `data.overrides.email` | boolean | no |  |
| `data.overrides.shareCard` | boolean | no |  |
| `data.defaults` | object | yes | The store's defaults the show falls back to. |
| `data.defaults.story` | boolean | yes |  |
| `data.defaults.push` | boolean | yes |  |
| `data.defaults.email` | boolean | yes |  |
| `data.defaults.shareCard` | boolean | yes |  |
| `data.effective` | object | yes | The store's defaults the show falls back to. |
| `data.effective.story` | boolean | yes |  |
| `data.effective.push` | boolean | yes |  |
| `data.effective.email` | boolean | yes |  |
| `data.effective.shareCard` | boolean | yes |  |
| `data.emailReady` | boolean | yes |  |
| `data.autopilot` | object | no | The seller's "Promote my live show" workflow; null = nothing is sent automatically yet. |
| `data.autopilot.workflowId` | string | yes |  |
| `data.autopilot.active` | boolean | yes |  |
| `data.reminderAt` | string | no | When the 15-minute reminder push is due; null once that has passed. |
| `data.sent` | GetLiveStreamPromoteResponseDataSent[] | yes |  |
| `data.sent.kind` | string | yes | One of: `email` \| `story_countdown` \| `story_live` \| `push_reminder` \| `push_live`. |
| `data.sent.sentAt` | string | yes |  |
| `data.sent.ref` | object | no |  |

```json
{
  "data": {
    "showId": "string",
    "status": "string",
    "overrides": {
      "story": true,
      "push": true,
      "email": true,
      "shareCard": true
    },
    "defaults": {
      "story": true,
      "push": true,
      "email": true,
      "shareCard": true
    },
    "effective": {
      "story": true,
      "push": true,
      "email": true,
      "shareCard": true
    },
    "emailReady": true,
    "autopilot": {
      "workflowId": "string",
      "active": true
    },
    "reminderAt": "string",
    "sent": [
      {
        "kind": "email",
        "sentAt": "string",
        "ref": {}
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/live-streams/{id}/promote" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/live-streams/{id}/promote', {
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
    "https://crossly.net/api/v1/live-streams/{id}/promote",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/live-streams/{id}/promote", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/live-streams/{id}/promote');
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

uri = URI('https://crossly.net/api/v1/live-streams/{id}/promote')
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
    .uri(URI.create("https://crossly.net/api/v1/live-streams/{id}/promote"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getlivestreampromote](https://crossly.net/docs/ref-getlivestreampromote). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
