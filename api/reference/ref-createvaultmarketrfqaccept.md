<!-- Synced from https://crossly.net/docs/ref-createvaultmarketrfqaccept.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Take one answer: it fills as a block through the normal fill path (fees by role, self-trade prevention, halts, LULD).

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketrfqaccept](https://crossly.net/docs/ref-createvaultmarketrfqaccept)**, the always-current version.

## Take one answer: it fills as a block through the normal fill path (fees by role, self-trade prevention, halts, LULD).

**`POST https://crossly.net/api/v1/vault-markets/rfq/{id}/accept`** — Take one answer: it fills as a block through the normal fill path (fees by role, self-trade prevention, halts, LULD).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `rfq` | object | yes |  |
| `rfq.limitCents` | number | no |  |
| `rfq.funding` | string | no |  |
| `rfq.blockId` | string | no |  |
| `rfq.failReason` | string | no |  |
| `rfq.id` | string | yes |  |
| `rfq.bookKey` | string | yes |  |
| `rfq.key` | object | no |  |
| `rfq.key.variantId` | string | yes |  |
| `rfq.key.condition` | string | yes |  |
| `rfq.key.gradeKey` | string | no |  |
| `rfq.side` | string | yes | One of: `buy` \| `sell`. |
| `rfq.quantity` | number | yes |  |
| `rfq.status` | string | yes |  |
| `rfq.expiresAt` | string | yes |  |
| `rfq.createdAt` | string | yes |  |
| `rfq.closedAt` | string | no |  |
| `blockId` | string | no |  |
| `filled` | number | yes |  |
| `tradeIds` | string[] | yes |  |
| `reason` | string | no |  |

```json
{
  "rfq": {
    "limitCents": 0,
    "funding": "string",
    "blockId": "string",
    "failReason": "string",
    "id": "string",
    "bookKey": "string",
    "key": {
      "variantId": "string",
      "condition": "string",
      "gradeKey": "string"
    },
    "side": "buy",
    "quantity": 0,
    "status": "string",
    "expiresAt": "string",
    "createdAt": "string",
    "closedAt": "string"
  },
  "blockId": "string",
  "filled": 0,
  "tradeIds": [
    "string"
  ],
  "reason": "string"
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
curl -X POST "https://crossly.net/api/v1/vault-markets/rfq/{id}/accept" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/rfq/{id}/accept', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/vault-markets/rfq/{id}/accept",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/rfq/{id}/accept", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/rfq/{id}/accept');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/vault-markets/rfq/{id}/accept')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/rfq/{id}/accept"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketrfqaccept](https://crossly.net/docs/ref-createvaultmarketrfqaccept). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
