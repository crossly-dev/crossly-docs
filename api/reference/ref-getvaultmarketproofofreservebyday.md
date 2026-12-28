<!-- Synced from https://crossly.net/docs/ref-getvaultmarketproofofreservebyday.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One day's proof-of-reserves snapshot (root, counts, anchor).

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketproofofreservebyday](https://crossly.net/docs/ref-getvaultmarketproofofreservebyday)**, the always-current version.

## One day's proof-of-reserves snapshot (root, counts, anchor).

**`GET https://crossly.net/api/v1/vault-markets/proof-of-reserves/{day}`** — One day's proof-of-reserves snapshot (root, counts, anchor).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `day` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `day` | string | yes |  |
| `root` | string | yes |  |
| `leafCount` | number | yes |  |
| `methodVersion` | number | yes |  |
| `builtAt` | string | yes |  |
| `units` | object | yes |  |
| `units.stored` | number | yes |  |
| `units.listed` | number | yes |  |
| `units.grading` | number | yes |  |
| `units.withdrawing` | number | yes |  |
| `units.pledged` | number | yes |  |
| `units.onLoan` | number | yes |  |
| `units.withReceipt` | number | yes |  |
| `loansOpen` | number | yes |  |
| `totalInsuredCents` | number | yes |  |
| `memo` | string | yes |  |
| `anchor` | object | yes |  |
| `anchor.anchored` | boolean | yes |  |
| `anchor.signature` | string | no |  |
| `anchor.signer` | string | no |  |
| `anchor.cluster` | string | no |  |
| `anchor.at` | string | no |  |
| `anchor.explorerUrl` | string | no |  |
| `anchor.reason` | string | no | One of: `off` \| `pending` \| `retrying`. |

```json
{
  "day": "string",
  "root": "string",
  "leafCount": 0,
  "methodVersion": 0,
  "builtAt": "string",
  "units": {
    "stored": 0,
    "listed": 0,
    "grading": 0,
    "withdrawing": 0,
    "pledged": 0,
    "onLoan": 0,
    "withReceipt": 0
  },
  "loansOpen": 0,
  "totalInsuredCents": 0,
  "memo": "string",
  "anchor": {
    "anchored": true,
    "signature": "string",
    "signer": "string",
    "cluster": "string",
    "at": "string",
    "explorerUrl": "string",
    "reason": "off"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/proof-of-reserves/{day}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/proof-of-reserves/{day}', {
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
    "https://crossly.net/api/v1/vault-markets/proof-of-reserves/{day}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/proof-of-reserves/{day}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/proof-of-reserves/{day}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/proof-of-reserves/{day}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/proof-of-reserves/{day}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketproofofreservebyday](https://crossly.net/docs/ref-getvaultmarketproofofreservebyday). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
