<!-- Synced from https://crossly.net/docs/ref-getintegrationnotion.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The store's Notion sync: workspace, parent page, the Crossly databases, last sync, rows per database, the last error.

> Read this page on crossly.net: **[crossly.net/docs/ref-getintegrationnotion](https://crossly.net/docs/ref-getintegrationnotion)**, the always-current version.

## The store's Notion sync: workspace, parent page, the Crossly databases, last sync, rows per database, the last error.

**`GET https://crossly.net/api/v1/integrations/notion`** — The store's Notion sync: workspace, parent page, the Crossly databases, last sync, rows per database, the last error.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.configured` | boolean | yes | False when this Crossly has no Notion OAuth connection configured: the page says so, Connect is off. |
| `data.status` | string | yes | One of: `active` \| `revoked` \| `not_connected` \| `choose_page`. |
| `data.storefrontId` | string | no | The store this connection syncs (null = the account's default store). |
| `data.workspace` | object | no |  |
| `data.workspace.id` | string | no |  |
| `data.workspace.name` | string | no |  |
| `data.workspace.icon` | string | no |  |
| `data.parentPage` | object | no |  |
| `data.parentPage.id` | string | yes |  |
| `data.parentPage.title` | string | no |  |
| `data.parentPage.url` | string | no |  |
| `data.databases` | IntegrationNotionResponseDataDatabases[] | yes |  |
| `data.databases.kind` | string | yes | One of: `sales` \| `listings` \| `inventory`. |
| `data.databases.title` | string | yes |  |
| `data.databases.databaseId` | string | yes |  |
| `data.databases.url` | string | yes |  |
| `data.listingsEnabled` | boolean | yes |  |
| `data.connectedAt` | string | no |  |
| `data.lastSyncAt` | string | no |  |
| `data.lastFullSyncAt` | string | no |  |
| `data.lastSyncMode` | string | no | One of: `full` \| `incremental`. |
| `data.counts` | object | no | Rows mirrored in each database after the last sync. |
| `data.counts.sales` | number | no |  |
| `data.counts.listings` | number | no |  |
| `data.counts.inventory` | number | no |  |
| `data.lastError` | string | no | One sanitized line, never upstream text. |
| `data.lastErrorAt` | string | no |  |

```json
{
  "data": {
    "configured": true,
    "status": "active",
    "storefrontId": "string",
    "workspace": {
      "id": "string",
      "name": "string",
      "icon": "string"
    },
    "parentPage": {
      "id": "string",
      "title": "string",
      "url": "string"
    },
    "databases": [
      {
        "kind": "sales",
        "title": "string",
        "databaseId": "string",
        "url": "string"
      }
    ],
    "listingsEnabled": true,
    "connectedAt": "string",
    "lastSyncAt": "string",
    "lastFullSyncAt": "string",
    "lastSyncMode": "full",
    "counts": {
      "sales": 0,
      "listings": 0,
      "inventory": 0
    },
    "lastError": "string",
    "lastErrorAt": "string"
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
curl -X GET "https://crossly.net/api/v1/integrations/notion" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/integrations/notion', {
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
    "https://crossly.net/api/v1/integrations/notion",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/integrations/notion", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/integrations/notion');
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

uri = URI('https://crossly.net/api/v1/integrations/notion')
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
    .uri(URI.create("https://crossly.net/api/v1/integrations/notion"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getintegrationnotion](https://crossly.net/docs/ref-getintegrationnotion). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
