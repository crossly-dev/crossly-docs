<!-- Synced from https://crossly.net/docs/ref-updaterepricingassignment.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change a repricing assignment (any field; a new strategy starts from the params sent with it), or pause / resume it with enabled.

> Read this page on crossly.net: **[crossly.net/docs/ref-updaterepricingassignment](https://crossly.net/docs/ref-updaterepricingassignment)**, the always-current version.

## Change a repricing assignment (any field; a new strategy starts from the params sent with it), or pause / resume it with enabled.

**`PATCH https://crossly.net/api/v1/repricing/assignments/{id}`** — Change a repricing assignment (any field; a new strategy starts from the params sent with it), or pause / resume it with enabled.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | no |  |
| `scope` | object | no |  |
| `scope.kind` | string | yes |  |
| `scope.listingIds` | string[] | no |  |
| `scope.category` | string | no |  |
| `scope.savedViewId` | string | no |  |
| `strategy` | string | no | One of: `undercut_lowest` \| `match_market` \| `scheduled_decay` \| `raise_back` \| `sold_median`. |
| `params` | object | no |  |
| `floorCents` | number | no |  |
| `breakEvenFloor` | boolean | no |  |
| `approvalMode` | string | no | One of: `auto` \| `ask`. |
| `checkEveryHours` | number | no |  |
| `enabled` | boolean | no |  |

```json
{
  "name": "string",
  "scope": {
    "kind": "string",
    "listingIds": [
      "string"
    ],
    "category": "string",
    "savedViewId": "string"
  },
  "strategy": "undercut_lowest",
  "params": {},
  "floorCents": 0,
  "breakEvenFloor": true,
  "approvalMode": "auto",
  "checkEveryHours": 0,
  "enabled": true
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/repricing/assignments`.

```json
{
  "data": {
    "id": "string",
    "name": "string",
    "scope": {
      "kind": "string",
      "listingIds": [
        "string"
      ],
      "category": "string",
      "savedViewId": "string",
      "name": "string",
      "filters": {
        "search": "string",
        "platforms": [
          "string"
        ],
        "notOnPlatforms": [
          "string"
        ],
        "labelsAny": [
          "string"
        ],
        "tagsAny": [
          "string"
        ],
        "productSetId": "string"
      }
    },
    "scopeLabel": "string",
    "strategy": "string",
    "strategyLabel": "string",
    "params": {},
    "floorCents": 0,
    "breakEvenFloor": true,
    "approvalMode": "auto",
    "checkEveryHours": 0,
    "enabled": true,
    "workflowId": "string",
    "lastRunAt": "string",
    "nextCheckAt": "string",
    "lastMove": {
      "eventId": "string",
      "listingId": "string",
      "platform": "string",
      "oldPriceCents": 0,
      "newPriceCents": 0,
      "at": "string"
    },
    "waiting": 0,
    "createdAt": "string",
    "updatedAt": "string"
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
curl -X PATCH "https://crossly.net/api/v1/repricing/assignments/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","scope":{"kind":"string","listingIds":["string"],"category":"string","savedViewId":"string"},"strategy":"undercut_lowest","params":{},"floorCents":0,"breakEvenFloor":true,"approvalMode":"auto","checkEveryHours":0,"enabled":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/repricing/assignments/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","scope":{"kind":"string","listingIds":["string"],"category":"string","savedViewId":"string"},"strategy":"undercut_lowest","params":{},"floorCents":0,"breakEvenFloor":true,"approvalMode":"auto","checkEveryHours":0,"enabled":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/repricing/assignments/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "scope": {"kind": "string", "listingIds": ["string"], "category": "string", "savedViewId": "string"}, "strategy": "undercut_lowest", "params": {}, "floorCents": 0, "breakEvenFloor": True, "approvalMode": "auto", "checkEveryHours": 0, "enabled": True},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/repricing/assignments/{id}", strings.NewReader(`{"name":"string","scope":{"kind":"string","listingIds":["string"],"category":"string","savedViewId":"string"},"strategy":"undercut_lowest","params":{},"floorCents":0,"breakEvenFloor":true,"approvalMode":"auto","checkEveryHours":0,"enabled":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/repricing/assignments/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","scope":{"kind":"string","listingIds":["string"],"category":"string","savedViewId":"string"},"strategy":"undercut_lowest","params":{},"floorCents":0,"breakEvenFloor":true,"approvalMode":"auto","checkEveryHours":0,"enabled":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/repricing/assignments/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","scope":{"kind":"string","listingIds":["string"],"category":"string","savedViewId":"string"},"strategy":"undercut_lowest","params":{},"floorCents":0,"breakEvenFloor":true,"approvalMode":"auto","checkEveryHours":0,"enabled":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/repricing/assignments/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"name\":\"string\",\"scope\":{\"kind\":\"string\",\"listingIds\":[\"string\"],\"category\":\"string\",\"savedViewId\":\"string\"},\"strategy\":\"undercut_lowest\",\"params\":{},\"floorCents\":0,\"breakEvenFloor\":true,\"approvalMode\":\"auto\",\"checkEveryHours\":0,\"enabled\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updaterepricingassignment](https://crossly.net/docs/ref-updaterepricingassignment). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
