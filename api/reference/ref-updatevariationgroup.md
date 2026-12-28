<!-- Synced from https://crossly.net/docs/ref-updatevariationgroup.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Retitle a group, rename its axis, or change a group's purchase rule (written into every member's description).

> Read this page on crossly.net: **[crossly.net/docs/ref-updatevariationgroup](https://crossly.net/docs/ref-updatevariationgroup)**, the always-current version.

## Retitle a group, rename its axis, or change a group's purchase rule (written into every member's description).

**`PATCH https://crossly.net/api/v1/variation-groups/{id}`** — Retitle a group, rename its axis, or change a group's purchase rule (written into every member's description).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | string | no |  |
| `axisName` | string | no |  |
| `rule` | object | no |  |
| `rule.minQty` | number | no |  |
| `rule.minSpendCents` | number | no |  |
| `rule.note` | string | no |  |
| `rule.allowPairWithAnyItem` | boolean | no |  |

```json
{
  "title": "string",
  "axisName": "string",
  "rule": {
    "minQty": 0,
    "minSpendCents": 0,
    "note": "string",
    "allowPairWithAnyItem": true
  }
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/variation-groups`.

```json
{
  "data": {
    "id": "string",
    "members": [
      {
        "listingId": "string",
        "axisValue": "string",
        "options": {},
        "sortKey": 0,
        "title": "string",
        "price": "string",
        "images": [
          "string"
        ],
        "status": "string",
        "sku": "string",
        "quantityAvailable": 0
      }
    ],
    "rollup": {
      "memberCount": 0,
      "fromPriceCents": 0,
      "status": "string",
      "availableUnits": 0,
      "needsAttention": 0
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
curl -X PATCH "https://crossly.net/api/v1/variation-groups/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"title":"string","axisName":"string","rule":{"minQty":0,"minSpendCents":0,"note":"string","allowPairWithAnyItem":true}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/variation-groups/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"title":"string","axisName":"string","rule":{"minQty":0,"minSpendCents":0,"note":"string","allowPairWithAnyItem":true}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/variation-groups/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"title": "string", "axisName": "string", "rule": {"minQty": 0, "minSpendCents": 0, "note": "string", "allowPairWithAnyItem": True}},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/variation-groups/{id}", strings.NewReader(`{"title":"string","axisName":"string","rule":{"minQty":0,"minSpendCents":0,"note":"string","allowPairWithAnyItem":true}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/variation-groups/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"title":"string","axisName":"string","rule":{"minQty":0,"minSpendCents":0,"note":"string","allowPairWithAnyItem":true}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/variation-groups/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"title":"string","axisName":"string","rule":{"minQty":0,"minSpendCents":0,"note":"string","allowPairWithAnyItem":true}}'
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
    .uri(URI.create("https://crossly.net/api/v1/variation-groups/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"title\":\"string\",\"axisName\":\"string\",\"rule\":{\"minQty\":0,\"minSpendCents\":0,\"note\":\"string\",\"allowPairWithAnyItem\":true}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatevariationgroup](https://crossly.net/docs/ref-updatevariationgroup). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
