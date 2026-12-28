<!-- Synced from https://crossly.net/docs/ref-updateintegrationslack.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Set the channel Crossly posts to (`channelId`, null to stop) and which events it posts (`notify`).

> Read this page on crossly.net: **[crossly.net/docs/ref-updateintegrationslack](https://crossly.net/docs/ref-updateintegrationslack)**, the always-current version.

## Set the channel Crossly posts to (`channelId`, null to stop) and which events it posts (`notify`).

**`PATCH https://crossly.net/api/v1/integrations/slack/{id}`** — Set the channel Crossly posts to (`channelId`, null to stop) and which events it posts (`notify`).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `channelId` | string | no |  |
| `notify` | object | no |  |

```json
{
  "channelId": "string",
  "notify": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `installation` | object | yes |  |
| `installation.id` | string | yes |  |
| `installation.teamId` | string | yes |  |
| `installation.teamName` | string | no |  |
| `installation.storefrontId` | string | yes |  |
| `installation.channelId` | string | no |  |
| `installation.channelName` | string | no |  |
| `installation.notify` | object | yes |  |
| `installation.notify.message` | boolean | yes |  |
| `installation.notify.sale` | boolean | yes |  |
| `installation.notify.offer` | boolean | yes |  |
| `installation.notify.disconnected` | boolean | yes |  |
| `installation.notify.publish_failed` | boolean | yes |  |
| `installation.notify.stock` | boolean | yes |  |
| `installation.notify.order_shipped` | boolean | yes |  |
| `installation.notify.listing_published` | boolean | yes |  |
| `installation.status` | string | yes | One of: `active` \| `revoked`. |
| `installation.installedAt` | string | yes |  |
| `installation.installedBy` | string | no |  |

```json
{
  "installation": {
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
curl -X PATCH "https://crossly.net/api/v1/integrations/slack/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"channelId":"string","notify":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/integrations/slack/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"channelId":"string","notify":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/integrations/slack/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"channelId": "string", "notify": {}},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/integrations/slack/{id}", strings.NewReader(`{"channelId":"string","notify":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/integrations/slack/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"channelId":"string","notify":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/integrations/slack/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"channelId":"string","notify":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/integrations/slack/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"channelId\":\"string\",\"notify\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateintegrationslack](https://crossly.net/docs/ref-updateintegrationslack). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
