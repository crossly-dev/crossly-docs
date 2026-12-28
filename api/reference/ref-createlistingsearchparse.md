<!-- Synced from https://crossly.net/docs/ref-createlistingsearchparse.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Turn a request in words ("sold Nike over $50 this month") into listings filters, a summary and a suggested saved-view name, on your AI key. Invalid filter keys are dropped and named in `dropped`.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingsearchparse](https://crossly.net/docs/ref-createlistingsearchparse)**, the always-current version.

## Turn a request in words ("sold Nike over $50 this month") into listings filters, a summary and a suggested saved-view name, on your AI key. Invalid filter keys are dropped and named in `dropped`.

**`POST https://crossly.net/api/v1/listings/search/parse`** — Turn a request in words ("sold Nike over $50 this month") into listings filters, a summary and a suggested saved-view name, on your AI key. Invalid filter keys are dropped and named in `dropped`.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `q` | string | yes |  |

```json
{
  "q": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `filters` | object | yes |  |
| `filters.search` | string | no |  |
| `filters.statusTab` | string | no | One of: `` \| `active` \| `draft` \| `archived` \| `sold`. |
| `filters.platformFilter` | string[] | no |  |
| `filters.platformMode` | string | no | One of: `listed` \| `not_listed`. |
| `filters.tagFilter` | string[] | no |  |
| `filters.scheduled` | boolean | no |  |
| `filters.publishState` | string | no | One of: `failed`. |
| `filters.sort` | string | no |  |
| `filters.advanced` | object | no |  |
| `filters.advanced.createdFrom` | string | no |  |
| `filters.advanced.createdTo` | string | no |  |
| `filters.advanced.modifiedFrom` | string | no |  |
| `filters.advanced.modifiedTo` | string | no |  |
| `filters.advanced.soldFrom` | string | no |  |
| `filters.advanced.soldTo` | string | no |  |
| `filters.advanced.lastListedFrom` | string | no |  |
| `filters.advanced.lastListedTo` | string | no |  |
| `filters.advanced.brand` | string | no |  |
| `filters.advanced.category` | string | no |  |
| `filters.advanced.minPrice` | string | no |  |
| `filters.advanced.maxPrice` | string | no |  |
| `filters.advanced.importOrigin` | string | no | One of: `manual` \| `imported` \| `orphan`. |
| `filters.advanced.missingSaleDetails` | boolean | no |  |
| `filters.advanced.duplicates` | boolean | no |  |
| `filters.advanced.listedOutOfStock` | boolean | no |  |
| `filters.advanced.stillLive` | boolean | no |  |
| `filters.advanced.managedByApp` | boolean | no |  |
| `filters.advanced.promotedOn` | string | no |  |
| `filters.advanced.boosted` | boolean | no |  |
| `summary` | string | yes | One plain sentence: what the list now shows. |
| `suggestedViewName` | string | yes | A short name for "Save as view". |
| `dropped` | string[] | yes | Keys the model returned that were invalid or unknown, left out. |

```json
{
  "filters": {
    "search": "string",
    "statusTab": "",
    "platformFilter": [
      "string"
    ],
    "platformMode": "listed",
    "tagFilter": [
      "string"
    ],
    "scheduled": true,
    "publishState": "failed",
    "sort": "string",
    "advanced": {
      "createdFrom": "string",
      "createdTo": "string",
      "modifiedFrom": "string",
      "modifiedTo": "string",
      "soldFrom": "string",
      "soldTo": "string",
      "lastListedFrom": "string",
      "lastListedTo": "string",
      "brand": "string",
      "category": "string",
      "minPrice": "string",
      "maxPrice": "string",
      "importOrigin": "manual",
      "missingSaleDetails": true,
      "duplicates": true,
      "listedOutOfStock": true,
      "stillLive": true,
      "managedByApp": true,
      "promotedOn": "string",
      "boosted": true
    }
  },
  "summary": "string",
  "suggestedViewName": "string",
  "dropped": [
    "string"
  ]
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
curl -X POST "https://crossly.net/api/v1/listings/search/parse" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"q":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/search/parse', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"q":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/search/parse",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"q": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/search/parse", strings.NewReader(`{"q":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/search/parse');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"q":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/search/parse')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"q":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/search/parse"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"q\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingsearchparse](https://crossly.net/docs/ref-createlistingsearchparse). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
