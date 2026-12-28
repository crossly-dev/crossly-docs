<!-- Synced from https://crossly.net/docs/ref-createpassport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Register a product passport for a Crossly listing or an inventory item you sell, optionally bound to an NFC tag UID (hex). Active at once. Returns the URL to write to the NFC tag or print as a QR; ownership then follows the item’s sales. For several items with photos and labels, use the drafts flow (POST /passports/drafts).

> Read this page on crossly.net: **[crossly.net/docs/ref-createpassport](https://crossly.net/docs/ref-createpassport)**, the always-current version.

## Register a product passport for a Crossly listing or an inventory item you sell, optionally bound to an NFC tag UID (hex). Active at once. Returns the URL to write to the NFC tag or print as a QR; ownership then follows the item’s sales. For several items with photos and labels, use the drafts flow (POST /passports/drafts).

**`POST https://crossly.net/api/v1/passports`** — Register a product passport for a Crossly listing or an inventory item you sell, optionally bound to an NFC tag UID (hex). Active at once. Returns the URL to write to the NFC tag or print as a QR; ownership then follows the item’s sales. For several items with photos and labels, use the drafts flow (POST /passports/drafts).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `platformListingId` | string | no |  |
| `inventoryItemId` | string | no |  |
| `tagUid` | string | no |  |

```json
{
  "platformListingId": "string",
  "inventoryItemId": "string",
  "tagUid": "string"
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
| `data.url` | string | yes | The passport page. |
| `data.nfcUrl` | string | yes | What to write to an NFC tag / print as a QR (counted as scans). |
| `data.qrUrl` | string | yes |  |
| `data.platformListingId` | string | no | The Crossly listing a passport made the old way was issued on. |
| `data.inventoryItemId` | string | no |  |
| `data.inventoryUnitId` | string | no |  |
| `data.draftId` | string | no |  |
| `data.status` | string | yes | draft \| active \| revoked |
| `data.custody` | string | yes |  |
| `data.title` | string | no |  |
| `data.imageUrl` | string | no |  |
| `data.photos` | string[] | yes |  |
| `data.details` | object | yes |  |
| `data.details.title` | string | no | Overrides the item title on the passport and its labels. |
| `data.details.serial` | string | no |  |
| `data.details.condition` | string | no |  |
| `data.details.maker` | string | no |  |
| `data.details.year` | string | no |  |
| `data.details.materials` | string | no |  |
| `data.details.notes` | string | no |  |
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
| `data.claimedAt` | string | no | The current owner has tapped it since buying ("in its owner's hands"). |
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
    "details": {
      "title": "string",
      "serial": "string",
      "condition": "string",
      "maker": "string",
      "year": "string",
      "materials": "string",
      "notes": "string"
    },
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
curl -X POST "https://crossly.net/api/v1/passports" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"platformListingId":"string","inventoryItemId":"string","tagUid":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/passports', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"platformListingId":"string","inventoryItemId":"string","tagUid":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/passports",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"platformListingId": "string", "inventoryItemId": "string", "tagUid": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/passports", strings.NewReader(`{"platformListingId":"string","inventoryItemId":"string","tagUid":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/passports');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"platformListingId":"string","inventoryItemId":"string","tagUid":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/passports')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"platformListingId":"string","inventoryItemId":"string","tagUid":"string"}'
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
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"platformListingId\":\"string\",\"inventoryItemId\":\"string\",\"tagUid\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createpassport](https://crossly.net/docs/ref-createpassport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
