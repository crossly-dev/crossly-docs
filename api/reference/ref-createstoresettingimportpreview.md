<!-- Synced from https://crossly.net/docs/ref-createstoresettingimportpreview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Preview importing a settings file into one of your stores: per group, rows to add, overwrite, skip and remove.

> Read this page on crossly.net: **[crossly.net/docs/ref-createstoresettingimportpreview](https://crossly.net/docs/ref-createstoresettingimportpreview)**, the always-current version.

## Preview importing a settings file into one of your stores: per group, rows to add, overwrite, skip and remove.

**`POST https://crossly.net/api/v1/store-settings/import/preview`** — Preview importing a settings file into one of your stores: per group, rows to add, overwrite, skip and remove.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `storefrontId` | string | yes | The store to import into. |
| `document` | object | yes | A file from GET /v1/store-settings/export: { format: "crossly.store-settings", version, families }. |
| `document.format` | string | yes | One of: `crossly.store-settings`. |
| `document.version` | integer | yes |  |
| `document.exportedAt` | string | no |  |
| `document.store` | object | no |  |
| `document.store.name` | string | no |  |
| `document.families` | object | yes |  |
| `families` |  | no | Groups to import (shared store-settings STORE_SETTING_FAMILIES), or 'all' = every group the file holds. Accepts "all", or an array of string. |
| `mode` | string | no | One of: `merge` \| `replace`. Default: `merge`. |

```json
{
  "storefrontId": "string",
  "document": {
    "format": "crossly.store-settings",
    "version": 0,
    "exportedAt": "string",
    "store": {
      "name": "string"
    },
    "families": {}
  },
  "families": {},
  "mode": "merge"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `mode` | string | yes | One of: `replace` \| `merge`. |
| `dryRun` | boolean | yes |  |
| `storefrontId` | string | yes |  |
| `storeName` | string | yes |  |
| `families` | CreateStoreSettingImportResponseFamilies[] | yes |  |
| `families.family` | string | yes | One of: `currency` \| `shipping` \| `automation` \| `restock` \| `vacation` \| `listing-defaults` \| `packing-slip` \| `shipping-protection` \| `channel-inventory` \| `price-rules` \| `field-rules` \| `policies` \| `detected-events` \| `ai-config` \| `product-feeds` \| `smart-actions` \| `external-sales` \| `inventory-labels`. |
| `families.shared` | boolean | yes | Kept once per account: every store already uses it, nothing to copy. |
| `families.add` | number | yes |  |
| `families.overwrite` | number | yes |  |
| `families.skip` | number | yes |  |
| `families.remove` | number | yes |  |

```json
{
  "mode": "replace",
  "dryRun": true,
  "storefrontId": "string",
  "storeName": "string",
  "families": [
    {
      "family": "currency",
      "shared": true,
      "add": 0,
      "overwrite": 0,
      "skip": 0,
      "remove": 0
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
curl -X POST "https://crossly.net/api/v1/store-settings/import/preview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"storefrontId":"string","document":{"format":"crossly.store-settings","version":0,"exportedAt":"string","store":{"name":"string"},"families":{}},"families":{},"mode":"merge"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/store-settings/import/preview', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"storefrontId":"string","document":{"format":"crossly.store-settings","version":0,"exportedAt":"string","store":{"name":"string"},"families":{}},"families":{},"mode":"merge"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/store-settings/import/preview",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"storefrontId": "string", "document": {"format": "crossly.store-settings", "version": 0, "exportedAt": "string", "store": {"name": "string"}, "families": {}}, "families": {}, "mode": "merge"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/store-settings/import/preview", strings.NewReader(`{"storefrontId":"string","document":{"format":"crossly.store-settings","version":0,"exportedAt":"string","store":{"name":"string"},"families":{}},"families":{},"mode":"merge"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/store-settings/import/preview');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"storefrontId":"string","document":{"format":"crossly.store-settings","version":0,"exportedAt":"string","store":{"name":"string"},"families":{}},"families":{},"mode":"merge"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/store-settings/import/preview')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"storefrontId":"string","document":{"format":"crossly.store-settings","version":0,"exportedAt":"string","store":{"name":"string"},"families":{}},"families":{},"mode":"merge"}'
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
    .uri(URI.create("https://crossly.net/api/v1/store-settings/import/preview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"storefrontId\":\"string\",\"document\":{\"format\":\"crossly.store-settings\",\"version\":0,\"exportedAt\":\"string\",\"store\":{\"name\":\"string\"},\"families\":{}},\"families\":{},\"mode\":\"merge\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createstoresettingimportpreview](https://crossly.net/docs/ref-createstoresettingimportpreview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
