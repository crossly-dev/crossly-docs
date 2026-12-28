<!-- Synced from https://crossly.net/docs/ref-getimport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Get one import job.

> Read this page on crossly.net: **[crossly.net/docs/ref-getimport](https://crossly.net/docs/ref-getimport)**, the always-current version.

## Get one import job.

**`GET https://crossly.net/api/v1/imports/{id}`** — Get one import job.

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
| `status` | string | yes |  |
| `id` | string | yes |  |
| `platform` | string | yes |  |
| `createdAt` | string | yes |  |
| `userId` | string | yes |  |
| `startedAt` | string | no |  |
| `lastError` | string | no |  |
| `finishedAt` | string | no |  |
| `filters` | object | no |  |
| `filters.listedAfter` | string | no |  |
| `filters.listedBefore` | string | no |  |
| `filters.minPrice` | number | no |  |
| `filters.maxPrice` | number | no |  |
| `filters.conditionIncludes` | string[] | no |  |
| `filters.maxImport` | number | no |  |
| `importMode` | string | yes |  |
| `includeInactive` | boolean | yes |  |
| `mergeIntoExistingListing` | boolean | yes |  |
| `mergeIntoExistingInventory` | boolean | yes |  |
| `totalCount` | number | yes |  |
| `importedCount` | number | yes |  |
| `skippedCount` | number | yes |  |
| `errorCount` | number | yes |  |
| `batchId` | string | no |  |
| `listOnCrossly` | boolean | yes |  |
| `crosslyListedAt` | string | no |  |

```json
{
  "status": "string",
  "id": "string",
  "platform": "string",
  "createdAt": "2024-01-01T00:00:00Z",
  "userId": "string",
  "startedAt": "2024-01-01T00:00:00Z",
  "lastError": "string",
  "finishedAt": "2024-01-01T00:00:00Z",
  "filters": {
    "listedAfter": "string",
    "listedBefore": "string",
    "minPrice": 0,
    "maxPrice": 0,
    "conditionIncludes": [
      "string"
    ],
    "maxImport": 0
  },
  "importMode": "string",
  "includeInactive": true,
  "mergeIntoExistingListing": true,
  "mergeIntoExistingInventory": true,
  "totalCount": 0,
  "importedCount": 0,
  "skippedCount": 0,
  "errorCount": 0,
  "batchId": "string",
  "listOnCrossly": true,
  "crosslyListedAt": "2024-01-01T00:00:00Z"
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
curl -X GET "https://crossly.net/api/v1/imports/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/imports/{id}', {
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
    "https://crossly.net/api/v1/imports/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/imports/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/imports/{id}');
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

uri = URI('https://crossly.net/api/v1/imports/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/imports/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getimport](https://crossly.net/docs/ref-getimport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
