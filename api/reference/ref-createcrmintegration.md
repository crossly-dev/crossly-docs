<!-- Synced from https://crossly.net/docs/ref-createcrmintegration.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Connect a custom webhook CRM or Mailchimp. HubSpot, Salesforce, Pipedrive and Zoho connect by signing in from the dashboard.

> Read this page on crossly.net: **[crossly.net/docs/ref-createcrmintegration](https://crossly.net/docs/ref-createcrmintegration)**, the always-current version.

## Connect a custom webhook CRM or Mailchimp. HubSpot, Salesforce, Pipedrive and Zoho connect by signing in from the dashboard.

**`POST https://crossly.net/api/v1/crm/integrations`** — Connect a custom webhook CRM or Mailchimp. HubSpot, Salesforce, Pipedrive and Zoho connect by signing in from the dashboard.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `provider` | string | yes | One of: `custom` \| `hubspot` \| `salesforce` \| `pipedrive` \| `zoho` \| `mailchimp`. |
| `name` | string | yes |  |
| `enabled` | boolean | no |  |
| `config` | object | no |  |
| `sync` | object | no |  |
| `sync.sources` | CreateCrmIntegrationRequestSyncSourcesItem[] | no |  |
| `sync.marketingConsentOnly` | boolean | no |  |
| `sync.fieldMap` | object | no |  |

```json
{
  "provider": "custom",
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

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.provider` | string | yes |  |
| `data.providerLabel` | string | yes |  |
| `data.name` | string | yes |  |
| `data.enabled` | boolean | yes |  |
| `data.oauth` | boolean | yes | Connected through OAuth (reconnect, not re-key). |
| `data.config` | object | yes |  |
| `data.sync` | object | yes |  |
| `data.sync.sources` | ListCrmIntegrationsItemSyncSourcesItem[] | yes | Which buyers flow in automatically. Empty = only manual exports (today's behaviour, the migrated default). |
| `data.sync.marketingConsentOnly` | boolean | yes | Only buyers who agreed to marketing (always true for Mailchimp). |
| `data.sync.fieldMap` | object | yes | Crossly field → CRM field. Empty = the provider's default mapping. |
| `data.storefrontId` | string | no |  |
| `data.lastUsedAt` | string | no |  |
| `data.lastErrorAt` | string | no |  |
| `data.lastError` | string | no |  |
| `data.createdAt` | string | yes |  |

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
curl -X POST "https://crossly.net/api/v1/crm/integrations" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"provider":"custom","name":"string","enabled":true,"config":{},"sync":{"sources":["orders"],"marketingConsentOnly":true,"fieldMap":{}}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/crm/integrations', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"provider":"custom","name":"string","enabled":true,"config":{},"sync":{"sources":["orders"],"marketingConsentOnly":true,"fieldMap":{}}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/crm/integrations",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"provider": "custom", "name": "string", "enabled": True, "config": {}, "sync": {"sources": ["orders"], "marketingConsentOnly": True, "fieldMap": {}}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/crm/integrations", strings.NewReader(`{"provider":"custom","name":"string","enabled":true,"config":{},"sync":{"sources":["orders"],"marketingConsentOnly":true,"fieldMap":{}}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/crm/integrations');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"provider":"custom","name":"string","enabled":true,"config":{},"sync":{"sources":["orders"],"marketingConsentOnly":true,"fieldMap":{}}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/crm/integrations')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"provider":"custom","name":"string","enabled":true,"config":{},"sync":{"sources":["orders"],"marketingConsentOnly":true,"fieldMap":{}}}'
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
    .uri(URI.create("https://crossly.net/api/v1/crm/integrations"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"provider\":\"custom\",\"name\":\"string\",\"enabled\":true,\"config\":{},\"sync\":{\"sources\":[\"orders\"],\"marketingConsentOnly\":true,\"fieldMap\":{}}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createcrmintegration](https://crossly.net/docs/ref-createcrmintegration). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
