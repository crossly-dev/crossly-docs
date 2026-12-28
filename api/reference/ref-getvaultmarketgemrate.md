<!-- Synced from https://crossly.net/docs/ref-getvaultmarketgemrate.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The Crossly gem rate: of cards graded through Crossly, the share that came back at each grader's gem grade, for this item and its category, with a Wilson 95% band. 10 returns per grader or no number. Not a grader population report.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketgemrate](https://crossly.net/docs/ref-getvaultmarketgemrate)**, the always-current version.

## The Crossly gem rate: of cards graded through Crossly, the share that came back at each grader's gem grade, for this item and its category, with a Wilson 95% band. 10 returns per grader or no number. Not a grader population report.

**`GET https://crossly.net/api/v1/vault-markets/gem-rate/{bookKey}`** — The Crossly gem rate: of cards graded through Crossly, the share that came back at each grader's gem grade, for this item and its category, with a Wilson 95% band. 10 returns per grader or no number. Not a grader population report.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `bookKey` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bookKey` | string | yes |  |
| `categorySlug` | string | no |  |
| `item` | object | yes |  |
| `item.label` | string | yes |  |
| `item.derived` | boolean | yes |  |
| `item.graders` | GetVaultMarketGemRateResponseItemGraders[] | yes |  |
| `item.graders.graderSlug` | string | yes |  |
| `item.graders.gemFloor` | number | yes |  |
| `item.graders.n` | number | yes |  |
| `item.graders.gems` | number | yes |  |
| `item.graders.insufficient` | boolean | yes |  |
| `item.graders.rateBps` | number | no |  |
| `item.graders.band95Bps` | object | no |  |
| `item.n` | number | yes |  |
| `item.methodVersion` | number | yes |  |
| `category` | object | no |  |
| `category.label` | string | yes |  |
| `category.derived` | boolean | yes |  |
| `category.graders` | GetVaultMarketGemRateResponseItemGraders[] | yes |  |
| `category.graders.graderSlug` | string | yes |  |
| `category.graders.gemFloor` | number | yes |  |
| `category.graders.n` | number | yes |  |
| `category.graders.gems` | number | yes |  |
| `category.graders.insufficient` | boolean | yes |  |
| `category.graders.rateBps` | number | no |  |
| `category.graders.band95Bps` | object | no |  |
| `category.n` | number | yes |  |
| `category.methodVersion` | number | yes |  |
| `gemFloors` | object | yes |  |

```json
{
  "bookKey": "string",
  "categorySlug": "string",
  "item": {
    "label": "string",
    "derived": true,
    "graders": [
      {
        "graderSlug": "string",
        "gemFloor": 0,
        "n": 0,
        "gems": 0,
        "insufficient": true,
        "rateBps": 0,
        "band95Bps": {}
      }
    ],
    "n": 0,
    "methodVersion": 0
  },
  "category": {
    "label": "string",
    "derived": true,
    "graders": [
      {
        "graderSlug": "string",
        "gemFloor": 0,
        "n": 0,
        "gems": 0,
        "insufficient": true,
        "rateBps": 0,
        "band95Bps": {}
      }
    ],
    "n": 0,
    "methodVersion": 0
  },
  "gemFloors": {}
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
curl -X GET "https://crossly.net/api/v1/vault-markets/gem-rate/{bookKey}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/gem-rate/{bookKey}', {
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
    "https://crossly.net/api/v1/vault-markets/gem-rate/{bookKey}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/gem-rate/{bookKey}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/gem-rate/{bookKey}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/gem-rate/{bookKey}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/gem-rate/{bookKey}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketgemrate](https://crossly.net/docs/ref-getvaultmarketgemrate). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
