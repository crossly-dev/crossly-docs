<!-- Synced from https://crossly.net/docs/ref-getintegrationslack.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The store's Slack workspaces: channel, event toggles and status (never a token). `configured` is false when this deployment has no Slack app.

> Read this page on crossly.net: **[crossly.net/docs/ref-getintegrationslack](https://crossly.net/docs/ref-getintegrationslack)**, the always-current version.

## The store's Slack workspaces: channel, event toggles and status (never a token). `configured` is false when this deployment has no Slack app.

**`GET https://crossly.net/api/v1/integrations/slack`** — The store's Slack workspaces: channel, event toggles and status (never a token). `configured` is false when this deployment has no Slack app.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `settingsUrl` | string | yes |  |
| `configured` | boolean | yes | False when the deployment has no Slack app credentials: the page shows "not configured". |
| `storefrontId` | string | no |  |
| `installations` | GetIntegrationSlackResponseInstallations[] | yes |  |
| `installations.id` | string | yes |  |
| `installations.teamId` | string | yes |  |
| `installations.teamName` | string | no |  |
| `installations.storefrontId` | string | yes |  |
| `installations.channelId` | string | no |  |
| `installations.channelName` | string | no |  |
| `installations.notify` | object | yes |  |
| `installations.notify.message` | boolean | yes |  |
| `installations.notify.sale` | boolean | yes |  |
| `installations.notify.offer` | boolean | yes |  |
| `installations.notify.disconnected` | boolean | yes |  |
| `installations.notify.publish_failed` | boolean | yes |  |
| `installations.notify.stock` | boolean | yes |  |
| `installations.notify.order_shipped` | boolean | yes |  |
| `installations.notify.listing_published` | boolean | yes |  |
| `installations.status` | string | yes | One of: `active` \| `revoked`. |
| `installations.installedAt` | string | yes |  |
| `installations.installedBy` | string | no |  |

```json
{
  "settingsUrl": "string",
  "configured": true,
  "storefrontId": "string",
  "installations": [
    {
      "id": "string",
      "teamId": "string",
      "teamName": "string",
      "storefrontId": "string",
      "channelId": "string",
      "channelName": "string",
      "notify": {
        "message": true,
        "sale": true,
        "offer": true,
        "disconnected": true,
        "publish_failed": true,
        "stock": true,
        "order_shipped": true,
        "listing_published": true
      },
      "status": "active",
      "installedAt": "string",
      "installedBy": "string"
    }
  ]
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
curl -X GET "https://crossly.net/api/v1/integrations/slack" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/integrations/slack', {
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
    "https://crossly.net/api/v1/integrations/slack",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/integrations/slack", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/integrations/slack');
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

uri = URI('https://crossly.net/api/v1/integrations/slack')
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
    .uri(URI.create("https://crossly.net/api/v1/integrations/slack"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getintegrationslack](https://crossly.net/docs/ref-getintegrationslack). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
