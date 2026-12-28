<!-- Synced from https://crossly.net/docs/ref-listinventory.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# List inventory items.

> Read this page on crossly.net: **[crossly.net/docs/ref-listinventory](https://crossly.net/docs/ref-listinventory)**, the always-current version.

## List inventory items.

**`GET https://crossly.net/api/v1/inventory`** — List inventory items.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `page` | query | integer | no |  |
| `limit` | query | integer | no |  |
| `search` | query | string | no |  |
| `status` | query | string | no |  |
| `kind` | query | string | no | Physical goods or Web3 assets (NFTs). Omit for both. |
| `platforms` | query | string | no | Comma-separated marketplaces, e.g. "ebay,vinted". Items live (an active listing) on any of them. |
| `platformMode` | query | string | no | "not_listed" inverts `platforms`: items live on none of them. Default "listed". |
| `kits` | query | string | no | "true" = only kits (items made of other items), "false" = only plain items. Omit for both. |
| `assignee` | query | string | no | Work assignment: 'me' (your own seat), 'none' (unassigned), 'any' (assigned to someone) or a team member id. |
| `sku` | query | string | no | Exact SKU match: look up the row a supplier product maps to. |
| `updatedSince` | query | string | no | Only rows created or changed at or after this time (ISO 8601), oldest change first. Poll with the updatedAt of the last row you saw. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListInventoryItem[] | yes | The rows. |
| `data.condition` | string | no |  |
| `data.tags` | string[] | yes |  |
| `data.status` | string | yes |  |
| `data.pattern` | string | no |  |
| `data.id` | string | yes |  |
| `data.brand` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.userId` | string | yes |  |
| `data.notes` | string | no |  |
| `data.storefrontId` | string | no |  |
| `data.source` | string | yes |  |
| `data.images` | string[] | yes |  |
| `data.size` | string | no |  |
| `data.labels` | string[] | yes |  |
| `data.department` | string | no |  |
| `data.sku` | string | no |  |
| `data.quantity` | number | yes |  |
| `data.quantityAvailable` | number | yes |  |
| `data.quantityReserved` | number | yes |  |
| `data.wholesaleReserve` | number | yes |  |
| `data.quantitySold` | number | yes |  |
| `data.originalPrice` | string | no |  |
| `data.material` | string | no |  |
| `data.style` | string | no |  |
| `data.gender` | string | no |  |
| `data.itemType` | string | no |  |
| `data.sizeSystem` | string | no |  |
| `data.color` | string[] | yes |  |
| `data.defaultTitle` | string | yes |  |
| `data.videoUrl` | string | no |  |
| `data.provenanceReceiptId` | string | no |  |
| `data.customLabel` | string | no |  |
| `data.warehouseLocation` | string | no |  |
| `data.storageBin` | string | no |  |
| `data.storageNote` | string | no |  |
| `data.locationId` | string | no |  |
| `data.marketSkuId` | string | no |  |
| `data.marketVariantId` | string | no |  |
| `data.gradeKey` | string | no |  |
| `data.vaultSellFrom` | string | no | One of: `vault_first` \| `warehouse_first` \| `cheapest`. |
| `data.grading` | object | no |  |
| `data.grading.graderSlug` | string | yes |  |
| `data.grading.grade` | string | yes | As the grader writes it: '10', '9.8', 'MS-65'. |
| `data.grading.qualifier` | string | no |  |
| `data.grading.sealGrade` | string | no | Second axis on a `dual` scale — WATA's seal grade. |
| `data.grading.certNumber` | string | no |  |
| `data.grading.gradeKey` | string | yes | Derived. Never assign by hand — call `gradeKey()`. |
| `data.grading.verifiedAt` | string | no |  |
| `data.firstListedAt` | string | no |  |
| `data.includeTaxInLanded` | boolean | yes |  |
| `data.costBasisCents` | number | no |  |
| `data.supplier` | object | no |  |
| `data.supplier.name` | string | yes | e.g. "walmart", "amazon", "acme-wholesale". |
| `data.supplier.kind` | string | no | retailer (sells to consumers) or wholesale (distributor/manufacturer). Undeclared reads as retailer. One of: `wholesale` \| `retailer`. |
| `data.supplier.productUrl` | string | no |  |
| `data.supplier.productId` | string | no |  |
| `data.supplier.sku` | string | no |  |
| `data.supplier.handlingTimeDays` | number | no | Business days from order to the supplier shipping it. |
| `data.supplier.shipFromRegion` | string | no | Where the supplier ships from: ISO 3166 country, optionally with a region ("US", "US-CA", "CN"). |
| `data.priceFloorCents` | number | no |  |
| `data.floorIsNet` | boolean | yes |  |
| `data.reorderPoint` | number | no |  |
| `data.parLevel` | number | no |  |
| `data.preferredSupplier` | string | no |  |
| `data.reorderAlertedAt` | string | no |  |
| `data.isKit` | boolean | yes |  |
| `data.acquiredAt` | string | no |  |
| `data.acquiredSource` | string | no |  |
| `data.weightLb` | string | no |  |
| `data.weightOz` | string | no |  |
| `data.dimensionLIn` | string | no |  |
| `data.dimensionWIn` | string | no |  |
| `data.dimensionHIn` | string | no |  |
| `data.parcelSource` | string | no |  |
| `data.allowanceAppId` | string | no |  |
| `data.assigneeMemberId` | string | no |  |
| `data.consignorId` | string | no |  |
| `data.category` | object | no |  |
| `data.category.main` | string | no |  |
| `data.category.sub` | string | no |  |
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
      "condition": "string",
      "tags": [
        "string"
      ],
      "status": "string",
      "pattern": "string",
      "id": "string",
      "brand": "string",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z",
      "userId": "string",
      "notes": "string",
      "storefrontId": "string",
      "source": "string",
      "images": [
        "string"
      ],
      "size": "string",
      "labels": [
        "string"
      ],
      "department": "string",
      "sku": "string",
      "quantity": 0,
      "quantityAvailable": 0,
      "quantityReserved": 0,
      "wholesaleReserve": 0,
      "quantitySold": 0,
      "originalPrice": "string",
      "material": "string",
      "style": "string",
      "gender": "string",
      "itemType": "string",
      "sizeSystem": "string",
      "color": [
        "string"
      ],
      "defaultTitle": "string",
      "videoUrl": "string",
      "provenanceReceiptId": "string",
      "customLabel": "string",
      "warehouseLocation": "string",
      "storageBin": "string",
      "storageNote": "string",
      "locationId": "string",
      "marketSkuId": "string",
      "marketVariantId": "string",
      "gradeKey": "string",
      "vaultSellFrom": "vault_first",
      "grading": {
        "graderSlug": "string",
        "grade": "string",
        "qualifier": "string",
        "sealGrade": "string",
        "certNumber": "string",
        "gradeKey": "string",
        "verifiedAt": "string"
      },
      "firstListedAt": "2024-01-01T00:00:00Z",
      "includeTaxInLanded": true,
      "costBasisCents": 0,
      "supplier": {
        "name": "string",
        "kind": "wholesale",
        "productUrl": "string",
        "productId": "string",
        "sku": "string",
        "handlingTimeDays": 0,
        "shipFromRegion": "string"
      },
      "priceFloorCents": 0,
      "floorIsNet": true,
      "reorderPoint": 0,
      "parLevel": 0,
      "preferredSupplier": "string",
      "reorderAlertedAt": "2024-01-01T00:00:00Z",
      "isKit": true,
      "acquiredAt": "2024-01-01T00:00:00Z",
      "acquiredSource": "string",
      "weightLb": "string",
      "weightOz": "string",
      "dimensionLIn": "string",
      "dimensionWIn": "string",
      "dimensionHIn": "string",
      "parcelSource": "string",
      "allowanceAppId": "string",
      "assigneeMemberId": "string",
      "consignorId": "string",
      "category": {
        "main": "string",
        "sub": "string"
      }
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
curl -X GET "https://crossly.net/api/v1/inventory" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inventory', {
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
    "https://crossly.net/api/v1/inventory",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/inventory", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inventory');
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

uri = URI('https://crossly.net/api/v1/inventory')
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
    .uri(URI.create("https://crossly.net/api/v1/inventory"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listinventory](https://crossly.net/docs/ref-listinventory). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
