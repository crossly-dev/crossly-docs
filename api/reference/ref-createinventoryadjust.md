<!-- Synced from https://crossly.net/docs/ref-createinventoryadjust.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Adjust stock with a reason.

> Read this page on crossly.net: **[crossly.net/docs/ref-createinventoryadjust](https://crossly.net/docs/ref-createinventoryadjust)**, the always-current version.

## Adjust stock with a reason.

**`POST https://crossly.net/api/v1/inventory/{id}/adjust`** — Adjust stock with a reason.

Send `delta` (signed) or `setTo`, and a `reason`: received, recount, damaged, lost, found, written_off, returned, transfer or correction. `note` is kept on the ledger row. `unitIds` (damaged / lost / written_off only) marks those identified units written off; with no delta it removes one per unit. Returns the ledger row (`adjustment`), the new counters and, when the marketplaces were updated, `cascade`. 400 `stock_adjustment_direction` when the reason runs the other way, `stock_adjustment_insufficient` when removing more than is available, `stock_adjustment_noop` for no change, `stock_adjustment_units_invalid` for units that are not on the shelf for this item.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `reason` | string | yes | One of: `lost` \| `received` \| `found` \| `returned` \| `recount` \| `damaged` \| `written_off` \| `transfer` \| `correction`. |
| `delta` | number | no | A signed change to Available. Send this or setTo. |
| `setTo` | number | no | The Available count to end at. |
| `note` | string | no |  |
| `unitIds` | string[] | no | Identified units to mark written off (damaged, lost, written_off). |
| `syncMarketplaces` | boolean | no | Push the new count to the marketplaces. Default true. |

```json
{
  "reason": "lost",
  "delta": 0,
  "setTo": 0,
  "note": "string",
  "unitIds": [
    "string"
  ],
  "syncMarketplaces": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.adjustment` | object | yes |  |
| `data.adjustment.id` | string | yes |  |
| `data.adjustment.inventoryItemId` | string | no |  |
| `data.adjustment.itemTitle` | string | no |  |
| `data.adjustment.sku` | string | no |  |
| `data.adjustment.image` | string | no |  |
| `data.adjustment.type` | string | yes | The event type (quantity_adjusted, sale, pos_adjustment…). |
| `data.adjustment.reason` | string | no | One of: `sold` \| `lost` \| `received` \| `released` \| `found` \| `reserved` \| `returned` \| `recount` \| `damaged` \| `written_off` \| `transfer` \| `correction`. |
| `data.adjustment.note` | string | no |  |
| `data.adjustment.delta` | number | no |  |
| `data.adjustment.quantityBefore` | number | no |  |
| `data.adjustment.quantityAfter` | number | no |  |
| `data.adjustment.platform` | string | no |  |
| `data.adjustment.actorUserId` | string | no |  |
| `data.adjustment.writeOffCents` | number | no | A write-off's cost in cents (lost / written_off), the amount Books posts. |
| `data.adjustment.unitIds` | string[] | yes |  |
| `data.adjustment.createdAt` | string | yes |  |
| `data.quantity` | object | yes |  |
| `data.quantity.available` | number | yes |  |
| `data.quantity.reserved` | number | yes |  |
| `data.quantity.sold` | number | yes |  |
| `data.quantity.total` | number | yes |  |
| `data.unitsWrittenOff` | number | yes |  |
| `data.cascade` | object | no |  |
| `data.cascade.syncedPlatforms` | string[] | no |  |
| `data.cascade.relistPlatforms` | string[] | no |  |
| `data.cascade.restockPromptsCreated` | number | no |  |
| `data.cascade.restockPromptIds` | string[] | no |  |
| `data.cascade.reactivateJobs` | number | no |  |
| `data.cascade.bulkJobId` | string | no |  |
| `data.cascade.failed` | boolean | no |  |
| `data.cascade.error` | string | no |  |

```json
{
  "data": {
    "adjustment": {
      "id": "string",
      "inventoryItemId": "string",
      "itemTitle": "string",
      "sku": "string",
      "image": "string",
      "type": "string",
      "reason": "sold",
      "note": "string",
      "delta": 0,
      "quantityBefore": 0,
      "quantityAfter": 0,
      "platform": "string",
      "actorUserId": "string",
      "writeOffCents": 0,
      "unitIds": [
        "string"
      ],
      "createdAt": "string"
    },
    "quantity": {
      "available": 0,
      "reserved": 0,
      "sold": 0,
      "total": 0
    },
    "unitsWrittenOff": 0,
    "cascade": {
      "syncedPlatforms": [
        "string"
      ],
      "relistPlatforms": [
        "string"
      ],
      "restockPromptsCreated": 0,
      "restockPromptIds": [
        "string"
      ],
      "reactivateJobs": 0,
      "bulkJobId": "string",
      "failed": true,
      "error": "string"
    }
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
curl -X POST "https://crossly.net/api/v1/inventory/{id}/adjust" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"reason":"lost","delta":0,"setTo":0,"note":"string","unitIds":["string"],"syncMarketplaces":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inventory/{id}/adjust', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"reason":"lost","delta":0,"setTo":0,"note":"string","unitIds":["string"],"syncMarketplaces":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/inventory/{id}/adjust",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"reason": "lost", "delta": 0, "setTo": 0, "note": "string", "unitIds": ["string"], "syncMarketplaces": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/inventory/{id}/adjust", strings.NewReader(`{"reason":"lost","delta":0,"setTo":0,"note":"string","unitIds":["string"],"syncMarketplaces":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inventory/{id}/adjust');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"reason":"lost","delta":0,"setTo":0,"note":"string","unitIds":["string"],"syncMarketplaces":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/inventory/{id}/adjust')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"reason":"lost","delta":0,"setTo":0,"note":"string","unitIds":["string"],"syncMarketplaces":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/inventory/{id}/adjust"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"reason\":\"lost\",\"delta\":0,\"setTo\":0,\"note\":\"string\",\"unitIds\":[\"string\"],\"syncMarketplaces\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createinventoryadjust](https://crossly.net/docs/ref-createinventoryadjust). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
