<!-- Synced from https://crossly.net/docs/ref-createemailprovider.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Connect an email sender (16 providers). The key is encrypted; the event webhook URL is returned once.

> Read this page on crossly.net: **[crossly.net/docs/ref-createemailprovider](https://crossly.net/docs/ref-createemailprovider)**, the always-current version.

## Connect an email sender (16 providers). The key is encrypted; the event webhook URL is returned once.

**`POST https://crossly.net/api/v1/email-providers`** — Connect an email sender (16 providers). The key is encrypted; the event webhook URL is returned once.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `provider` | string | yes |  |
| `fromEmail` | string | yes |  |
| `label` | string | no |  |
| `fromName` | string | no |  |
| `replyTo` | string | no |  |
| `config` | object | no |  |
| `makeDefault` | boolean | no |  |

```json
{
  "provider": "string",
  "fromEmail": "string",
  "label": "string",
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
| `data.credential` | object | yes |  |
| `data.credential.id` | string | yes |  |
| `data.credential.provider` | string | yes |  |
| `data.credential.providerLabel` | string | yes |  |
| `data.credential.label` | string | yes |  |
| `data.credential.fromEmail` | string | yes |  |
| `data.credential.fromName` | string | no |  |
| `data.credential.replyTo` | string | no |  |
| `data.credential.configPreview` | object | yes |  |
| `data.credential.isDefault` | boolean | yes |  |
| `data.credential.lastTestedAt` | string | no |  |
| `data.credential.lastTestOk` | boolean | no |  |
| `data.credential.lastTestError` | string | no | A sanitized line (spec SE4), never the provider's own text. |
| `data.credential.storefrontId` | string | no |  |
| `data.credential.lastUsedAt` | string | no |  |
| `data.credential.uses` | string[] | yes | What it sends (migration 1483; store-send.ts EMAIL_SENDER_USES): lookbooks, and on request invoices, receipts. |
| `data.credential.createdAt` | string | yes |  |
| `data.webhookUrl` | string | yes |  |

```json
{
  "data": {
    "credential": {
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
    },
    "webhookUrl": "string"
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
curl -X POST "https://crossly.net/api/v1/email-providers" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"provider":"string","fromEmail":"string","label":"string","fromName":"string","replyTo":"string","config":{},"makeDefault":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/email-providers', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"provider":"string","fromEmail":"string","label":"string","fromName":"string","replyTo":"string","config":{},"makeDefault":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/email-providers",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"provider": "string", "fromEmail": "string", "label": "string", "fromName": "string", "replyTo": "string", "config": {}, "makeDefault": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/email-providers", strings.NewReader(`{"provider":"string","fromEmail":"string","label":"string","fromName":"string","replyTo":"string","config":{},"makeDefault":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/email-providers');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"provider":"string","fromEmail":"string","label":"string","fromName":"string","replyTo":"string","config":{},"makeDefault":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/email-providers')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"provider":"string","fromEmail":"string","label":"string","fromName":"string","replyTo":"string","config":{},"makeDefault":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/email-providers"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"provider\":\"string\",\"fromEmail\":\"string\",\"label\":\"string\",\"fromName\":\"string\",\"replyTo\":\"string\",\"config\":{},\"makeDefault\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createemailprovider](https://crossly.net/docs/ref-createemailprovider). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
