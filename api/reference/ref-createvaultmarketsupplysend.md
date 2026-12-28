<!-- Synced from https://crossly.net/docs/ref-createvaultmarketsupplysend.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Send inventory items matched to a catalogue variant to the vault as one box: each becomes an inbound vault unit, and the box gets one prepaid inbound label (a PDF to print). Optional: auto-list each unit in the vault book at a share of the mark once stored, and lend when idle. Items that cannot go say why. Crosslisted listings stay live.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketsupplysend](https://crossly.net/docs/ref-createvaultmarketsupplysend)**, the always-current version.

## Send inventory items matched to a catalogue variant to the vault as one box: each becomes an inbound vault unit, and the box gets one prepaid inbound label (a PDF to print). Optional: auto-list each unit in the vault book at a share of the mark once stored, and lend when idle. Items that cannot go say why. Crosslisted listings stay live.

**`POST https://crossly.net/api/v1/vault-markets/supply/send`** — Send inventory items matched to a catalogue variant to the vault as one box: each becomes an inbound vault unit, and the box gets one prepaid inbound label (a PDF to print). Optional: auto-list each unit in the vault book at a share of the mark once stored, and lend when idle. Items that cannot go say why. Crosslisted listings stay live.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `items` | CreateVaultMarketSupplySendRequestItems[] | yes |  |
| `items.inventoryItemId` | string | yes |  |
| `items.condition` | string | no | One of: `DS` \| `VNDS` \| `Used`. |
| `items.gradeKey` | string | no |  |
| `autoListBps` | number | no |  |
| `lendWhenIdle` | boolean | no |  |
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
      "condition": "DS",
      "gradeKey": "string"
    }
  ],
  "autoListBps": 0,
  "lendWhenIdle": true,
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
curl -X POST "https://crossly.net/api/v1/vault-markets/supply/send" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"items":[{"inventoryItemId":"string","condition":"DS","gradeKey":"string"}],"autoListBps":0,"lendWhenIdle":true,"parcel":{"lengthIn":0,"widthIn":0,"heightIn":0,"weightOz":0}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/supply/send', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"items":[{"inventoryItemId":"string","condition":"DS","gradeKey":"string"}],"autoListBps":0,"lendWhenIdle":true,"parcel":{"lengthIn":0,"widthIn":0,"heightIn":0,"weightOz":0}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/supply/send",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"items": [{"inventoryItemId": "string", "condition": "DS", "gradeKey": "string"}], "autoListBps": 0, "lendWhenIdle": True, "parcel": {"lengthIn": 0, "widthIn": 0, "heightIn": 0, "weightOz": 0}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/supply/send", strings.NewReader(`{"items":[{"inventoryItemId":"string","condition":"DS","gradeKey":"string"}],"autoListBps":0,"lendWhenIdle":true,"parcel":{"lengthIn":0,"widthIn":0,"heightIn":0,"weightOz":0}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/supply/send');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"items":[{"inventoryItemId":"string","condition":"DS","gradeKey":"string"}],"autoListBps":0,"lendWhenIdle":true,"parcel":{"lengthIn":0,"widthIn":0,"heightIn":0,"weightOz":0}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/supply/send')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"items":[{"inventoryItemId":"string","condition":"DS","gradeKey":"string"}],"autoListBps":0,"lendWhenIdle":true,"parcel":{"lengthIn":0,"widthIn":0,"heightIn":0,"weightOz":0}}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/supply/send"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"items\":[{\"inventoryItemId\":\"string\",\"condition\":\"DS\",\"gradeKey\":\"string\"}],\"autoListBps\":0,\"lendWhenIdle\":true,\"parcel\":{\"lengthIn\":0,\"widthIn\":0,\"heightIn\":0,\"weightOz\":0}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketsupplysend](https://crossly.net/docs/ref-createvaultmarketsupplysend). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
