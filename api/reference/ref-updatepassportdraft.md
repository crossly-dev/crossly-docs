<!-- Synced from https://crossly.net/docs/ref-updatepassportdraft.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Move a draft to a step, pick its label template, add items or remove draft passports.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatepassportdraft](https://crossly.net/docs/ref-updatepassportdraft)**, the always-current version.

## Move a draft to a step, pick its label template, add items or remove draft passports.

**`PATCH https://crossly.net/api/v1/passports/drafts/{id}`** — Move a draft to a step, pick its label template, add items or remove draft passports.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `step` | string | no | One of: `items` \| `details` \| `review` \| `capture` \| `attach`. |
| `template` | string | no |  |
| `addItemIds` | string[] | no |  |
| `removePassportIds` | string[] | no |  |

```json
{
  "step": "items",
  "template": "string",
  "addItemIds": [
    "string"
  ],
  "removePassportIds": [
    "string"
  ]
}
```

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
curl -X PATCH "https://crossly.net/api/v1/passports/drafts/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"step":"items","template":"string","addItemIds":["string"],"removePassportIds":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/passports/drafts/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"step":"items","template":"string","addItemIds":["string"],"removePassportIds":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/passports/drafts/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"step": "items", "template": "string", "addItemIds": ["string"], "removePassportIds": ["string"]},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/passports/drafts/{id}", strings.NewReader(`{"step":"items","template":"string","addItemIds":["string"],"removePassportIds":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/passports/drafts/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"step":"items","template":"string","addItemIds":["string"],"removePassportIds":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/passports/drafts/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"step":"items","template":"string","addItemIds":["string"],"removePassportIds":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/passports/drafts/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"step\":\"items\",\"template\":\"string\",\"addItemIds\":[\"string\"],\"removePassportIds\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatepassportdraft](https://crossly.net/docs/ref-updatepassportdraft). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
