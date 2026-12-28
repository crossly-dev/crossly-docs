<!-- Synced from https://crossly.net/docs/ref-getvaultmarkethealthwhatif.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What if one held item moved by moveBps (-10000 to 10000 basis points of its mark): the item, your vault total, the item and its category share of the vault, and the single-item HHI, before and after. A scenario on the mark, not a price you could sell at.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarkethealthwhatif](https://crossly.net/docs/ref-getvaultmarkethealthwhatif)**, the always-current version.

## What if one held item moved by moveBps (-10000 to 10000 basis points of its mark): the item, your vault total, the item and its category share of the vault, and the single-item HHI, before and after. A scenario on the mark, not a price you could sell at.

**`GET https://crossly.net/api/v1/vault-markets/health/what-if`** — What if one held item moved by moveBps (-10000 to 10000 basis points of its mark): the item, your vault total, the item and its category share of the vault, and the single-item HHI, before and after. A scenario on the mark, not a price you could sell at.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `bookKey` | query | string | yes |  |
| `moveBps` | query | integer | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bookKey` | string | yes |  |
| `title` | string | yes |  |
| `category` | string | yes |  |
| `units` | number | yes |  |
| `markCents` | number | no |  |
| `quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `moveBps` | number | yes |  |
| `priced` | boolean | yes |  |
| `itemBeforeCents` | number | yes |  |
| `itemAfterCents` | number | yes |  |
| `changeCents` | number | yes |  |
| `vaultBeforeCents` | number | yes |  |
| `vaultAfterCents` | number | yes |  |
| `vaultChangeBps` | number | yes |  |
| `shareBeforeBps` | number | yes |  |
| `shareAfterBps` | number | yes |  |
| `categoryShareBeforeBps` | number | yes |  |
| `categoryShareAfterBps` | number | yes |  |
| `hhiBefore` | number | yes |  |
| `hhiAfter` | number | yes |  |
| `note` | string | yes |  |

```json
{
  "bookKey": "string",
  "title": "string",
  "category": "string",
  "units": 0,
  "markCents": 0,
  "quality": "none",
  "moveBps": 0,
  "priced": true,
  "itemBeforeCents": 0,
  "itemAfterCents": 0,
  "changeCents": 0,
  "vaultBeforeCents": 0,
  "vaultAfterCents": 0,
  "vaultChangeBps": 0,
  "shareBeforeBps": 0,
  "shareAfterBps": 0,
  "categoryShareBeforeBps": 0,
  "categoryShareAfterBps": 0,
  "hhiBefore": 0,
  "hhiAfter": 0,
  "note": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/health/what-if?bookKey=<bookKey>&moveBps=<moveBps>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/health/what-if?bookKey=<bookKey>&moveBps=<moveBps>', {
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
    "https://crossly.net/api/v1/vault-markets/health/what-if?bookKey=<bookKey>&moveBps=<moveBps>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/health/what-if?bookKey=<bookKey>&moveBps=<moveBps>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/health/what-if?bookKey=<bookKey>&moveBps=<moveBps>');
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

uri = URI('https://crossly.net/api/v1/vault-markets/health/what-if?bookKey=<bookKey>&moveBps=<moveBps>')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/health/what-if?bookKey=<bookKey>&moveBps=<moveBps>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarkethealthwhatif](https://crossly.net/docs/ref-getvaultmarkethealthwhatif). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
