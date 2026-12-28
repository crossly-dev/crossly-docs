<!-- Synced from https://crossly.net/docs/ref-createpassportprint.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Print passport labels: sent to your printer agent (the Crossly desktop app includes one) when it is online and prints the template, else a signed PDF link with the reason. Templates: sticker-2in, sticker-1in, label-4x6, hang-tag, sheet-letter, sheet-a4, transfer-card.

> Read this page on crossly.net: **[crossly.net/docs/ref-createpassportprint](https://crossly.net/docs/ref-createpassportprint)**, the always-current version.

## Print passport labels: sent to your printer agent (the Crossly desktop app includes one) when it is online and prints the template, else a signed PDF link with the reason. Templates: sticker-2in, sticker-1in, label-4x6, hang-tag, sheet-letter, sheet-a4, transfer-card.

**`POST https://crossly.net/api/v1/passports/print`** — Print passport labels: sent to your printer agent (the Crossly desktop app includes one) when it is online and prints the template, else a signed PDF link with the reason. Templates: sticker-2in, sticker-1in, label-4x6, hang-tag, sheet-letter, sheet-a4, transfer-card.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `passportIds` | string[] | yes |  |
| `template` | string | yes |  |
| `agentId` | string | no |  |
| `printerName` | string | no |  |
| `copies` | number | no |  |
| `pdfOnly` | boolean | no |  |

```json
{
  "passportIds": [
    "string"
  ],
  "template": "string",
  "agentId": "string",
  "printerName": "string",
  "copies": 0,
  "pdfOnly": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.mode` | string | yes |  |
| `data.jobId` | string | no |  |
| `data.agentId` | string | no |  |
| `data.template` | string | yes | One of: `sticker-2in` \| `sticker-1in` \| `label-4x6` \| `hang-tag` \| `sheet-letter` \| `sheet-a4` \| `transfer-card`. |
| `data.delivered` | boolean | no |  |
| `data.pdfUrl` | string | no |  |
| `data.url` | string | no |  |
| `data.reason` | string | no | One of: `media` \| `no_agent` \| `offline` \| `not_capable` \| `pdf_requested`. |
| `data.message` | string | no |  |
| `data.installUrl` | string | no |  |

```json
{
  "data": {
    "mode": "string",
    "jobId": "string",
    "agentId": "string",
    "template": "sticker-2in",
    "delivered": true,
    "pdfUrl": "string",
    "url": "string",
    "reason": "media",
    "message": "string",
    "installUrl": "string"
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
curl -X POST "https://crossly.net/api/v1/passports/print" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"passportIds":["string"],"template":"string","agentId":"string","printerName":"string","copies":0,"pdfOnly":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/passports/print', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"passportIds":["string"],"template":"string","agentId":"string","printerName":"string","copies":0,"pdfOnly":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/passports/print",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"passportIds": ["string"], "template": "string", "agentId": "string", "printerName": "string", "copies": 0, "pdfOnly": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/passports/print", strings.NewReader(`{"passportIds":["string"],"template":"string","agentId":"string","printerName":"string","copies":0,"pdfOnly":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/passports/print');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"passportIds":["string"],"template":"string","agentId":"string","printerName":"string","copies":0,"pdfOnly":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/passports/print')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"passportIds":["string"],"template":"string","agentId":"string","printerName":"string","copies":0,"pdfOnly":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/passports/print"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"passportIds\":[\"string\"],\"template\":\"string\",\"agentId\":\"string\",\"printerName\":\"string\",\"copies\":0,\"pdfOnly\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createpassportprint](https://crossly.net/docs/ref-createpassportprint). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
