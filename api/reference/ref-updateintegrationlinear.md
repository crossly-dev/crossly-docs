<!-- Synced from https://crossly.net/docs/ref-updateintegrationlinear.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Set the team issues are filed in (`teamId`, null stops automatic issues), the project and labels, and which store events file an issue (`events`).

> Read this page on crossly.net: **[crossly.net/docs/ref-updateintegrationlinear](https://crossly.net/docs/ref-updateintegrationlinear)**, the always-current version.

## Set the team issues are filed in (`teamId`, null stops automatic issues), the project and labels, and which store events file an issue (`events`).

**`PATCH https://crossly.net/api/v1/integrations/linear`** — Set the team issues are filed in (`teamId`, null stops automatic issues), the project and labels, and which store events file an issue (`events`).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `teamId` | string | no | The team issues are filed in (null stops automatic issues). |
| `projectId` | string | no |  |
| `labelIds` | string[] | no |  |
| `events` | object | no |  |
| `events.connection_lost` | boolean | no |  |
| `events.publish_failed` | boolean | no |  |
| `events.automation_failed` | boolean | no |  |
| `events.low_stock` | boolean | no |  |
| `events.return_requested` | boolean | no |  |

```json
{
  "teamId": "string",
  "projectId": "string",
  "labelIds": [
    "string"
  ],
  "events": {
    "connection_lost": true,
    "publish_failed": true,
    "automation_failed": true,
    "low_stock": true,
    "return_requested": true
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `connection` | object | yes |  |
| `connection.id` | string | yes |  |
| `connection.status` | string | yes |  |
| `connection.organizationName` | string | no |  |
| `connection.organizationUrlKey` | string | no |  |
| `connection.workspaceUrl` | string | no | linear.app/<urlKey>, or null when Linear gave no url key. |
| `connection.team` | object | no |  |
| `connection.team.id` | string | yes |  |
| `connection.team.name` | string | no |  |
| `connection.team.key` | string | no |  |
| `connection.project` | object | no |  |
| `connection.project.id` | string | yes |  |
| `connection.project.name` | string | no |  |
| `connection.labelIds` | string[] | yes |  |
| `connection.events` | object | yes |  |
| `connection.events.connection_lost` | boolean | yes |  |
| `connection.events.publish_failed` | boolean | yes |  |
| `connection.events.automation_failed` | boolean | yes |  |
| `connection.events.low_stock` | boolean | yes |  |
| `connection.events.return_requested` | boolean | yes |  |
| `connection.scopes` | string[] | yes |  |
| `connection.openIssues` | number | yes |  |
| `connection.lastIssueAt` | string | no |  |
| `connection.lastError` | string | no |  |
| `connection.connectedAt` | string | yes |  |
| `connection.updatedAt` | string | yes |  |

```json
{
  "connection": {
    "id": "string",
    "status": "string",
    "organizationName": "string",
    "organizationUrlKey": "string",
    "workspaceUrl": "string",
    "team": {
      "id": "string",
      "name": "string",
      "key": "string"
    },
    "project": {
      "id": "string",
      "name": "string"
    },
    "labelIds": [
      "string"
    ],
    "events": {
      "connection_lost": true,
      "publish_failed": true,
      "automation_failed": true,
      "low_stock": true,
      "return_requested": true
    },
    "scopes": [
      "string"
    ],
    "openIssues": 0,
    "lastIssueAt": "string",
    "lastError": "string",
    "connectedAt": "string",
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
curl -X PATCH "https://crossly.net/api/v1/integrations/linear" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"teamId":"string","projectId":"string","labelIds":["string"],"events":{"connection_lost":true,"publish_failed":true,"automation_failed":true,"low_stock":true,"return_requested":true}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/integrations/linear', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"teamId":"string","projectId":"string","labelIds":["string"],"events":{"connection_lost":true,"publish_failed":true,"automation_failed":true,"low_stock":true,"return_requested":true}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/integrations/linear",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"teamId": "string", "projectId": "string", "labelIds": ["string"], "events": {"connection_lost": True, "publish_failed": True, "automation_failed": True, "low_stock": True, "return_requested": True}},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/integrations/linear", strings.NewReader(`{"teamId":"string","projectId":"string","labelIds":["string"],"events":{"connection_lost":true,"publish_failed":true,"automation_failed":true,"low_stock":true,"return_requested":true}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/integrations/linear');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"teamId":"string","projectId":"string","labelIds":["string"],"events":{"connection_lost":true,"publish_failed":true,"automation_failed":true,"low_stock":true,"return_requested":true}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/integrations/linear')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"teamId":"string","projectId":"string","labelIds":["string"],"events":{"connection_lost":true,"publish_failed":true,"automation_failed":true,"low_stock":true,"return_requested":true}}'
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
    .uri(URI.create("https://crossly.net/api/v1/integrations/linear"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"teamId\":\"string\",\"projectId\":\"string\",\"labelIds\":[\"string\"],\"events\":{\"connection_lost\":true,\"publish_failed\":true,\"automation_failed\":true,\"low_stock\":true,\"return_requested\":true}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateintegrationlinear](https://crossly.net/docs/ref-updateintegrationlinear). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
