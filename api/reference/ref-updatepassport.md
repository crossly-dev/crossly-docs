<!-- Synced from https://crossly.net/docs/ref-updatepassport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change what a passport says (title, condition, maker, year, materials, notes) or add photo URLs (photos append: a passport keeps the ones it was registered with).

> Read this page on crossly.net: **[crossly.net/docs/ref-updatepassport](https://crossly.net/docs/ref-updatepassport)**, the always-current version.

## Change what a passport says (title, condition, maker, year, materials, notes) or add photo URLs (photos append: a passport keeps the ones it was registered with).

**`PATCH https://crossly.net/api/v1/passports/{id}`** — Change what a passport says (title, condition, maker, year, materials, notes) or add photo URLs (photos append: a passport keeps the ones it was registered with).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `details` | object | no |  |
| `details.title` | string | no | Overrides the item title on the passport and its labels. |
| `details.serial` | string | no |  |
| `details.condition` | string | no |  |
| `details.maker` | string | no |  |
| `details.year` | string | no |  |
| `details.materials` | string | no |  |
| `details.notes` | string | no |  |
| `photos` | string[] | no |  |

```json
{
  "details": {
    "title": "string",
    "serial": "string",
    "condition": "string",
    "maker": "string",
    "year": "string",
    "materials": "string",
    "notes": "string"
  },
  "photos": [
    "string"
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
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

```json
{
  "data": {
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
curl -X PATCH "https://crossly.net/api/v1/passports/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"details":{"title":"string","serial":"string","condition":"string","maker":"string","year":"string","materials":"string","notes":"string"},"photos":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/passports/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"details":{"title":"string","serial":"string","condition":"string","maker":"string","year":"string","materials":"string","notes":"string"},"photos":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/passports/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"details": {"title": "string", "serial": "string", "condition": "string", "maker": "string", "year": "string", "materials": "string", "notes": "string"}, "photos": ["string"]},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/passports/{id}", strings.NewReader(`{"details":{"title":"string","serial":"string","condition":"string","maker":"string","year":"string","materials":"string","notes":"string"},"photos":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/passports/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"details":{"title":"string","serial":"string","condition":"string","maker":"string","year":"string","materials":"string","notes":"string"},"photos":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/passports/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"details":{"title":"string","serial":"string","condition":"string","maker":"string","year":"string","materials":"string","notes":"string"},"photos":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/passports/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"details\":{\"title\":\"string\",\"serial\":\"string\",\"condition\":\"string\",\"maker\":\"string\",\"year\":\"string\",\"materials\":\"string\",\"notes\":\"string\"},\"photos\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatepassport](https://crossly.net/docs/ref-updatepassport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
