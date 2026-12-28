<!-- Synced from https://crossly.net/docs/ref-updatecrmintegration.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Rename, pause, re-key or change what a CRM receives (sources, opted-in only, field mapping). Blank secrets keep the stored ones.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatecrmintegration](https://crossly.net/docs/ref-updatecrmintegration)**, the always-current version.

## Rename, pause, re-key or change what a CRM receives (sources, opted-in only, field mapping). Blank secrets keep the stored ones.

**`PATCH https://crossly.net/api/v1/crm/integrations/{id}`** — Rename, pause, re-key or change what a CRM receives (sources, opted-in only, field mapping). Blank secrets keep the stored ones.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | no |  |
| `enabled` | boolean | no |  |
| `config` | object | no |  |
| `sync` | object | no |  |
| `sync.sources` | CreateCrmIntegrationRequestSyncSourcesItem[] | no |  |
| `sync.marketingConsentOnly` | boolean | no |  |
| `sync.fieldMap` | object | no |  |

```json
{
  "name": "string",
  "enabled": true,
  "config": {},
  "sync": {
    "sources": [
      "orders"
    ],
    "marketingConsentOnly": true,
    "fieldMap": {}
  }
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/crm/integrations`.

```json
{
  "data": {
    "id": "string",
    "provider": "string",
    "providerLabel": "string",
    "name": "string",
    "enabled": true,
    "oauth": true,
    "config": {},
    "sync": {
      "sources": [
        "orders"
      ],
      "marketingConsentOnly": true,
      "fieldMap": {}
    },
    "storefrontId": "string",
    "lastUsedAt": "2024-01-01T00:00:00Z",
    "lastErrorAt": "2024-01-01T00:00:00Z",
    "lastError": "string",
    "createdAt": "2024-01-01T00:00:00Z"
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
curl -X PATCH "https://crossly.net/api/v1/crm/integrations/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","enabled":true,"config":{},"sync":{"sources":["orders"],"marketingConsentOnly":true,"fieldMap":{}}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/crm/integrations/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","enabled":true,"config":{},"sync":{"sources":["orders"],"marketingConsentOnly":true,"fieldMap":{}}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/crm/integrations/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "enabled": True, "config": {}, "sync": {"sources": ["orders"], "marketingConsentOnly": True, "fieldMap": {}}},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/crm/integrations/{id}", strings.NewReader(`{"name":"string","enabled":true,"config":{},"sync":{"sources":["orders"],"marketingConsentOnly":true,"fieldMap":{}}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/crm/integrations/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","enabled":true,"config":{},"sync":{"sources":["orders"],"marketingConsentOnly":true,"fieldMap":{}}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/crm/integrations/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","enabled":true,"config":{},"sync":{"sources":["orders"],"marketingConsentOnly":true,"fieldMap":{}}}'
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
    .uri(URI.create("https://crossly.net/api/v1/crm/integrations/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"name\":\"string\",\"enabled\":true,\"config\":{},\"sync\":{\"sources\":[\"orders\"],\"marketingConsentOnly\":true,\"fieldMap\":{}}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatecrmintegration](https://crossly.net/docs/ref-updatecrmintegration). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
