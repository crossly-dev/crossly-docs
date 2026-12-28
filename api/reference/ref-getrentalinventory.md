<!-- Synced from https://crossly.net/docs/ref-getrentalinventory.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# An inventory item’s rentals: units out with a renter now (reserved on the item), upcoming bookings and returns waiting for inspection.

> Read this page on crossly.net: **[crossly.net/docs/ref-getrentalinventory](https://crossly.net/docs/ref-getrentalinventory)**, the always-current version.

## An inventory item’s rentals: units out with a renter now (reserved on the item), upcoming bookings and returns waiting for inspection.

**`GET https://crossly.net/api/v1/rentals/inventory/{inventoryItemId}`** — An inventory item’s rentals: units out with a renter now (reserved on the item), upcoming bookings and returns waiting for inspection.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `inventoryItemId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.inventoryItemId` | string | yes |  |
| `data.out` | number | yes | Units with a renter now (counted in the item's Reserved). |
| `data.upcoming` | number | yes | Booked (or asked for) and not out yet. |
| `data.back` | number | yes | Back, waiting for inspection or a deposit claim. |
| `data.rentals` | GetRentalInventoryResponseDataRentals[] | yes |  |
| `data.rentals.id` | string | yes |  |
| `data.rentals.status` | string | yes | One of: `out` \| `expired` \| `cancelled` \| `declined` \| `requested` \| `pending_payment` \| `closed` \| `lost` \| `delivered` \| `claimed` \| `reserved` \| `returned` \| `return_shipped` \| `bought_out`. |
| `data.rentals.statusLabel` | string | yes |  |
| `data.rentals.startDate` | string | yes |  |
| `data.rentals.endDate` | string | yes |  |
| `data.rentals.unit` | number | yes |  |
| `data.rentals.away` | boolean | yes | With the renter now: this unit is reserved on the item. |

```json
{
  "data": {
    "inventoryItemId": "string",
    "out": 0,
    "upcoming": 0,
    "back": 0,
    "rentals": [
      {
        "id": "string",
        "status": "out",
        "statusLabel": "string",
        "startDate": "string",
        "endDate": "string",
        "unit": 0,
        "away": true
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
curl -X GET "https://crossly.net/api/v1/rentals/inventory/{inventoryItemId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/rentals/inventory/{inventoryItemId}', {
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
    "https://crossly.net/api/v1/rentals/inventory/{inventoryItemId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/rentals/inventory/{inventoryItemId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/rentals/inventory/{inventoryItemId}');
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

uri = URI('https://crossly.net/api/v1/rentals/inventory/{inventoryItemId}')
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
    .uri(URI.create("https://crossly.net/api/v1/rentals/inventory/{inventoryItemId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getrentalinventory](https://crossly.net/docs/ref-getrentalinventory). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
