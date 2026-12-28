<!-- Synced from https://crossly.net/docs/ref-listpassports.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Product passports you registered (optionally for one Crossly listing): the code and URL each tag carries.

> Read this page on crossly.net: **[crossly.net/docs/ref-listpassports](https://crossly.net/docs/ref-listpassports)**, the always-current version.

## Product passports you registered (optionally for one Crossly listing): the code and URL each tag carries.

**`GET https://crossly.net/api/v1/passports`** — Product passports you registered (optionally for one Crossly listing): the code and URL each tag carries.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `q` | query | string | no |  |
| `status` | query | string | no |  |
| `custody` | query | string | no |  |
| `tag` | query | string | no |  |
| `printed` | query | string | no |  |
| `itemId` | query | string | no |  |
| `platformListingId` | query | string | no |  |
| `cursor` | query | string | no |  |
| `limit` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListPassportsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.code` | string | yes |  |
| `data.url` | string | yes |  |
| `data.nfcUrl` | string | yes |  |
| `data.qrUrl` | string | yes |  |
| `data.platformListingId` | string | no |  |
| `data.inventoryItemId` | string | no |  |
| `data.inventoryUnitId` | string | no |  |
| `data.draftId` | string | no |  |
| `data.status` | string | yes |  |
| `data.custody` | string | yes |  |
| `data.title` | string | no |  |
| `data.imageUrl` | string | no |  |
| `data.photos` | string[] | yes |  |
| `data.details` | object | yes |  |
| `data.grading` | object | no |  |
| `data.grading.graderSlug` | string | yes |  |
| `data.grading.grade` | string | yes |  |
| `data.grading.certNumber` | string | no |  |
| `data.grading.verifiedAt` | string | no |  |
| `data.tagUid` | string | no |  |
| `data.tagLocked` | boolean | yes |  |
| `data.tagWrittenAt` | string | no |  |
| `data.nfcScans` | number | yes |  |
| `data.qrScans` | number | yes |  |
| `data.lastScannedAt` | string | no |  |
| `data.printCount` | number | yes |  |
| `data.lastPrintedAt` | string | no |  |
| `data.claimedAt` | string | no |  |
| `data.activatedAt` | string | no |  |
| `data.createdAt` | string | yes |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "id": "string",
      "code": "string",
      "url": "string",
      "nfcUrl": "string",
      "qrUrl": "string",
      "platformListingId": "string",
      "inventoryItemId": "string",
      "inventoryUnitId": "string",
      "draftId": "string",
      "status": "string",
      "custody": "string",
      "title": "string",
      "imageUrl": "string",
      "photos": [
        "string"
      ],
      "details": {},
      "grading": {
        "graderSlug": "string",
        "grade": "string",
        "certNumber": "string",
        "verifiedAt": "string"
      },
      "tagUid": "string",
      "tagLocked": true,
      "tagWrittenAt": "string",
      "nfcScans": 0,
      "qrScans": 0,
      "lastScannedAt": "string",
      "printCount": 0,
      "lastPrintedAt": "string",
      "claimedAt": "string",
      "activatedAt": "string",
      "createdAt": "string"
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/passports" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/passports', {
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
    "https://crossly.net/api/v1/passports",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/passports", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/passports');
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

uri = URI('https://crossly.net/api/v1/passports')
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
    .uri(URI.create("https://crossly.net/api/v1/passports"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listpassports](https://crossly.net/docs/ref-listpassports). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
