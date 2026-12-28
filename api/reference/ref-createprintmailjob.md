<!-- Synced from https://crossly.net/docs/ref-createprintmailjob.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Draft a printed lookbook mailing (beta): renders the print-ready PDF with bleed and estimates the cost from your per-piece price. Mails nothing until confirmed.

> Read this page on crossly.net: **[crossly.net/docs/ref-createprintmailjob](https://crossly.net/docs/ref-createprintmailjob)**, the always-current version.

## Draft a printed lookbook mailing (beta): renders the print-ready PDF with bleed and estimates the cost from your per-piece price. Mails nothing until confirmed.

**`POST https://crossly.net/api/v1/print-mail/jobs`** — Draft a printed lookbook mailing (beta): renders the print-ready PDF with bleed and estimates the cost from your per-piece price. Mails nothing until confirmed.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `collectionId` | string | yes |  |
| `credentialId` | string | yes |  |
| `format` | string | yes | One of: `postcard_4x6` \| `postcard_6x9` \| `postcard_6x11` \| `booklet_8x5`. |
| `handles` | string[] | no |  |
| `addresses` | object[] | no |  |
| `attestAddresses` | boolean | no |  |

```json
{
  "collectionId": "string",
  "credentialId": "string",
  "format": "postcard_4x6",
  "handles": [
    "string"
  ],
  "addresses": [
    {}
  ],
  "attestAddresses": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.job` | object | yes |  |
| `data.job.id` | string | yes |  |
| `data.job.sellerUserId` | string | yes |  |
| `data.job.collectionId` | string | yes |  |
| `data.job.designVersion` | number | yes |  |
| `data.job.credentialId` | string | no |  |
| `data.job.provider` | string | yes |  |
| `data.job.mode` | string | yes |  |
| `data.job.format` | string | yes |  |
| `data.job.recipientCount` | number | yes |  |
| `data.job.pdfUrl` | string | no |  |
| `data.job.estimateCents` | number | no |  |
| `data.job.estimateBasis` | string | no |  |
| `data.job.status` | string | yes |  |
| `data.job.confirmedAt` | string | no |  |
| `data.job.confirmedByUserId` | string | no |  |
| `data.job.error` | string | no |  |
| `data.job.createdAt` | string | yes |  |
| `data.job.updatedAt` | string | yes |  |
| `data.estimate` | object | yes |  |
| `data.estimate.pieces` | number | yes |  |
| `data.estimate.perPieceCents` | number | no |  |
| `data.estimate.totalCents` | number | no |  |
| `data.estimate.basis` | string | yes |  |
| `data.estimate.providerQuote` | boolean | yes |  |
| `data.warnings` | string[] | yes |  |
| `data.skipped` | CreatePrintMailJobResponseDataSkipped[] | yes |  |
| `data.skipped.handle` | string | yes |  |
| `data.skipped.reason` | string | yes |  |

```json
{
  "data": {
    "job": {
      "id": "string",
      "sellerUserId": "string",
      "collectionId": "string",
      "designVersion": 0,
      "credentialId": "string",
      "provider": "string",
      "mode": "string",
      "format": "string",
      "recipientCount": 0,
      "pdfUrl": "string",
      "estimateCents": 0,
      "estimateBasis": "string",
      "status": "string",
      "confirmedAt": "2024-01-01T00:00:00Z",
      "confirmedByUserId": "string",
      "error": "string",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z"
    },
    "estimate": {
      "pieces": 0,
      "perPieceCents": 0,
      "totalCents": 0,
      "basis": "string",
      "providerQuote": true
    },
    "warnings": [
      "string"
    ],
    "skipped": [
      {
        "handle": "string",
        "reason": "string"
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
curl -X POST "https://crossly.net/api/v1/print-mail/jobs" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"collectionId":"string","credentialId":"string","format":"postcard_4x6","handles":["string"],"addresses":[{}],"attestAddresses":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/print-mail/jobs', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"collectionId":"string","credentialId":"string","format":"postcard_4x6","handles":["string"],"addresses":[{}],"attestAddresses":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/print-mail/jobs",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"collectionId": "string", "credentialId": "string", "format": "postcard_4x6", "handles": ["string"], "addresses": [{}], "attestAddresses": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/print-mail/jobs", strings.NewReader(`{"collectionId":"string","credentialId":"string","format":"postcard_4x6","handles":["string"],"addresses":[{}],"attestAddresses":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/print-mail/jobs');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"collectionId":"string","credentialId":"string","format":"postcard_4x6","handles":["string"],"addresses":[{}],"attestAddresses":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/print-mail/jobs')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"collectionId":"string","credentialId":"string","format":"postcard_4x6","handles":["string"],"addresses":[{}],"attestAddresses":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/print-mail/jobs"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"collectionId\":\"string\",\"credentialId\":\"string\",\"format\":\"postcard_4x6\",\"handles\":[\"string\"],\"addresses\":[{}],\"attestAddresses\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createprintmailjob](https://crossly.net/docs/ref-createprintmailjob). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
