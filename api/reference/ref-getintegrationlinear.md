<!-- Synced from https://crossly.net/docs/ref-getintegrationlinear.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The store's Linear connection: workspace, team, project, labels, event toggles and status (never a token). `configured` is false when this deployment has no Linear app.

> Read this page on crossly.net: **[crossly.net/docs/ref-getintegrationlinear](https://crossly.net/docs/ref-getintegrationlinear)**, the always-current version.

## The store's Linear connection: workspace, team, project, labels, event toggles and status (never a token). `configured` is false when this deployment has no Linear app.

**`GET https://crossly.net/api/v1/integrations/linear`** — The store's Linear connection: workspace, team, project, labels, event toggles and status (never a token). `configured` is false when this deployment has no Linear app.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `settingsUrl` | string | yes |  |
| `configured` | boolean | yes |  |
| `storefrontId` | string | yes |  |
| `connection` | object | no |  |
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
| `eventRules` | GetIntegrationLinearResponseEventRules[] | yes | The event families Crossly can file, for the toggles. |
| `eventRules.key` | string | yes | One of: `connection_lost` \| `publish_failed` \| `automation_failed` \| `low_stock` \| `return_requested`. |
| `eventRules.label` | string | yes |  |
| `eventRules.description` | string | yes |  |
| `eventRules.events` | string[] | yes | The Crossly events (shared/events/catalog.ts keys) that file it. |
| `eventRules.defaultOn` | boolean | yes |  |
| `callbackUrl` | string | yes | The URLs registered on the Linear OAuth app (shown to operators; not secret). |
| `webhookUrl` | string | yes |  |

```json
{
  "settingsUrl": "string",
  "configured": true,
  "storefrontId": "string",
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
  },
  "eventRules": [
    {
      "key": "connection_lost",
      "label": "string",
      "description": "string",
      "events": [
        "string"
      ],
      "defaultOn": true
    }
  ],
  "callbackUrl": "string",
  "webhookUrl": "string"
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
curl -X GET "https://crossly.net/api/v1/integrations/linear" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/integrations/linear', {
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
    "https://crossly.net/api/v1/integrations/linear",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/integrations/linear", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/integrations/linear');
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

uri = URI('https://crossly.net/api/v1/integrations/linear')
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
    .uri(URI.create("https://crossly.net/api/v1/integrations/linear"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getintegrationlinear](https://crossly.net/docs/ref-getintegrationlinear). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
