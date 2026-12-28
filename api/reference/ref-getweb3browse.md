<!-- Synced from https://crossly.net/docs/ref-getweb3browse.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The Web3 directory's categories and chains, with how many collections each holds.

> Read this page on crossly.net: **[crossly.net/docs/ref-getweb3browse](https://crossly.net/docs/ref-getweb3browse)**, the always-current version.

## The Web3 directory's categories and chains, with how many collections each holds.

**`GET https://crossly.net/api/v1/web3/browse`** — The Web3 directory's categories and chains, with how many collections each holds.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `chain` | query | string | no |  |
| `category` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `categories` | GetWeb3BrowseResponseCategories[] | yes |  |
| `categories.key` | string | yes | One of: `pfps` \| `art` \| `gaming` \| `memberships` \| `music` \| `photography` \| `sports-collectibles` \| `physical-collectibles` \| `virtual-worlds` \| `domains`. |
| `categories.label` | string | yes |  |
| `categories.count` | number | yes |  |
| `chains` | GetWeb3BrowseResponseChains[] | yes |  |
| `chains.key` | string | yes | One of: `ethereum` \| `base` \| `polygon` \| `arbitrum` \| `optimism` \| `solana`. |
| `chains.label` | string | yes |  |
| `chains.count` | number | yes |  |
| `total` | number | yes |  |
| `top` | object | yes | The browse bar's hover panels: the top collections of each category and chain. |
| `top.categories` | object | yes |  |
| `top.chains` | object | yes |  |
| `letters` | object | yes | The browse bar's hover panels: the top collections of each category and chain. |
| `letters.categories` | object | yes |  |
| `letters.chains` | object | yes |  |

```json
{
  "categories": [
    {
      "key": "pfps",
      "label": "string",
      "count": 0
    }
  ],
  "chains": [
    {
      "key": "ethereum",
      "label": "string",
      "count": 0
    }
  ],
  "total": 0,
  "top": {
    "categories": {},
    "chains": {}
  },
  "letters": {
    "categories": {},
    "chains": {}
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
curl -X GET "https://crossly.net/api/v1/web3/browse" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/browse', {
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
    "https://crossly.net/api/v1/web3/browse",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/web3/browse", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/browse');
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

uri = URI('https://crossly.net/api/v1/web3/browse')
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
    .uri(URI.create("https://crossly.net/api/v1/web3/browse"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getweb3browse](https://crossly.net/docs/ref-getweb3browse). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
