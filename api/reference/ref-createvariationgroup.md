<!-- Synced from https://crossly.net/docs/ref-createvariationgroup.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Group listings you already have: a variation (one product, an axis such as Size) or a purchase-rule group ("buy any 3").

> Read this page on crossly.net: **[crossly.net/docs/ref-createvariationgroup](https://crossly.net/docs/ref-createvariationgroup)**, the always-current version.

## Group listings you already have: a variation (one product, an axis such as Size) or a purchase-rule group ("buy any 3").

**`POST https://crossly.net/api/v1/variation-groups`** — Group listings you already have: a variation (one product, an axis such as Size) or a purchase-rule group ("buy any 3").

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `members` | CreateVariationGroupRequestMembers[] | yes |  |
| `members.listingId` | string | yes |  |
| `members.axisValue` | string | no |  |
| `members.options` | object | no |  |
| `kind` | string | no | One of: `variation` \| `group`. |
| `title` | string | no |  |
| `axisName` | string | no |  |
| `axes` | CreateVariationGroupGenerateMatrixRequestAxes[] | no | Up to three axes (Size × Color) instead of axisName; each member then sends `options` ({ Size: 'M', Color: 'Black' }). |
| `axes.name` | string | yes |  |
| `axes.values` | string[] | yes |  |
| `rule` | object | no |  |
| `rule.minQty` | number | no |  |
| `rule.minSpendCents` | number | no |  |
| `rule.note` | string | no |  |
| `rule.allowPairWithAnyItem` | boolean | no |  |

```json
{
  "members": [
    {
      "listingId": "string",
      "axisValue": "string",
      "options": {}
    }
  ],
  "kind": "variation",
  "title": "string",
  "axisName": "string",
  "axes": [
    {
      "name": "string",
      "values": [
        "string"
      ]
    }
  ],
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

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.members` | CreateVariationGroupResponseDataMembers[] | yes |  |
| `data.members.listingId` | string | yes |  |
| `data.members.axisValue` | string | no |  |
| `data.members.options` | object | no | The member's value on every axis of a multi-axis group; null on a single-axis member. |
| `data.members.sortKey` | number | yes |  |
| `data.members.title` | string | no |  |
| `data.members.price` | string | no |  |
| `data.members.images` | string[] | no |  |
| `data.members.status` | string | yes |  |
| `data.members.sku` | string | no |  |
| `data.members.quantityAvailable` | number | yes |  |
| `data.rollup` | object | yes |  |
| `data.rollup.memberCount` | number | yes |  |
| `data.rollup.fromPriceCents` | number | no |  |
| `data.rollup.status` | string | yes |  |
| `data.rollup.availableUnits` | number | yes |  |
| `data.rollup.needsAttention` | number | yes |  |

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
curl -X POST "https://crossly.net/api/v1/variation-groups" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"members":[{"listingId":"string","axisValue":"string","options":{}}],"kind":"variation","title":"string","axisName":"string","axes":[{"name":"string","values":["string"]}],"rule":{"minQty":0,"minSpendCents":0,"note":"string","allowPairWithAnyItem":true}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/variation-groups', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"members":[{"listingId":"string","axisValue":"string","options":{}}],"kind":"variation","title":"string","axisName":"string","axes":[{"name":"string","values":["string"]}],"rule":{"minQty":0,"minSpendCents":0,"note":"string","allowPairWithAnyItem":true}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/variation-groups",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"members": [{"listingId": "string", "axisValue": "string", "options": {}}], "kind": "variation", "title": "string", "axisName": "string", "axes": [{"name": "string", "values": ["string"]}], "rule": {"minQty": 0, "minSpendCents": 0, "note": "string", "allowPairWithAnyItem": True}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/variation-groups", strings.NewReader(`{"members":[{"listingId":"string","axisValue":"string","options":{}}],"kind":"variation","title":"string","axisName":"string","axes":[{"name":"string","values":["string"]}],"rule":{"minQty":0,"minSpendCents":0,"note":"string","allowPairWithAnyItem":true}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/variation-groups');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"members":[{"listingId":"string","axisValue":"string","options":{}}],"kind":"variation","title":"string","axisName":"string","axes":[{"name":"string","values":["string"]}],"rule":{"minQty":0,"minSpendCents":0,"note":"string","allowPairWithAnyItem":true}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/variation-groups')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"members":[{"listingId":"string","axisValue":"string","options":{}}],"kind":"variation","title":"string","axisName":"string","axes":[{"name":"string","values":["string"]}],"rule":{"minQty":0,"minSpendCents":0,"note":"string","allowPairWithAnyItem":true}}'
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
    .uri(URI.create("https://crossly.net/api/v1/variation-groups"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"members\":[{\"listingId\":\"string\",\"axisValue\":\"string\",\"options\":{}}],\"kind\":\"variation\",\"title\":\"string\",\"axisName\":\"string\",\"axes\":[{\"name\":\"string\",\"values\":[\"string\"]}],\"rule\":{\"minQty\":0,\"minSpendCents\":0,\"note\":\"string\",\"allowPairWithAnyItem\":true}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvariationgroup](https://crossly.net/docs/ref-createvariationgroup). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
