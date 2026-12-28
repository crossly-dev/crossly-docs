<!-- Synced from https://crossly.net/docs/ref-createmagicautorunswipe.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Record a seller swipe session (kept and rejected match keys) for a Magic List run.

> Read this page on crossly.net: **[crossly.net/docs/ref-createmagicautorunswipe](https://crossly.net/docs/ref-createmagicautorunswipe)**, the always-current version.

## Record a seller swipe session (kept and rejected match keys) for a Magic List run.

**`POST https://crossly.net/api/v1/magic/auto/runs/{runId}/swipes`** — Record a seller swipe session (kept and rejected match keys) for a Magic List run.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `runId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `acceptedKeys` | string[] | no |  |
| `rejectedKeys` | string[] | no |  |
| `itemRef` | string | no |  |

```json
{
  "acceptedKeys": [
    "string"
  ],
  "rejectedKeys": [
    "string"
  ],
  "itemRef": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `decision` | object | yes |  |
| `decision.id` | string | yes |  |
| `decision.runId` | string | yes |  |
| `decision.itemRef` | string | yes |  |
| `decision.version` | number | yes |  |
| `decision.actor` | string | yes | One of: `seller` \| `auto`. |
| `decision.mode` | string | no | One of: `off` \| `auto` \| `review_all`. |
| `decision.verdict` | string | no | One of: `accept` \| `none` \| `review`. |
| `decision.acceptedKeys` | string[] | yes |  |
| `decision.rejectedKeys` | string[] | yes |  |
| `decision.score` | number | no |  |
| `decision.thresholdVersion` | string | no |  |
| `decision.draftId` | string | no |  |
| `decision.listingId` | string | no |  |
| `decision.undoneAt` | string | no |  |
| `decision.createdAt` | string | yes |  |

```json
{
  "decision": {
    "id": "string",
    "runId": "string",
    "itemRef": "string",
    "version": 0,
    "actor": "seller",
    "mode": "off",
    "verdict": "accept",
    "acceptedKeys": [
      "string"
    ],
    "rejectedKeys": [
      "string"
    ],
    "score": 0,
    "thresholdVersion": "string",
    "draftId": "string",
    "listingId": "string",
    "undoneAt": "string",
    "createdAt": "string"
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
curl -X POST "https://crossly.net/api/v1/magic/auto/runs/{runId}/swipes" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"acceptedKeys":["string"],"rejectedKeys":["string"],"itemRef":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/magic/auto/runs/{runId}/swipes', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"acceptedKeys":["string"],"rejectedKeys":["string"],"itemRef":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/magic/auto/runs/{runId}/swipes",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"acceptedKeys": ["string"], "rejectedKeys": ["string"], "itemRef": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/magic/auto/runs/{runId}/swipes", strings.NewReader(`{"acceptedKeys":["string"],"rejectedKeys":["string"],"itemRef":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/magic/auto/runs/{runId}/swipes');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"acceptedKeys":["string"],"rejectedKeys":["string"],"itemRef":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/magic/auto/runs/{runId}/swipes')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"acceptedKeys":["string"],"rejectedKeys":["string"],"itemRef":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/magic/auto/runs/{runId}/swipes"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"acceptedKeys\":[\"string\"],\"rejectedKeys\":[\"string\"],\"itemRef\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createmagicautorunswipe](https://crossly.net/docs/ref-createmagicautorunswipe). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
