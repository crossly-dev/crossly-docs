<!-- Synced from https://crossly.net/docs/ref-listworldexperiencemoderationreports.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Reports about your experience, newest first (cursor). Reporter identity, account ids and other players' words are removed.

> Read this page on crossly.net: **[crossly.net/docs/ref-listworldexperiencemoderationreports](https://crossly.net/docs/ref-listworldexperiencemoderationreports)**, the always-current version.

## Reports about your experience, newest first (cursor). Reporter identity, account ids and other players' words are removed.

**`GET https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation/reports`** — Reports about your experience, newest first (cursor). Reporter identity, account ids and other players' words are removed.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |
| `cursor` | query | string | no |  |
| `limit` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWorldExperienceModerationReportsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.experienceId` | string | yes |  |
| `data.experienceName` | string | no |  |
| `data.serverId` | string | no |  |
| `data.placeId` | string | no |  |
| `data.versionNumber` | number | no |  |
| `data.targetKind` | string | yes |  |
| `data.targetSub` | string | no |  |
| `data.targetInstanceId` | number | no |  |
| `data.chatLineId` | string | no |  |
| `data.reason` | string | yes |  |
| `data.detail` | string | yes |  |
| `data.source` | string | yes |  |
| `data.severe` | boolean | yes |  |
| `data.status` | string | yes |  |
| `data.context` | object | yes |  |
| `data.context.chat` | ListWorldExperienceModerationReportsItemContextChat[] | no | The server's chat lines in the 2 minutes before the report, from the api's own log. |
| `data.context.nearbyInstanceIds` | number[] | no |  |
| `data.context.clientTime` | number | no |  |
| `data.context.position` | number[] | no |  |
| `data.context.chatLineIds` | string[] | no | Chat line ids the reporter selected. |
| `data.context.occupants` | number | no | Players on the server when the report was made. |
| `data.context.serverStatus` | string | no |  |
| `data.context.line` | object | no | The reported chat line itself (chat_line reports). |
| `data.resolution` | object | no |  |
| `data.createdAt` | string | yes |  |
| `data.actionedAt` | string | no |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "id": "string",
      "experienceId": "string",
      "experienceName": "string",
      "serverId": "string",
      "placeId": "string",
      "versionNumber": 0,
      "targetKind": "string",
      "targetSub": "string",
      "targetInstanceId": 0,
      "chatLineId": "string",
      "reason": "string",
      "detail": "string",
      "source": "string",
      "severe": true,
      "status": "string",
      "context": {
        "chat": [
          {
            "id": "string",
            "sub": "string",
            "mine": true,
            "target": true,
            "raw": "string",
            "shown": "string",
            "at": "string"
          }
        ],
        "nearbyInstanceIds": [
          0
        ],
        "clientTime": 0,
        "position": [
          0
        ],
        "chatLineIds": [
          "string"
        ],
        "occupants": 0,
        "serverStatus": "string",
        "line": {
          "id": "string",
          "sub": "string",
          "mine": true,
          "target": true,
          "raw": "string",
          "shown": "string",
          "at": "string"
        }
      },
      "resolution": {},
      "createdAt": "string",
      "actionedAt": "string"
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation/reports" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation/reports', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation/reports",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation/reports", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation/reports');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation/reports')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation/reports"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listworldexperiencemoderationreports](https://crossly.net/docs/ref-listworldexperiencemoderationreports). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
