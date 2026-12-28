<!-- Synced from https://crossly.net/docs/ref-updateinventory.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Update an inventory item (partial).

> Read this page on crossly.net: **[crossly.net/docs/ref-updateinventory](https://crossly.net/docs/ref-updateinventory)**, the always-current version.

## Update an inventory item (partial).

**`PATCH https://crossly.net/api/v1/inventory/{id}`** — Update an inventory item (partial).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `defaultTitle` | string | no |  |
| `originalPrice` |  | no |  |
| `brand` | string | no |  |
| `size` | string | no |  |
| `material` | string | no |  |
| `style` | string | no |  |
| `pattern` | string | no |  |
| `department` | string | no |  |
| `gender` | string | no |  |
| `itemType` | string | no |  |
| `sizeSystem` | string | no |  |
| `condition` | string | no |  |
| `color` | string[] | no |  |
| `category` | object | no | Deprecated and ignored: an inventory item has no category (it is a listing fact). Set it on the listing. |
| `category.main` | string | no |  |
| `category.sub` | string | no |  |
| `category.sub2` | string | no |  |
| `tags` | string[] | no |  |
| `labels` | string[] | no |  |
| `sku` | string | no |  |
| `quantity` | number | no |  |
| `images` | string[] | no |  |
| `videoUrl` | string | no |  |
| `notes` | string | no |  |
| `warehouseLocation` | string | no | Where it sits: a free-text location, and the bin / shelf (0242). |
| `storageBin` | string | no |  |
| `storageNote` | string | no |  |
| `weightLb` | number | no |  |
| `weightOz` | number | no |  |
| `dimensionLIn` | number | no |  |
| `dimensionWIn` | number | no |  |
| `dimensionHIn` | number | no |  |
| `costBasisCents` | number | no | What one unit costs you, in cents (the supplier's price): net profit's cost of goods. |
| `supplier` | object | no | Where the item comes from (services/inventory-items/supplier.ts). Decides which marketplaces it may be crossposted to; Crossly never orders from the supplier. null clears it. |
| `supplier.name` | string | yes |  |
| `supplier.kind` | string | no | One of: `wholesale` \| `retailer`. |
| `supplier.productUrl` | string | no |  |
| `supplier.productId` | string | no |  |
| `supplier.sku` | string | no |  |
| `supplier.handlingTimeDays` | number | no |  |
| `supplier.shipFromRegion` | string | no |  |
| `reorderPoint` | number | no | Reorder point ("Reorder at"): due a restock once available stock is at or below it; on.inventory.low_stock fires once per crossing. Par level ("Restock to"): the suggested order is par minus available. null clears. |
| `parLevel` | number | no |  |
| `preferredSupplier` | string | no | Who the seller reorders from (free text; not `supplier`, the dropship source). |

```json
{
  "defaultTitle": "string",
  "originalPrice": {},
  "brand": "string",
  "size": "string",
  "material": "string",
  "style": "string",
  "pattern": "string",
  "department": "string",
  "gender": "string",
  "itemType": "string",
  "sizeSystem": "string",
  "condition": "string",
  "color": [
    "string"
  ],
  "category": {
    "main": "string",
    "sub": "string",
    "sub2": "string"
  },
  "tags": [
    "string"
  ],
  "labels": [
    "string"
  ],
  "sku": "string",
  "quantity": 0,
  "images": [
    "string"
  ],
  "videoUrl": "string",
  "notes": "string",
  "warehouseLocation": "string",
  "storageBin": "string",
  "storageNote": "string",
  "weightLb": 0,
  "weightOz": 0,
  "dimensionLIn": 0,
  "dimensionWIn": 0,
  "dimensionHIn": 0,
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
  "reorderPoint": 0,
  "parLevel": 0,
  "preferredSupplier": "string"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/inventory`.

```json
{
  "category": {
    "main": "string",
    "sub": "string"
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
curl -X PATCH "https://crossly.net/api/v1/inventory/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"defaultTitle":"string","originalPrice":{},"brand":"string","size":"string","material":"string","style":"string","pattern":"string","department":"string","gender":"string","itemType":"string","sizeSystem":"string","condition":"string","color":["string"],"category":{"main":"string","sub":"string","sub2":"string"},"tags":["string"],"labels":["string"],"sku":"string","quantity":0,"images":["string"],"videoUrl":"string","notes":"string","warehouseLocation":"string","storageBin":"string","storageNote":"string","weightLb":0,"weightOz":0,"dimensionLIn":0,"dimensionWIn":0,"dimensionHIn":0,"costBasisCents":0,"supplier":{"name":"string","kind":"wholesale","productUrl":"string","productId":"string","sku":"string","handlingTimeDays":0,"shipFromRegion":"string"},"reorderPoint":0,"parLevel":0,"preferredSupplier":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inventory/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"defaultTitle":"string","originalPrice":{},"brand":"string","size":"string","material":"string","style":"string","pattern":"string","department":"string","gender":"string","itemType":"string","sizeSystem":"string","condition":"string","color":["string"],"category":{"main":"string","sub":"string","sub2":"string"},"tags":["string"],"labels":["string"],"sku":"string","quantity":0,"images":["string"],"videoUrl":"string","notes":"string","warehouseLocation":"string","storageBin":"string","storageNote":"string","weightLb":0,"weightOz":0,"dimensionLIn":0,"dimensionWIn":0,"dimensionHIn":0,"costBasisCents":0,"supplier":{"name":"string","kind":"wholesale","productUrl":"string","productId":"string","sku":"string","handlingTimeDays":0,"shipFromRegion":"string"},"reorderPoint":0,"parLevel":0,"preferredSupplier":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/inventory/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"defaultTitle": "string", "originalPrice": {}, "brand": "string", "size": "string", "material": "string", "style": "string", "pattern": "string", "department": "string", "gender": "string", "itemType": "string", "sizeSystem": "string", "condition": "string", "color": ["string"], "category": {"main": "string", "sub": "string", "sub2": "string"}, "tags": ["string"], "labels": ["string"], "sku": "string", "quantity": 0, "images": ["string"], "videoUrl": "string", "notes": "string", "warehouseLocation": "string", "storageBin": "string", "storageNote": "string", "weightLb": 0, "weightOz": 0, "dimensionLIn": 0, "dimensionWIn": 0, "dimensionHIn": 0, "costBasisCents": 0, "supplier": {"name": "string", "kind": "wholesale", "productUrl": "string", "productId": "string", "sku": "string", "handlingTimeDays": 0, "shipFromRegion": "string"}, "reorderPoint": 0, "parLevel": 0, "preferredSupplier": "string"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/inventory/{id}", strings.NewReader(`{"defaultTitle":"string","originalPrice":{},"brand":"string","size":"string","material":"string","style":"string","pattern":"string","department":"string","gender":"string","itemType":"string","sizeSystem":"string","condition":"string","color":["string"],"category":{"main":"string","sub":"string","sub2":"string"},"tags":["string"],"labels":["string"],"sku":"string","quantity":0,"images":["string"],"videoUrl":"string","notes":"string","warehouseLocation":"string","storageBin":"string","storageNote":"string","weightLb":0,"weightOz":0,"dimensionLIn":0,"dimensionWIn":0,"dimensionHIn":0,"costBasisCents":0,"supplier":{"name":"string","kind":"wholesale","productUrl":"string","productId":"string","sku":"string","handlingTimeDays":0,"shipFromRegion":"string"},"reorderPoint":0,"parLevel":0,"preferredSupplier":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inventory/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"defaultTitle":"string","originalPrice":{},"brand":"string","size":"string","material":"string","style":"string","pattern":"string","department":"string","gender":"string","itemType":"string","sizeSystem":"string","condition":"string","color":["string"],"category":{"main":"string","sub":"string","sub2":"string"},"tags":["string"],"labels":["string"],"sku":"string","quantity":0,"images":["string"],"videoUrl":"string","notes":"string","warehouseLocation":"string","storageBin":"string","storageNote":"string","weightLb":0,"weightOz":0,"dimensionLIn":0,"dimensionWIn":0,"dimensionHIn":0,"costBasisCents":0,"supplier":{"name":"string","kind":"wholesale","productUrl":"string","productId":"string","sku":"string","handlingTimeDays":0,"shipFromRegion":"string"},"reorderPoint":0,"parLevel":0,"preferredSupplier":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/inventory/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"defaultTitle":"string","originalPrice":{},"brand":"string","size":"string","material":"string","style":"string","pattern":"string","department":"string","gender":"string","itemType":"string","sizeSystem":"string","condition":"string","color":["string"],"category":{"main":"string","sub":"string","sub2":"string"},"tags":["string"],"labels":["string"],"sku":"string","quantity":0,"images":["string"],"videoUrl":"string","notes":"string","warehouseLocation":"string","storageBin":"string","storageNote":"string","weightLb":0,"weightOz":0,"dimensionLIn":0,"dimensionWIn":0,"dimensionHIn":0,"costBasisCents":0,"supplier":{"name":"string","kind":"wholesale","productUrl":"string","productId":"string","sku":"string","handlingTimeDays":0,"shipFromRegion":"string"},"reorderPoint":0,"parLevel":0,"preferredSupplier":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/inventory/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"defaultTitle\":\"string\",\"originalPrice\":{},\"brand\":\"string\",\"size\":\"string\",\"material\":\"string\",\"style\":\"string\",\"pattern\":\"string\",\"department\":\"string\",\"gender\":\"string\",\"itemType\":\"string\",\"sizeSystem\":\"string\",\"condition\":\"string\",\"color\":[\"string\"],\"category\":{\"main\":\"string\",\"sub\":\"string\",\"sub2\":\"string\"},\"tags\":[\"string\"],\"labels\":[\"string\"],\"sku\":\"string\",\"quantity\":0,\"images\":[\"string\"],\"videoUrl\":\"string\",\"notes\":\"string\",\"warehouseLocation\":\"string\",\"storageBin\":\"string\",\"storageNote\":\"string\",\"weightLb\":0,\"weightOz\":0,\"dimensionLIn\":0,\"dimensionWIn\":0,\"dimensionHIn\":0,\"costBasisCents\":0,\"supplier\":{\"name\":\"string\",\"kind\":\"wholesale\",\"productUrl\":\"string\",\"productId\":\"string\",\"sku\":\"string\",\"handlingTimeDays\":0,\"shipFromRegion\":\"string\"},\"reorderPoint\":0,\"parLevel\":0,\"preferredSupplier\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateinventory](https://crossly.net/docs/ref-updateinventory). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
