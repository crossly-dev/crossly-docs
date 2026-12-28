<!-- Synced from https://crossly.net/docs/ref-createlocation.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create an inventory location.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlocation](https://crossly.net/docs/ref-createlocation)**, the always-current version.

## Create an inventory location.

**`POST https://crossly.net/api/v1/locations`** — Create an inventory location.

`code` is what is printed on the shelf (A-3), unique among its live siblings (409 `location_code_taken`). `parentId` nests it (null = a root); `kind` defaults to one level below its parent (warehouse › zone › shelf › bin). `capacity` = units it holds at most. Trees nest at most 6 deep.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `code` | string | yes |  |
| `parentId` | string | no | The location it sits in; omitted or null = a root. |
| `kind` | string | no | One of: `bin` \| `warehouse` \| `zone` \| `shelf`. |
| `name` | string | no |  |
| `capacity` | number | no |  |
| `sortOrder` | number | no | Omitted = after its last sibling. |

```json
{
  "code": "string",
  "parentId": "string",
  "kind": "bin",
  "name": "string",
  "capacity": 0,
  "sortOrder": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.storeId` | string | no |  |
| `data.parentId` | string | no |  |
| `data.kind` | string | yes | One of: `bin` \| `warehouse` \| `zone` \| `shelf`. |
| `data.code` | string | yes |  |
| `data.name` | string | no |  |
| `data.capacity` | number | no | Units it holds at most; null = no limit set. |
| `data.sortOrder` | number | yes |  |
| `data.archivedAt` | string | no |  |
| `data.itemCount` | number | yes | Items whose location this is. |
| `data.unitCount` | number | yes | Identified units placed here. |
| `data.used` | number | yes | Units here: the items' possession, plus placed units of items that live elsewhere. |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "storeId": "string",
    "parentId": "string",
    "kind": "bin",
    "code": "string",
    "name": "string",
    "capacity": 0,
    "sortOrder": 0,
    "archivedAt": "string",
    "itemCount": 0,
    "unitCount": 0,
    "used": 0,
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
curl -X POST "https://crossly.net/api/v1/locations" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"code":"string","parentId":"string","kind":"bin","name":"string","capacity":0,"sortOrder":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/locations', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"code":"string","parentId":"string","kind":"bin","name":"string","capacity":0,"sortOrder":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/locations",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"code": "string", "parentId": "string", "kind": "bin", "name": "string", "capacity": 0, "sortOrder": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/locations", strings.NewReader(`{"code":"string","parentId":"string","kind":"bin","name":"string","capacity":0,"sortOrder":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/locations');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"code":"string","parentId":"string","kind":"bin","name":"string","capacity":0,"sortOrder":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/locations')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"code":"string","parentId":"string","kind":"bin","name":"string","capacity":0,"sortOrder":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/locations"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"code\":\"string\",\"parentId\":\"string\",\"kind\":\"bin\",\"name\":\"string\",\"capacity\":0,\"sortOrder\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlocation](https://crossly.net/docs/ref-createlocation). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
