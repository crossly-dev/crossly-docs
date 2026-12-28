<!-- Synced from https://crossly.net/docs/ref-getvariationgroup.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# GET /v1/variation-groups/{id}

> Read this page on crossly.net: **[crossly.net/docs/ref-getvariationgroup](https://crossly.net/docs/ref-getvariationgroup)**, the always-current version.

## GET /v1/variation-groups/{id}

**`GET https://crossly.net/api/v1/variation-groups/{id}`**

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
| `members` | CreateVariationGroupResponseDataMembers[] | yes |  |
| `members.listingId` | string | yes |  |
| `members.axisValue` | string | no |  |
| `members.options` | object | no | The member's value on every axis of a multi-axis group; null on a single-axis member. |
| `members.sortKey` | number | yes |  |
| `members.title` | string | no |  |
| `members.price` | string | no |  |
| `members.images` | string[] | no |  |
| `members.status` | string | yes |  |
| `members.sku` | string | no |  |
| `members.quantityAvailable` | number | yes |  |
| `rollup` | object | yes |  |
| `rollup.memberCount` | number | yes |  |
| `rollup.fromPriceCents` | number | no |  |
| `rollup.status` | string | yes |  |
| `rollup.availableUnits` | number | yes |  |
| `rollup.needsAttention` | number | yes |  |
| `id` | string | yes |  |
| `title` | string | no |  |
| `kind` | string | no | One of: `bundle` \| `variation` \| `group`. |

```json
{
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
  },
  "id": "string",
  "title": "string",
  "kind": "bundle"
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
curl -X GET "https://crossly.net/api/v1/variation-groups/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/variation-groups/{id}', {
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
    "https://crossly.net/api/v1/variation-groups/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/variation-groups/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/variation-groups/{id}');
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

uri = URI('https://crossly.net/api/v1/variation-groups/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/variation-groups/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvariationgroup](https://crossly.net/docs/ref-getvariationgroup). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
