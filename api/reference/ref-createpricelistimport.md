<!-- Synced from https://crossly.net/docs/ref-createpricelistimport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Watch many items at once from pasted barcodes, product keys or store links (up to 100).

> Read this page on crossly.net: **[crossly.net/docs/ref-createpricelistimport](https://crossly.net/docs/ref-createpricelistimport)**, the always-current version.

## Watch many items at once from pasted barcodes, product keys or store links (up to 100).

**`POST https://crossly.net/api/v1/price-lists/import`** — Watch many items at once from pasted barcodes, product keys or store links (up to 100).

Pass `text` (entries separated by whitespace, commas or semicolons) or `lines`. Each entry is a barcode, a `gtin:` / `mpn:` key or an https store product link. The reply has one result per entry (`added`, `exists`, `not_found`, `invalid`, `limit`, `error`); one bad entry never fails the rest. A link or barcode Crossly has never seen is `not_found`. `listId` also puts the watches in one of your lists; `targetPriceCents` (integer cents) sets the alert price on every entry.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `text` | string | no |  |
| `lines` | string[] | no |  |
| `listId` | string | no |  |
| `targetPriceCents` | number | no |  |

```json
{
  "text": "string",
  "lines": [
    "string"
  ],
  "listId": "string",
  "targetPriceCents": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `results` | CreatePriceListImportResponseResults[] | yes |  |
| `results.index` | number | yes | 0-based position among the non-empty entries. |
| `results.line` | string | yes |  |
| `results.status` | string | yes | One of: `error` \| `limit` \| `not_found` \| `exists` \| `added` \| `invalid`. |
| `results.watchId` | string | no |  |
| `results.key` | string | no |  |
| `results.reason` | string | no | Present for `invalid`. One of: `not_https` \| `unsupported_link` \| `not_recognized` \| `bad_barcode` \| `duplicate`. |
| `summary` | object | yes |  |
| `summary.added` | number | yes |  |
| `summary.exists` | number | yes |  |
| `summary.failed` | number | yes |  |
| `listed` | number | yes | Watches put in the chosen list (0 without a list). |

```json
{
  "results": [
    {
      "index": 0,
      "line": "string",
      "status": "error",
      "watchId": "string",
      "key": "string",
      "reason": "not_https"
    }
  ],
  "summary": {
    "added": 0,
    "exists": 0,
    "failed": 0
  },
  "listed": 0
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
curl -X POST "https://crossly.net/api/v1/price-lists/import" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"text":"string","lines":["string"],"listId":"string","targetPriceCents":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/price-lists/import', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"text":"string","lines":["string"],"listId":"string","targetPriceCents":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/price-lists/import",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"text": "string", "lines": ["string"], "listId": "string", "targetPriceCents": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/price-lists/import", strings.NewReader(`{"text":"string","lines":["string"],"listId":"string","targetPriceCents":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/price-lists/import');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"text":"string","lines":["string"],"listId":"string","targetPriceCents":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/price-lists/import')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"text":"string","lines":["string"],"listId":"string","targetPriceCents":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/price-lists/import"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"text\":\"string\",\"lines\":[\"string\"],\"listId\":\"string\",\"targetPriceCents\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createpricelistimport](https://crossly.net/docs/ref-createpricelistimport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
