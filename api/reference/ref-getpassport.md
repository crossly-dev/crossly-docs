<!-- Synced from https://crossly.net/docs/ref-getpassport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One passport: its item and every listing of it, the event history (created, printed, tag bound, transferred, claimed…), scans per day for 30 days, custody, grading.

> Read this page on crossly.net: **[crossly.net/docs/ref-getpassport](https://crossly.net/docs/ref-getpassport)**, the always-current version.

## One passport: its item and every listing of it, the event history (created, printed, tag bound, transferred, claimed…), scans per day for 30 days, custody, grading.

**`GET https://crossly.net/api/v1/passports/{id}`** — One passport: its item and every listing of it, the event history (created, printed, tag bound, transferred, claimed…), scans per day for 30 days, custody, grading.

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
| `data` | object | yes |  |
| `data.passport` | object | yes |  |
| `data.passport.id` | string | yes |  |
| `data.passport.code` | string | yes |  |
| `data.passport.url` | string | yes |  |
| `data.passport.nfcUrl` | string | yes |  |
| `data.passport.qrUrl` | string | yes |  |
| `data.passport.platformListingId` | string | no |  |
| `data.passport.inventoryItemId` | string | no |  |
| `data.passport.inventoryUnitId` | string | no |  |
| `data.passport.draftId` | string | no |  |
| `data.passport.status` | string | yes |  |
| `data.passport.custody` | string | yes |  |
| `data.passport.title` | string | no |  |
| `data.passport.imageUrl` | string | no |  |
| `data.passport.photos` | string[] | yes |  |
| `data.passport.details` | object | yes |  |
| `data.passport.grading` | object | no |  |
| `data.passport.tagUid` | string | no |  |
| `data.passport.tagLocked` | boolean | yes |  |
| `data.passport.tagWrittenAt` | string | no |  |
| `data.passport.nfcScans` | number | yes |  |
| `data.passport.qrScans` | number | yes |  |
| `data.passport.lastScannedAt` | string | no |  |
| `data.passport.printCount` | number | yes |  |
| `data.passport.lastPrintedAt` | string | no |  |
| `data.passport.claimedAt` | string | no |  |
| `data.passport.activatedAt` | string | no |  |
| `data.passport.createdAt` | string | yes |  |
| `data.item` | object | yes |  |
| `data.item.id` | string | no |  |
| `data.item.title` | string | no |  |
| `data.item.imageUrl` | string | no |  |
| `data.item.condition` | string | no |  |
| `data.listings` | GetPassportResponseDataListings[] | yes |  |
| `data.listings.id` | string | yes |  |
| `data.listings.listingId` | string | yes |  |
| `data.listings.platform` | string | yes |  |
| `data.listings.status` | string | yes |  |
| `data.listings.slug` | string | no |  |
| `data.events` | ListPassportEventsItem[] | yes |  |
| `data.events.id` | string | yes |  |
| `data.events.kind` | string | yes |  |
| `data.events.source` | string | yes |  |
| `data.events.data` | object | yes |  |
| `data.events.occurredAt` | string | yes |  |
| `data.scans` | GetPassportResponseDataScans[] | yes | The last 30 days, newest first. |
| `data.scans.day` | string | yes |  |
| `data.scans.nfc` | number | yes |  |
| `data.scans.qr` | number | yes |  |
| `data.owners` | number | yes |  |
| `data.sold` | boolean | yes |  |

```json
{
  "data": {
    "passport": {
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
    },
    "item": {
      "id": "string",
      "title": "string",
      "imageUrl": "string",
      "condition": "string"
    },
    "listings": [
      {
        "id": "string",
        "listingId": "string",
        "platform": "string",
        "status": "string",
        "slug": "string"
      }
    ],
    "events": [
      {
        "id": "string",
        "kind": "string",
        "source": "string",
        "data": {},
        "occurredAt": "string"
      }
    ],
    "scans": [
      {
        "day": "string",
        "nfc": 0,
        "qr": 0
      }
    ],
    "owners": 0,
    "sold": true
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
curl -X GET "https://crossly.net/api/v1/passports/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/passports/{id}', {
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
    "https://crossly.net/api/v1/passports/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/passports/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/passports/{id}');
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

uri = URI('https://crossly.net/api/v1/passports/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/passports/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getpassport](https://crossly.net/docs/ref-getpassport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
