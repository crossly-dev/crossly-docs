<!-- Synced from https://crossly.net/docs/ref-createvaultmarketsupplysendin.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Send inventory items to the vault: `method: label` (one box on a prepaid label) or `dropoff` at a partner (`partnerId`, from the finder; you get a counter code). Each item can carry its declared value; `insured` insures the box for it.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketsupplysendin](https://crossly.net/docs/ref-createvaultmarketsupplysendin)**, the always-current version.

## Send inventory items to the vault: `method: label` (one box on a prepaid label) or `dropoff` at a partner (`partnerId`, from the finder; you get a counter code). Each item can carry its declared value; `insured` insures the box for it.

**`POST https://crossly.net/api/v1/vault-markets/supply/send-in`** — Send inventory items to the vault: `method: label` (one box on a prepaid label) or `dropoff` at a partner (`partnerId`, from the finder; you get a counter code). Each item can carry its declared value; `insured` insures the box for it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `items` | CreateVaultMarketSupplySendInRequestItems[] | yes |  |
| `items.inventoryItemId` | string | yes |  |
| `items.declaredValueCents` | number | no |  |
| `method` | string | yes | One of: `label` \| `dropoff`. |
| `partnerId` | string | no |  |
| `insured` | boolean | no |  |
| `parcel` | object | no |  |
| `parcel.lengthIn` | number | yes |  |
| `parcel.widthIn` | number | yes |  |
| `parcel.heightIn` | number | yes |  |
| `parcel.weightOz` | number | yes |  |

```json
{
  "items": [
    {
      "inventoryItemId": "string",
      "declaredValueCents": 0
    }
  ],
  "method": "label",
  "partnerId": "string",
  "insured": true,
  "parcel": {
    "lengthIn": 0,
    "widthIn": 0,
    "heightIn": 0,
    "weightOz": 0
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `method` | string | yes | One of: `label` \| `dropoff`. |
| `dropoffCode` | string | no |  |
| `partner` | object | no |  |
| `partner.id` | string | yes |  |
| `partner.shopName` | string | yes |  |
| `partner.address` | object | no |  |
| `partner.hours` | object | no |  |
| `batchId` |  | no |  |
| `created` |  | yes |  |
| `skipped` | InventoryItemIdReason[] | yes |  |
| `skipped.inventoryItemId` | string | yes |  |
| `skipped.reason` | string | yes |  |
| `label` |  | no |  |
| `labelError` |  | no |  |
| `storefrontId` | string | no |  |

```json
{
  "method": "label",
  "dropoffCode": "string",
  "partner": {
    "id": "string",
    "shopName": "string",
    "address": {},
    "hours": {}
  },
  "batchId": {},
  "created": {},
  "skipped": [
    {
      "inventoryItemId": "string",
      "reason": "string"
    }
  ],
  "label": {},
  "labelError": {},
  "storefrontId": "string"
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
curl -X POST "https://crossly.net/api/v1/vault-markets/supply/send-in" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"items":[{"inventoryItemId":"string","declaredValueCents":0}],"method":"label","partnerId":"string","insured":true,"parcel":{"lengthIn":0,"widthIn":0,"heightIn":0,"weightOz":0}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/supply/send-in', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"items":[{"inventoryItemId":"string","declaredValueCents":0}],"method":"label","partnerId":"string","insured":true,"parcel":{"lengthIn":0,"widthIn":0,"heightIn":0,"weightOz":0}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/supply/send-in",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"items": [{"inventoryItemId": "string", "declaredValueCents": 0}], "method": "label", "partnerId": "string", "insured": True, "parcel": {"lengthIn": 0, "widthIn": 0, "heightIn": 0, "weightOz": 0}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/supply/send-in", strings.NewReader(`{"items":[{"inventoryItemId":"string","declaredValueCents":0}],"method":"label","partnerId":"string","insured":true,"parcel":{"lengthIn":0,"widthIn":0,"heightIn":0,"weightOz":0}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/supply/send-in');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"items":[{"inventoryItemId":"string","declaredValueCents":0}],"method":"label","partnerId":"string","insured":true,"parcel":{"lengthIn":0,"widthIn":0,"heightIn":0,"weightOz":0}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/supply/send-in')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"items":[{"inventoryItemId":"string","declaredValueCents":0}],"method":"label","partnerId":"string","insured":true,"parcel":{"lengthIn":0,"widthIn":0,"heightIn":0,"weightOz":0}}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/supply/send-in"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"items\":[{\"inventoryItemId\":\"string\",\"declaredValueCents\":0}],\"method\":\"label\",\"partnerId\":\"string\",\"insured\":true,\"parcel\":{\"lengthIn\":0,\"widthIn\":0,\"heightIn\":0,\"weightOz\":0}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketsupplysendin](https://crossly.net/docs/ref-createvaultmarketsupplysendin). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
