<!-- Synced from https://crossly.net/docs/ref-createtoolboxassetuse.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Get the asset's nodes stamped with its id for a place you can edit; insert:true also inserts them into the place's live session. Paid assets need the experience owner's licence.

> Read this page on crossly.net: **[crossly.net/docs/ref-createtoolboxassetuse](https://crossly.net/docs/ref-createtoolboxassetuse)**, the always-current version.

## Get the asset's nodes stamped with its id for a place you can edit; insert:true also inserts them into the place's live session. Paid assets need the experience owner's licence.

**`POST https://crossly.net/api/v1/toolbox/assets/{assetId}/use`** — Get the asset's nodes stamped with its id for a place you can edit; insert:true also inserts them into the place's live session. Paid assets need the experience owner's licence.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `assetId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `experienceId` | string | yes |  |
| `placeId` | string | yes |  |
| `parentId` | string | no |  |
| `insert` | boolean | no |  |

```json
{
  "experienceId": "string",
  "placeId": "string",
  "parentId": "string",
  "insert": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.nodes` | CreateToolboxAssetUseResponseDataNodes[] | yes |  |
| `data.nodes.class` | string | yes |  |
| `data.nodes.name` | string | no |  |
| `data.nodes.props` | object | no |  |
| `data.nodes.attributes` | object | no |  |
| `data.nodes.tags` | string[] | no |  |
| `data.nodes.children` | object[] | no |  |
| `data.version` | number | yes |  |
| `data.credits` | CreateToolboxAssetUseResponseDataCredits[] | yes |  |
| `data.credits.assetId` | string | yes |  |
| `data.credits.versionNumber` | number | no |  |
| `data.credits.authorUserId` | string | yes |  |
| `data.credits.name` | string | yes |  |
| `data.credits.priceCents` | number | yes |  |
| `data.inserted` | object | no |  |
| `data.inserted.seq` | number | yes |  |
| `data.inserted.rootIds` | string[] | yes |  |

```json
{
  "data": {
    "nodes": [
      {
        "class": "string",
        "name": "string",
        "props": {},
        "attributes": {},
        "tags": [
          "string"
        ],
        "children": [
          {}
        ]
      }
    ],
    "version": 0,
    "credits": [
      {
        "assetId": "string",
        "versionNumber": 0,
        "authorUserId": "string",
        "name": "string",
        "priceCents": 0
      }
    ],
    "inserted": {
      "seq": 0,
      "rootIds": [
        "string"
      ]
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
curl -X POST "https://crossly.net/api/v1/toolbox/assets/{assetId}/use" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"experienceId":"string","placeId":"string","parentId":"string","insert":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/toolbox/assets/{assetId}/use', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"experienceId":"string","placeId":"string","parentId":"string","insert":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/toolbox/assets/{assetId}/use",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"experienceId": "string", "placeId": "string", "parentId": "string", "insert": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/toolbox/assets/{assetId}/use", strings.NewReader(`{"experienceId":"string","placeId":"string","parentId":"string","insert":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/toolbox/assets/{assetId}/use');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"experienceId":"string","placeId":"string","parentId":"string","insert":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/toolbox/assets/{assetId}/use')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"experienceId":"string","placeId":"string","parentId":"string","insert":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/toolbox/assets/{assetId}/use"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"experienceId\":\"string\",\"placeId\":\"string\",\"parentId\":\"string\",\"insert\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createtoolboxassetuse](https://crossly.net/docs/ref-createtoolboxassetuse). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
