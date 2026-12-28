<!-- Synced from https://crossly.net/docs/ref-createfundingdraw.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Draw on your line for a supplier order. Send the supplier, the invoice (an uploaded invoiceFileId from POST /v1/funding/invoice-files, a reference, or a URL) and the APR from the quote you accepted (acceptedAprBps); refused if your rate changed. The advance is held as in-platform Crossly balance, never cash. Idempotent on idempotencyKey.

> Read this page on crossly.net: **[crossly.net/docs/ref-createfundingdraw](https://crossly.net/docs/ref-createfundingdraw)**, the always-current version.

## Draw on your line for a supplier order. Send the supplier, the invoice (an uploaded invoiceFileId from POST /v1/funding/invoice-files, a reference, or a URL) and the APR from the quote you accepted (acceptedAprBps); refused if your rate changed. The advance is held as in-platform Crossly balance, never cash. Idempotent on idempotencyKey.

**`POST https://crossly.net/api/v1/funding/draws`** — Draw on your line for a supplier order. Send the supplier, the invoice (an uploaded invoiceFileId from POST /v1/funding/invoice-files, a reference, or a URL) and the APR from the quote you accepted (acceptedAprBps); refused if your rate changed. The advance is held as in-platform Crossly balance, never cash. Idempotent on idempotencyKey.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `amountCents` | number | yes |  |
| `supplierName` | string | yes |  |
| `acceptedAprBps` | number | yes |  |
| `idempotencyKey` | string | yes |  |
| `invoiceRef` | string | no |  |
| `invoiceUrl` | string | no |  |
| `invoiceFileId` | string | no | An uploaded invoice: POST …/funding/invoice-files, PUT the bytes, then draw with its id. |

```json
{
  "amountCents": 0,
  "supplierName": "string",
  "acceptedAprBps": 0,
  "idempotencyKey": "string",
  "invoiceRef": "string",
  "invoiceUrl": "string",
  "invoiceFileId": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.draw` | object | yes |  |
| `data.draw.id` | string | yes |  |
| `data.draw.purpose` | string | yes |  |
| `data.draw.channel` | string | yes |  |
| `data.draw.amountCents` | number | yes |  |
| `data.draw.aprBps` | number | yes |  |
| `data.draw.estFeeCents` | number | yes |  |
| `data.draw.dueAt` | string | no |  |
| `data.draw.supplierName` | string | no |  |
| `data.draw.invoiceRef` | string | no |  |
| `data.draw.invoiceUrl` | string | no |  |
| `data.draw.invoiceFile` | object | no |  |
| `data.draw.paymentRef` | string | no |  |
| `data.draw.status` | string | yes |  |
| `data.draw.reversedCents` | number | yes |  |
| `data.draw.stage` | string | yes |  |
| `data.draw.stageLabel` | string | yes |  |
| `data.draw.use` | string | no |  |
| `data.draw.counterpartyUserId` | string | no |  |
| `data.draw.requestedByUserId` | string | no |  |
| `data.draw.forMemberUserId` | string | no |  |
| `data.draw.note` | string | no |  |
| `data.draw.spentCents` | number | yes |  |
| `data.draw.timeline` | ListFundingDrawsItemTimeline[] | yes |  |
| `data.draw.createdAt` | string | yes |  |
| `data.duplicate` | boolean | yes |  |

```json
{
  "data": {
    "draw": {
      "id": "string",
      "purpose": "string",
      "channel": "string",
      "amountCents": 0,
      "aprBps": 0,
      "estFeeCents": 0,
      "dueAt": "string",
      "supplierName": "string",
      "invoiceRef": "string",
      "invoiceUrl": "string",
      "invoiceFile": {
        "id": "string",
        "fileName": "string",
        "contentType": "string",
        "sizeBytes": 0
      },
      "paymentRef": "string",
      "status": "string",
      "reversedCents": 0,
      "stage": "string",
      "stageLabel": "string",
      "use": "string",
      "counterpartyUserId": "string",
      "requestedByUserId": "string",
      "forMemberUserId": "string",
      "note": "string",
      "spentCents": 0,
      "timeline": [
        {
          "stage": "requested",
          "label": "string",
          "at": "string",
          "state": "skipped"
        }
      ],
      "createdAt": "string"
    },
    "duplicate": true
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
curl -X POST "https://crossly.net/api/v1/funding/draws" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"amountCents":0,"supplierName":"string","acceptedAprBps":0,"idempotencyKey":"string","invoiceRef":"string","invoiceUrl":"string","invoiceFileId":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/funding/draws', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"amountCents":0,"supplierName":"string","acceptedAprBps":0,"idempotencyKey":"string","invoiceRef":"string","invoiceUrl":"string","invoiceFileId":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/funding/draws",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"amountCents": 0, "supplierName": "string", "acceptedAprBps": 0, "idempotencyKey": "string", "invoiceRef": "string", "invoiceUrl": "string", "invoiceFileId": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/funding/draws", strings.NewReader(`{"amountCents":0,"supplierName":"string","acceptedAprBps":0,"idempotencyKey":"string","invoiceRef":"string","invoiceUrl":"string","invoiceFileId":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/funding/draws');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"amountCents":0,"supplierName":"string","acceptedAprBps":0,"idempotencyKey":"string","invoiceRef":"string","invoiceUrl":"string","invoiceFileId":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/funding/draws')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"amountCents":0,"supplierName":"string","acceptedAprBps":0,"idempotencyKey":"string","invoiceRef":"string","invoiceUrl":"string","invoiceFileId":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/funding/draws"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"amountCents\":0,\"supplierName\":\"string\",\"acceptedAprBps\":0,\"idempotencyKey\":\"string\",\"invoiceRef\":\"string\",\"invoiceUrl\":\"string\",\"invoiceFileId\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createfundingdraw](https://crossly.net/docs/ref-createfundingdraw). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
