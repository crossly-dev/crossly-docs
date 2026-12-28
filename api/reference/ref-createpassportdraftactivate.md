<!-- Synced from https://crossly.net/docs/ref-createpassportdraftactivate.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Activate every passport of a draft: their pages open for anyone who scans the tag or QR. Closes the draft’s capture link.

> Read this page on crossly.net: **[crossly.net/docs/ref-createpassportdraftactivate](https://crossly.net/docs/ref-createpassportdraftactivate)**, the always-current version.

## Activate every passport of a draft: their pages open for anyone who scans the tag or QR. Closes the draft’s capture link.

**`POST https://crossly.net/api/v1/passports/drafts/{id}/activate`** — Activate every passport of a draft: their pages open for anyone who scans the tag or QR. Closes the draft’s capture link.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/passports/drafts`.

```json
{
  "data": {
    "id": "string",
    "step": "items",
    "template": "string",
    "activatedAt": "string",
    "createdAt": "string",
    "passports": [
      {
        "id": "string",
        "code": "string",
        "url": "string",
        "nfcUrl": "string",
        "qrUrl": "string",
        "platformListingId": "string",
        "inventoryItemId": "string",
        "inventoryUnitId": "string",
        "draftId": "string",
        "status": "string",
        "custody": "string",
        "title": "string",
        "imageUrl": "string",
        "photos": [
          "string"
        ],
        "details": {},
        "grading": {
          "graderSlug": "string",
          "grade": "string",
          "certNumber": "string",
          "verifiedAt": "string"
        },
        "tagUid": "string",
        "tagLocked": true,
        "tagWrittenAt": "string",
        "nfcScans": 0,
        "qrScans": 0,
        "lastScannedAt": "string",
        "printCount": 0,
        "lastPrintedAt": "string",
        "claimedAt": "string",
        "activatedAt": "string",
        "createdAt": "string"
      }
    ],
    "skipped": [
      {
        "id": "string",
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
curl -X POST "https://crossly.net/api/v1/passports/drafts/{id}/activate" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/passports/drafts/{id}/activate', {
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
    "https://crossly.net/api/v1/passports/drafts/{id}/activate",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/passports/drafts/{id}/activate", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/passports/drafts/{id}/activate');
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

uri = URI('https://crossly.net/api/v1/passports/drafts/{id}/activate')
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
    .uri(URI.create("https://crossly.net/api/v1/passports/drafts/{id}/activate"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createpassportdraftactivate](https://crossly.net/docs/ref-createpassportdraftactivate). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
