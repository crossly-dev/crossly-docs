<!-- Synced from https://crossly.net/docs/ref-updateproductionpo.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Ops: update a PO (supplier, freight, actuals, QC, status). Admin PAT only.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateproductionpo](https://crossly.net/docs/ref-updateproductionpo)**, the always-current version.

## Ops: update a PO (supplier, freight, actuals, QC, status). Admin PAT only.

**`PATCH https://crossly.net/api/v1/production/pos/{poId}`** — Ops: update a PO (supplier, freight, actuals, QC, status). Admin PAT only.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `poId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `supplierName` | string | no |  |
| `supplierContact` | string | no |  |
| `freightMode` | string | no | One of: `sea` \| `air` \| `express`. |
| `status` | string | no | One of: `cancelled` \| `shipped` \| `received` \| `quoted` \| `sourcing` \| `sampling` \| `sample_approved` \| `in_production`. |
| `actualUnitFobCents` |  | no |  |
| `actualToolingCents` |  | no |  |
| `actualSamplesCents` |  | no |  |
| `actualFreightCents` |  | no |  |
| `actualDutyCents` |  | no |  |
| `actualQcCents` |  | no |  |
| `actualThreeplCents` |  | no |  |
| `sampleRounds` |  | no |  |
| `qcStatus` | string | no | One of: `pending` \| `failed` \| `passed`. |
| `qcNotes` | string | no |  |
| `trackingCode` | string | no |  |
| `notes` | string | no |  |

```json
{
  "supplierName": "string",
  "supplierContact": "string",
  "freightMode": "sea",
  "status": "cancelled",
  "actualUnitFobCents": {},
  "actualToolingCents": {},
  "actualSamplesCents": {},
  "actualFreightCents": {},
  "actualDutyCents": {},
  "actualQcCents": {},
  "actualThreeplCents": {},
  "sampleRounds": {},
  "qcStatus": "pending",
  "qcNotes": "string",
  "trackingCode": "string",
  "notes": "string"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/production/candidates/{id}/po`.

```json
{
  "po": {
    "status": "string",
    "id": "string",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z",
    "notes": "string",
    "supplierName": "string",
    "trackingCode": "string",
    "merchantId": "string",
    "candidateId": "string",
    "supplierContact": "string",
    "freightMode": "string",
    "estimateLandedCents": 0,
    "actualUnitFobCents": 0,
    "actualToolingCents": 0,
    "actualSamplesCents": 0,
    "actualFreightCents": 0,
    "actualDutyCents": 0,
    "actualQcCents": 0,
    "actualThreeplCents": 0,
    "actualLandedCents": 0,
    "sampleRounds": 0,
    "qcStatus": "string",
    "qcNotes": "string"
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
curl -X PATCH "https://crossly.net/api/v1/production/pos/{poId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"supplierName":"string","supplierContact":"string","freightMode":"sea","status":"cancelled","actualUnitFobCents":{},"actualToolingCents":{},"actualSamplesCents":{},"actualFreightCents":{},"actualDutyCents":{},"actualQcCents":{},"actualThreeplCents":{},"sampleRounds":{},"qcStatus":"pending","qcNotes":"string","trackingCode":"string","notes":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/production/pos/{poId}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"supplierName":"string","supplierContact":"string","freightMode":"sea","status":"cancelled","actualUnitFobCents":{},"actualToolingCents":{},"actualSamplesCents":{},"actualFreightCents":{},"actualDutyCents":{},"actualQcCents":{},"actualThreeplCents":{},"sampleRounds":{},"qcStatus":"pending","qcNotes":"string","trackingCode":"string","notes":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/production/pos/{poId}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"supplierName": "string", "supplierContact": "string", "freightMode": "sea", "status": "cancelled", "actualUnitFobCents": {}, "actualToolingCents": {}, "actualSamplesCents": {}, "actualFreightCents": {}, "actualDutyCents": {}, "actualQcCents": {}, "actualThreeplCents": {}, "sampleRounds": {}, "qcStatus": "pending", "qcNotes": "string", "trackingCode": "string", "notes": "string"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/production/pos/{poId}", strings.NewReader(`{"supplierName":"string","supplierContact":"string","freightMode":"sea","status":"cancelled","actualUnitFobCents":{},"actualToolingCents":{},"actualSamplesCents":{},"actualFreightCents":{},"actualDutyCents":{},"actualQcCents":{},"actualThreeplCents":{},"sampleRounds":{},"qcStatus":"pending","qcNotes":"string","trackingCode":"string","notes":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/production/pos/{poId}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"supplierName":"string","supplierContact":"string","freightMode":"sea","status":"cancelled","actualUnitFobCents":{},"actualToolingCents":{},"actualSamplesCents":{},"actualFreightCents":{},"actualDutyCents":{},"actualQcCents":{},"actualThreeplCents":{},"sampleRounds":{},"qcStatus":"pending","qcNotes":"string","trackingCode":"string","notes":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/production/pos/{poId}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"supplierName":"string","supplierContact":"string","freightMode":"sea","status":"cancelled","actualUnitFobCents":{},"actualToolingCents":{},"actualSamplesCents":{},"actualFreightCents":{},"actualDutyCents":{},"actualQcCents":{},"actualThreeplCents":{},"sampleRounds":{},"qcStatus":"pending","qcNotes":"string","trackingCode":"string","notes":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/production/pos/{poId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"supplierName\":\"string\",\"supplierContact\":\"string\",\"freightMode\":\"sea\",\"status\":\"cancelled\",\"actualUnitFobCents\":{},\"actualToolingCents\":{},\"actualSamplesCents\":{},\"actualFreightCents\":{},\"actualDutyCents\":{},\"actualQcCents\":{},\"actualThreeplCents\":{},\"sampleRounds\":{},\"qcStatus\":\"pending\",\"qcNotes\":\"string\",\"trackingCode\":\"string\",\"notes\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateproductionpo](https://crossly.net/docs/ref-updateproductionpo). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
