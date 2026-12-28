<!-- Synced from https://crossly.net/docs/ref-createlistingissueebayvariation.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Resolve an ebay_multi_variation issue: split into variations, or pick the one variation.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingissueebayvariation](https://crossly.net/docs/ref-createlistingissueebayvariation)**, the always-current version.

## Resolve an ebay_multi_variation issue: split into variations, or pick the one variation.

**`POST https://crossly.net/api/v1/listings/issues/{key}/ebay-variations`** — Resolve an ebay_multi_variation issue: split into variations, or pick the one variation.

`split`: the listing becomes a variation group with one option per eBay variation (the listing itself is the first option; prices and available quantities come from eBay), so each variation syncs on its own. `pick` with `sku`: the listing is that one eBay variation; its SKU is sent with every price/stock update. Returns { key, action, message, groupListingId?, sku? }. 409 when the issue has cleared or the listing is already split / picked; 400 when a split is refused (e.g. a variation without a SKU on eBay).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `key` | path | string | yes | The issue key (from GET /api/v1/listings/issues). |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `action` | string | yes | One of: `split` \| `pick`. |
| `sku` | string | no | pick: the eBay variation SKU (from GET .../ebay-variations). |

```json
{
  "action": "split",
  "sku": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.key` | string | yes |  |
| `data.action` | string | yes | One of: `split` \| `pick`. |
| `data.message` | string | yes |  |
| `data.groupListingId` | string | no | split: the new group listing (the listing the seller had is its first option). |
| `data.sku` | string | no | pick: the variation SKU now stored on the row. |

```json
{
  "data": {
    "key": "string",
    "action": "split",
    "message": "string",
    "groupListingId": "string",
    "sku": "string"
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
curl -X POST "https://crossly.net/api/v1/listings/issues/{key}/ebay-variations" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"action":"split","sku":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/issues/{key}/ebay-variations', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"action":"split","sku":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/issues/{key}/ebay-variations",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"action": "split", "sku": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/issues/{key}/ebay-variations", strings.NewReader(`{"action":"split","sku":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/issues/{key}/ebay-variations');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"action":"split","sku":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/issues/{key}/ebay-variations')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"action":"split","sku":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/issues/{key}/ebay-variations"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"action\":\"split\",\"sku\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingissueebayvariation](https://crossly.net/docs/ref-createlistingissueebayvariation). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
