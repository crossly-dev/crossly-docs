<!-- Synced from https://crossly.net/docs/ref-updateemailprovider.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit an email sender: label, from address, reply-to, default, settings. Blank secrets keep the stored ones.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateemailprovider](https://crossly.net/docs/ref-updateemailprovider)**, the always-current version.

## Edit an email sender: label, from address, reply-to, default, settings. Blank secrets keep the stored ones.

**`PATCH https://crossly.net/api/v1/email-providers/{id}`** — Edit an email sender: label, from address, reply-to, default, settings. Blank secrets keep the stored ones.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `provider` | string | no |  |
| `label` | string | no |  |
| `fromEmail` | string | no |  |
| `fromName` | string | no |  |
| `replyTo` | string | no |  |
| `config` | object | no |  |
| `makeDefault` | boolean | no |  |

```json
{
  "provider": "string",
  "label": "string",
  "fromEmail": "string",
  "fromName": "string",
  "replyTo": "string",
  "config": {},
  "makeDefault": true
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
| `data.label` | string | yes |  |
| `data.fromEmail` | string | yes |  |
| `data.fromName` | string | no |  |
| `data.replyTo` | string | no |  |
| `data.configPreview` | object | yes |  |
| `data.isDefault` | boolean | yes |  |
| `data.lastTestedAt` | string | no |  |
| `data.lastTestOk` | boolean | no |  |
| `data.lastTestError` | string | no | A sanitized line (spec SE4), never the provider's own text. |
| `data.storefrontId` | string | no |  |
| `data.lastUsedAt` | string | no |  |
| `data.uses` | string[] | yes | What it sends (migration 1483; store-send.ts EMAIL_SENDER_USES): lookbooks, and on request invoices, receipts. |
| `data.createdAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "provider": "string",
    "providerLabel": "string",
    "label": "string",
    "fromEmail": "string",
    "fromName": "string",
    "replyTo": "string",
    "configPreview": {},
    "isDefault": true,
    "lastTestedAt": "2024-01-01T00:00:00Z",
    "lastTestOk": true,
    "lastTestError": "string",
    "storefrontId": "string",
    "lastUsedAt": "2024-01-01T00:00:00Z",
    "uses": [
      "string"
    ],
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
curl -X PATCH "https://crossly.net/api/v1/email-providers/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"provider":"string","label":"string","fromEmail":"string","fromName":"string","replyTo":"string","config":{},"makeDefault":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/email-providers/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"provider":"string","label":"string","fromEmail":"string","fromName":"string","replyTo":"string","config":{},"makeDefault":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/email-providers/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"provider": "string", "label": "string", "fromEmail": "string", "fromName": "string", "replyTo": "string", "config": {}, "makeDefault": True},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/email-providers/{id}", strings.NewReader(`{"provider":"string","label":"string","fromEmail":"string","fromName":"string","replyTo":"string","config":{},"makeDefault":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/email-providers/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"provider":"string","label":"string","fromEmail":"string","fromName":"string","replyTo":"string","config":{},"makeDefault":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/email-providers/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"provider":"string","label":"string","fromEmail":"string","fromName":"string","replyTo":"string","config":{},"makeDefault":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/email-providers/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"provider\":\"string\",\"label\":\"string\",\"fromEmail\":\"string\",\"fromName\":\"string\",\"replyTo\":\"string\",\"config\":{},\"makeDefault\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateemailprovider](https://crossly.net/docs/ref-updateemailprovider). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
