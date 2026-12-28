<!-- Synced from https://crossly.net/docs/ref-createproductioncandidatepo.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Ops: open a purchase order for a candidate. Admin PAT only.

> Read this page on crossly.net: **[crossly.net/docs/ref-createproductioncandidatepo](https://crossly.net/docs/ref-createproductioncandidatepo)**, the always-current version.

## Ops: open a purchase order for a candidate. Admin PAT only.

**`POST https://crossly.net/api/v1/production/candidates/{id}/po`** — Ops: open a purchase order for a candidate. Admin PAT only.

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
| `po` | object | yes |  |
| `po.status` | string | yes |  |
| `po.id` | string | yes |  |
| `po.createdAt` | string | yes |  |
| `po.updatedAt` | string | yes |  |
| `po.notes` | string | no |  |
| `po.supplierName` | string | no |  |
| `po.trackingCode` | string | no |  |
| `po.merchantId` | string | yes |  |
| `po.candidateId` | string | yes |  |
| `po.supplierContact` | string | no |  |
| `po.freightMode` | string | no |  |
| `po.estimateLandedCents` | number | no |  |
| `po.actualUnitFobCents` | number | no |  |
| `po.actualToolingCents` | number | no |  |
| `po.actualSamplesCents` | number | no |  |
| `po.actualFreightCents` | number | no |  |
| `po.actualDutyCents` | number | no |  |
| `po.actualQcCents` | number | no |  |
| `po.actualThreeplCents` | number | no |  |
| `po.actualLandedCents` | number | no |  |
| `po.sampleRounds` | number | yes |  |
| `po.qcStatus` | string | no |  |
| `po.qcNotes` | string | no |  |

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
curl -X POST "https://crossly.net/api/v1/production/candidates/{id}/po" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/production/candidates/{id}/po', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/production/candidates/{id}/po",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/production/candidates/{id}/po", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/production/candidates/{id}/po');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/production/candidates/{id}/po')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/production/candidates/{id}/po"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createproductioncandidatepo](https://crossly.net/docs/ref-createproductioncandidatepo). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
