<!-- Synced from https://crossly.net/docs/ref-updatesourcesync.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Update a store's source-sync settings: on/off, source-owned fields, deletion handling, auto-export channels.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatesourcesync](https://crossly.net/docs/ref-updatesourcesync)**, the always-current version.

## Update a store's source-sync settings: on/off, source-owned fields, deletion handling, auto-export channels.

**`PATCH https://crossly.net/api/v1/source-sync/{platform}`** — Update a store's source-sync settings: on/off, source-owned fields, deletion handling, auto-export channels.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `platform` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `enabled` | boolean | no |  |
| `sourceOwnedFields` | UpdateSourceSyncRequestSourceOwnedFieldsItem[] | no |  |
| `importNewProducts` | boolean | no |  |
| `onSourceDelete` | string | no | One of: `delist_everywhere` \| `source_only`. |
| `autoExportEnabled` | boolean | no |  |
| `autoExportPlatforms` | string[] | no |  |

```json
{
  "enabled": true,
  "sourceOwnedFields": [
    "tags"
  ],
  "importNewProducts": true,
  "onSourceDelete": "delist_everywhere",
  "autoExportEnabled": true,
  "autoExportPlatforms": [
    "string"
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `platform` | string | yes |  |
| `connected` | boolean | yes |  |
| `webhooks` | boolean | yes |  |
| `settings` | object | yes |  |
| `settings.enabled` | boolean | yes |  |
| `settings.sourceOwnedFields` | string[] | yes |  |
| `settings.importNewProducts` | boolean | yes |  |
| `settings.onSourceDelete` | string | yes |  |
| `settings.autoExportEnabled` | boolean | yes |  |
| `settings.autoExportPlatforms` | string[] | yes |  |
| `webhooksRegisteredAt` | string | no |  |
| `webhookError` | string | no |  |
| `lastEventAt` | string | no |  |
| `lastReconciledAt` | string | no |  |
| `lastError` | string | no |  |
| `linkedProducts` | number | yes |  |

```json
{
  "platform": "string",
  "connected": true,
  "webhooks": true,
  "settings": {
    "enabled": true,
    "sourceOwnedFields": [
      "string"
    ],
    "importNewProducts": true,
    "onSourceDelete": "string",
    "autoExportEnabled": true,
    "autoExportPlatforms": [
      "string"
    ]
  },
  "webhooksRegisteredAt": "2024-01-01T00:00:00Z",
  "webhookError": "string",
  "lastEventAt": "2024-01-01T00:00:00Z",
  "lastReconciledAt": "2024-01-01T00:00:00Z",
  "lastError": "string",
  "linkedProducts": 0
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
curl -X PATCH "https://crossly.net/api/v1/source-sync/{platform}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"enabled":true,"sourceOwnedFields":["tags"],"importNewProducts":true,"onSourceDelete":"delist_everywhere","autoExportEnabled":true,"autoExportPlatforms":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/source-sync/{platform}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"enabled":true,"sourceOwnedFields":["tags"],"importNewProducts":true,"onSourceDelete":"delist_everywhere","autoExportEnabled":true,"autoExportPlatforms":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/source-sync/{platform}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"enabled": True, "sourceOwnedFields": ["tags"], "importNewProducts": True, "onSourceDelete": "delist_everywhere", "autoExportEnabled": True, "autoExportPlatforms": ["string"]},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/source-sync/{platform}", strings.NewReader(`{"enabled":true,"sourceOwnedFields":["tags"],"importNewProducts":true,"onSourceDelete":"delist_everywhere","autoExportEnabled":true,"autoExportPlatforms":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/source-sync/{platform}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"enabled":true,"sourceOwnedFields":["tags"],"importNewProducts":true,"onSourceDelete":"delist_everywhere","autoExportEnabled":true,"autoExportPlatforms":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/source-sync/{platform}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"enabled":true,"sourceOwnedFields":["tags"],"importNewProducts":true,"onSourceDelete":"delist_everywhere","autoExportEnabled":true,"autoExportPlatforms":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/source-sync/{platform}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"enabled\":true,\"sourceOwnedFields\":[\"tags\"],\"importNewProducts\":true,\"onSourceDelete\":\"delist_everywhere\",\"autoExportEnabled\":true,\"autoExportPlatforms\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatesourcesync](https://crossly.net/docs/ref-updatesourcesync). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
