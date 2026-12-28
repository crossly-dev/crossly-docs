<!-- Synced from https://crossly.net/docs/ref-createshowroom.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Add a showroom. The first is included; an extra one has a monthly fee and is added in the dashboard (402 world_payment_failed here).

> Read this page on crossly.net: **[crossly.net/docs/ref-createshowroom](https://crossly.net/docs/ref-createshowroom)**, the always-current version.

## Add a showroom. The first is included; an extra one has a monthly fee and is added in the dashboard (402 world_payment_failed here).

**`POST https://crossly.net/api/v1/showrooms`** — Add a showroom. The first is included; an extra one has a monthly fee and is added in the dashboard (402 world_payment_failed here).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `storefrontId` | query | string | no | Which store (else X-Storefront-Id, else your default store). |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `autoIncludeInventory` | boolean | no |  |
| `theme` | string | no |  |

```json
{
  "name": "string",
  "autoIncludeInventory": true,
  "theme": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.position` | number | yes | 0 = the primary. |
| `data.visibility` | string | yes | One of: `unlisted` \| `private` \| `public`. |
| `data.publicSlug` | string | no |  |
| `data.autoIncludeInventory` | boolean | yes |  |
| `data.pinnedCount` | number | yes | Pinned items (what is configured), not the automatic overflow. |
| `data.fixtureCount` | number | yes |  |
| `data.billing` | object | yes |  |
| `data.billing.status` | string | yes | One of: `active` \| `cancelled` \| `included` \| `past_due`. |
| `data.billing.rail` | string | no | One of: `cash` \| `cbx`. |
| `data.billing.monthlyCents` | number | yes |  |
| `data.billing.paidThrough` | string | no |  |
| `data.placements` | CreateShowroomPlacementResponseDataPlacements[] | yes |  |
| `data.placements.plotId` | string | yes |  |
| `data.placements.street` | string | yes | The street's slug. |
| `data.placements.number` | number | yes |  |
| `data.placements.label` | string | yes | "12 Main Street". |
| `data.placements.tenure` | string | yes | One of: `owned` \| `rented`. |
| `data.createdAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "name": "string",
    "position": 0,
    "visibility": "unlisted",
    "publicSlug": "string",
    "autoIncludeInventory": true,
    "pinnedCount": 0,
    "fixtureCount": 0,
    "billing": {
      "status": "active",
      "rail": "cash",
      "monthlyCents": 0,
      "paidThrough": "string"
    },
    "placements": [
      {
        "plotId": "string",
        "street": "string",
        "number": 0,
        "label": "string",
        "tenure": "owned"
      }
    ],
    "createdAt": "string"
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
curl -X POST "https://crossly.net/api/v1/showrooms" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","autoIncludeInventory":true,"theme":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/showrooms', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","autoIncludeInventory":true,"theme":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/showrooms",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "autoIncludeInventory": True, "theme": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/showrooms", strings.NewReader(`{"name":"string","autoIncludeInventory":true,"theme":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/showrooms');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","autoIncludeInventory":true,"theme":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/showrooms')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","autoIncludeInventory":true,"theme":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/showrooms"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"autoIncludeInventory\":true,\"theme\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createshowroom](https://crossly.net/docs/ref-createshowroom). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
