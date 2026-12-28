<!-- Synced from https://crossly.net/docs/ref-searchinventoryunits.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Search the identified units of your store (serials, IMEIs) across every item.

> Read this page on crossly.net: **[crossly.net/docs/ref-searchinventoryunits](https://crossly.net/docs/ref-searchinventoryunits)**, the always-current version.

## Search the identified units of your store (serials, IMEIs) across every item.

**`GET https://crossly.net/api/v1/inventory/units`** — Search the identified units of your store (serials, IMEIs) across every item.

`q` matches a serial / IMEI anywhere in an identifier after normalisation (uppercase, spaces and dashes ignored), or the item title / SKU. Filter with `status` (available, reserved, sold, returned, written_off), `locationId` (units placed there) and `itemId`. Newest change first; `limit` 1-100 (default 50) and `offset`. `meta.total` is the match count, `meta.nextOffset` the next page (absent on the last). Each identifier carries its `strength` (strong / good / weak), graded from when it was recorded relative to the sale. The store is the one the `X-Storefront-Id` header names (the default store without one).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `q` | query | string | no |  |
| `status` | query | string | no |  |
| `locationId` | query | string | no |  |
| `itemId` | query | string | no |  |
| `limit` | query | number | no |  |
| `offset` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | SearchInventoryUnitsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.status` | string | yes |  |
| `data.inventoryItemId` | string | yes |  |
| `data.itemTitle` | string | yes |  |
| `data.itemSku` | string | no |  |
| `data.locationId` | string | no | The structured location; null when none is picked (`storageBin` may still hold free text). |
| `data.locationCode` | string | no |  |
| `data.locationName` | string | no |  |
| `data.storageBin` | string | no |  |
| `data.orderId` | string | no |  |
| `data.soldAt` | string | no |  |
| `data.notes` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.identifiers` | SearchInventoryUnitsItemIdentifiers[] | yes |  |
| `data.identifiers.namespace` | string | yes |  |
| `data.identifiers.value` | string | yes |  |
| `data.identifiers.source` | string | yes |  |
| `data.identifiers.recordedAt` | string | yes |  |
| `data.identifiers.strength` | string | yes | One of: `strong` \| `good` \| `weak`. |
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
      "status": "string",
      "inventoryItemId": "string",
      "itemTitle": "string",
      "itemSku": "string",
      "locationId": "string",
      "locationCode": "string",
      "locationName": "string",
      "storageBin": "string",
      "orderId": "string",
      "soldAt": "string",
      "notes": "string",
      "createdAt": "string",
      "updatedAt": "string",
      "identifiers": [
        {
          "namespace": "string",
          "value": "string",
          "source": "string",
          "recordedAt": "string",
          "strength": "strong"
        }
      ]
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
curl -X GET "https://crossly.net/api/v1/inventory/units" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inventory/units', {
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
    "https://crossly.net/api/v1/inventory/units",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/inventory/units", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inventory/units');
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

uri = URI('https://crossly.net/api/v1/inventory/units')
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
    .uri(URI.create("https://crossly.net/api/v1/inventory/units"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-searchinventoryunits](https://crossly.net/docs/ref-searchinventoryunits). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
