<!-- Synced from https://crossly.net/docs/ref-createorderprintqueueprint.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Print the queue on your print agent: results per order (printed | already_printed | no_label | pull_failed | no_agent | failed, reason). Each parcel prints once; with no agent online it stops and queues nothing.

> Read this page on crossly.net: **[crossly.net/docs/ref-createorderprintqueueprint](https://crossly.net/docs/ref-createorderprintqueueprint)**, the always-current version.

## Print the queue on your print agent: results per order (printed | already_printed | no_label | pull_failed | no_agent | failed, reason). Each parcel prints once; with no agent online it stops and queues nothing.

**`POST https://crossly.net/api/v1/orders/print-queue/print`** — Print the queue on your print agent: results per order (printed | already_printed | no_label | pull_failed | no_agent | failed, reason). Each parcel prints once; with no agent online it stops and queues nothing.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `orderIds` | string[] | no |  |
| `reprint` | boolean | no |  |

```json
{
  "orderIds": [
    "string"
  ],
  "reprint": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.results` | CreateOrderPrintQueuePrintResponseDataResults[] | yes |  |
| `data.results.orderId` | string | yes |  |
| `data.results.status` | string | yes | One of: `failed` \| `printed` \| `no_label` \| `no_agent` \| `already_printed` \| `pull_failed`. |
| `data.results.reason` | string | no |  |
| `data.printed` | number | yes |  |
| `data.stopped` | string | no | Set when the run stopped early: no agent online (the rest were not printed and are not queued). One of: `no_agent`. |
| `data.agent` | object | no |  |
| `data.agent.online` | boolean | yes |  |
| `data.agent.agentId` | string | no |  |
| `data.agent.printerName` | string | no |  |
| `data.agent.media` | CreateOrderPrintQueuePrintResponseDataAgentMediaItem[] | no |  |

```json
{
  "data": {
    "results": [
      {
        "orderId": "string",
        "status": "failed",
        "reason": "string"
      }
    ],
    "printed": 0,
    "stopped": "no_agent",
    "agent": {
      "online": true,
      "agentId": "string",
      "printerName": "string",
      "media": [
        "4x6"
      ]
    }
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
curl -X POST "https://crossly.net/api/v1/orders/print-queue/print" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"orderIds":["string"],"reprint":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/orders/print-queue/print', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"orderIds":["string"],"reprint":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/orders/print-queue/print",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"orderIds": ["string"], "reprint": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/orders/print-queue/print", strings.NewReader(`{"orderIds":["string"],"reprint":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/orders/print-queue/print');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"orderIds":["string"],"reprint":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/orders/print-queue/print')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"orderIds":["string"],"reprint":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/orders/print-queue/print"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"orderIds\":[\"string\"],\"reprint\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createorderprintqueueprint](https://crossly.net/docs/ref-createorderprintqueueprint). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
