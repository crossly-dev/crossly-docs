<!-- Synced from https://crossly.net/shop/docs/ref-getbuyerpassport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What a product passport tag opens: the item, the verify verdict (registered, tag bound, tag matches with ?uid=, authenticated, graded, in its owner’s hands), how many owners and since when — never who or for how much.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyerpassport](https://crossly.net/shop/docs/ref-getbuyerpassport)**, the always-current version.

## What a product passport tag opens: the item, the verify verdict (registered, tag bound, tag matches with ?uid=, authenticated, graded, in its owner’s hands), how many owners and since when — never who or for how much.

**`GET https://crossly.net/api/v1/buyer/passports/{code}`** — What a product passport tag opens: the item, the verify verdict (registered, tag bound, tag matches with ?uid=, authenticated, graded, in its owner’s hands), how many owners and since when — never who or for how much.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `code` | path | string | yes |  |
| `uid` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.code` | string | yes |  |
| `data.url` | string | yes |  |
| `data.status` | string | yes |  |
| `data.item` | object | yes |  |
| `data.item.title` | string | no |  |
| `data.item.brand` | string | no |  |
| `data.item.imageUrl` | string | no |  |
| `data.item.photos` | string[] | yes |  |
| `data.item.condition` | string | no |  |
| `data.details` | object | yes |  |
| `data.details.maker` | string | no |  |
| `data.details.year` | string | no |  |
| `data.details.materials` | string | no |  |
| `data.details.serialLast4` | string | no |  |
| `data.authenticated` | object | no |  |
| `data.authenticated.certificateUrl` | string | no |  |
| `data.authenticated.at` | string | no |  |
| `data.grading` | object | no |  |
| `data.grading.grader` | string | yes |  |
| `data.grading.grade` | string | yes |  |
| `data.grading.certNumber` | string | no |  |
| `data.custody` | string | yes |  |
| `data.owners` | number | yes |  |
| `data.history` | GetBuyerPassportResponseDataHistory[] | yes |  |
| `data.history.since` | string | yes |  |
| `data.timeline` | GetBuyerPassportResponseDataTimeline[] | yes |  |
| `data.timeline.kind` | string | yes |  |
| `data.timeline.at` | string | yes |  |
| `data.timeline.channel` | string | no |  |
| `data.holder` | object | yes |  |
| `data.holder.kind` | string | yes |  |
| `data.holder.since` | string | no |  |
| `data.holder.channel` | string | no |  |
| `data.inOwnersHands` | boolean | yes |  |
| `data.youOwnIt` | boolean | yes |  |
| `data.claimableWithCode` | boolean | yes |  |
| `data.registeredAt` | string | yes |  |
| `data.hasNfcTag` | boolean | yes |  |
| `data.verdict` | object | yes |  |
| `data.verdict.state` | string | yes | One of: `verified` \| `revoked` \| `unbound` \| `tag_mismatch`. |
| `data.verdict.checks` | GetBuyerPassportResponseDataVerdictChecks[] | yes |  |

```json
{
  "data": {
    "code": "string",
    "url": "string",
    "status": "string",
    "item": {
      "title": "string",
      "brand": "string",
      "imageUrl": "string",
      "photos": [
        "string"
      ],
      "condition": "string"
    },
    "details": {
      "maker": "string",
      "year": "string",
      "materials": "string",
      "serialLast4": "string"
    },
    "authenticated": {
      "certificateUrl": "string",
      "at": "string"
    },
    "grading": {
      "grader": "string",
      "grade": "string",
      "certNumber": "string"
    },
    "custody": "string",
    "owners": 0,
    "history": [
      {
        "since": "string"
      }
    ],
    "timeline": [
      {
        "kind": "string",
        "at": "string",
        "channel": "string"
      }
    ],
    "holder": {
      "kind": "string",
      "since": "string",
      "channel": "string"
    },
    "inOwnersHands": true,
    "youOwnIt": true,
    "claimableWithCode": true,
    "registeredAt": "string",
    "hasNfcTag": true,
    "verdict": {
      "state": "verified",
      "checks": [
        {
          "id": "string",
          "ok": true
        }
      ]
    }
  }
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X GET "https://crossly.net/api/v1/buyer/passports/{code}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/passports/{code}', {
  method: 'GET',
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
    "GET",
    "https://crossly.net/api/v1/buyer/passports/{code}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/passports/{code}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/passports/{code}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'GET');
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

uri = URI('https://crossly.net/api/v1/buyer/passports/{code}')
req = Net::HTTP::Get.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/passports/{code}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyerpassport](https://crossly.net/shop/docs/ref-getbuyerpassport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
