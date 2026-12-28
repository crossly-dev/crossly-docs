<!-- Synced from https://crossly.net/docs/ref-getintegrationsupabase.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Supabase sync status: the project, the crossly schema version, last sync, row counts per table, the last error.

> Read this page on crossly.net: **[crossly.net/docs/ref-getintegrationsupabase](https://crossly.net/docs/ref-getintegrationsupabase)**, the always-current version.

## Supabase sync status: the project, the crossly schema version, last sync, row counts per table, the last error.

**`GET https://crossly.net/api/v1/integrations/supabase`** — Supabase sync status: the project, the crossly schema version, last sync, row counts per table, the last error.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.configured` | boolean | yes | False when this Crossly has no Supabase OAuth app configured: the page says so, Connect is off. |
| `data.status` | string | yes | One of: `active` \| `revoked` \| `not_connected` \| `choose_project`. |
| `data.project` | object | no |  |
| `data.project.ref` | string | yes |  |
| `data.project.name` | string | no |  |
| `data.project.region` | string | no |  |
| `data.schema` | string | yes |  |
| `data.schemaVersion` | number | no | The `crossly` schema version set up in the project (null before the first setup). |
| `data.connectedAt` | string | no |  |
| `data.lastSyncAt` | string | no |  |
| `data.lastFullSyncAt` | string | no |  |
| `data.lastSyncMode` | string | no | One of: `full` \| `incremental`. |
| `data.counts` | object | no | Rows in each table of the project after the last sync. |
| `data.counts.sales` | number | no |  |
| `data.counts.listings` | number | no |  |
| `data.counts.orders` | number | no |  |
| `data.counts.inventory_items` | number | no |  |
| `data.counts.platform_listings` | number | no |  |
| `data.lastError` | string | no | One sanitized line, never upstream text. |
| `data.lastErrorAt` | string | no |  |

```json
{
  "data": {
    "configured": true,
    "status": "active",
    "project": {
      "ref": "string",
      "name": "string",
      "region": "string"
    },
    "schema": "string",
    "schemaVersion": 0,
    "connectedAt": "string",
    "lastSyncAt": "string",
    "lastFullSyncAt": "string",
    "lastSyncMode": "full",
    "counts": {
      "sales": 0,
      "listings": 0,
      "orders": 0,
      "inventory_items": 0,
      "platform_listings": 0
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
curl -X GET "https://crossly.net/api/v1/integrations/supabase" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/integrations/supabase', {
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
    "https://crossly.net/api/v1/integrations/supabase",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/integrations/supabase", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/integrations/supabase');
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

uri = URI('https://crossly.net/api/v1/integrations/supabase')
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
    .uri(URI.create("https://crossly.net/api/v1/integrations/supabase"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getintegrationsupabase](https://crossly.net/docs/ref-getintegrationsupabase). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
