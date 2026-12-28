<!-- Synced from https://crossly.net/docs/ref-createpassportdraft.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Start a passport draft for up to 100 inventory items (or Crossly listings): one draft passport per item with its code reserved. Items whose every unit already has a passport come back in skipped.

> Read this page on crossly.net: **[crossly.net/docs/ref-createpassportdraft](https://crossly.net/docs/ref-createpassportdraft)**, the always-current version.

## Start a passport draft for up to 100 inventory items (or Crossly listings): one draft passport per item with its code reserved. Items whose every unit already has a passport come back in skipped.

**`POST https://crossly.net/api/v1/passports/drafts`** — Start a passport draft for up to 100 inventory items (or Crossly listings): one draft passport per item with its code reserved. Items whose every unit already has a passport come back in skipped.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `inventoryItemIds` | string[] | no |  |
| `platformListingIds` | string[] | no |  |

```json
{
  "inventoryItemIds": [
    "string"
  ],
  "platformListingIds": [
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
| `data.step` | string | yes | One of: `items` \| `details` \| `review` \| `capture` \| `attach`. |
| `data.template` | string | no |  |
| `data.activatedAt` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.passports` | ListPassportsItem[] | yes |  |
| `data.passports.id` | string | yes |  |
| `data.passports.code` | string | yes |  |
| `data.passports.url` | string | yes |  |
| `data.passports.nfcUrl` | string | yes |  |
| `data.passports.qrUrl` | string | yes |  |
| `data.passports.platformListingId` | string | no |  |
| `data.passports.inventoryItemId` | string | no |  |
| `data.passports.inventoryUnitId` | string | no |  |
| `data.passports.draftId` | string | no |  |
| `data.passports.status` | string | yes |  |
| `data.passports.custody` | string | yes |  |
| `data.passports.title` | string | no |  |
| `data.passports.imageUrl` | string | no |  |
| `data.passports.photos` | string[] | yes |  |
| `data.passports.details` | object | yes |  |
| `data.passports.grading` | object | no |  |
| `data.passports.tagUid` | string | no |  |
| `data.passports.tagLocked` | boolean | yes |  |
| `data.passports.tagWrittenAt` | string | no |  |
| `data.passports.nfcScans` | number | yes |  |
| `data.passports.qrScans` | number | yes |  |
| `data.passports.lastScannedAt` | string | no |  |
| `data.passports.printCount` | number | yes |  |
| `data.passports.lastPrintedAt` | string | no |  |
| `data.passports.claimedAt` | string | no |  |
| `data.passports.activatedAt` | string | no |  |
| `data.passports.createdAt` | string | yes |  |
| `data.skipped` | PassportDraftResponseDataSkipped[] | no |  |
| `data.skipped.id` | string | yes |  |
| `data.skipped.reason` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "step": "items",
    "template": "string",
    "activatedAt": "string",
    "createdAt": "string",
    "passports": [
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
    "skipped": [
      {
        "id": "string",
        "reason": "string"
      }
    ]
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
curl -X POST "https://crossly.net/api/v1/passports/drafts" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"inventoryItemIds":["string"],"platformListingIds":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/passports/drafts', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"inventoryItemIds":["string"],"platformListingIds":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/passports/drafts",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"inventoryItemIds": ["string"], "platformListingIds": ["string"]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/passports/drafts", strings.NewReader(`{"inventoryItemIds":["string"],"platformListingIds":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/passports/drafts');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"inventoryItemIds":["string"],"platformListingIds":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/passports/drafts')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"inventoryItemIds":["string"],"platformListingIds":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/passports/drafts"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"inventoryItemIds\":[\"string\"],\"platformListingIds\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createpassportdraft](https://crossly.net/docs/ref-createpassportdraft). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
