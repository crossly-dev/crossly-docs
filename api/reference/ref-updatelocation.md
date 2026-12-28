<!-- Synced from https://crossly.net/docs/ref-updatelocation.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change an inventory location.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatelocation](https://crossly.net/docs/ref-updatelocation)**, the always-current version.

## Change an inventory location.

**`PATCH https://crossly.net/api/v1/locations/{id}`** — Change an inventory location.

Any of `code`, `name`, `kind`, `capacity` (null = no limit), `parentId` (null = top level; never inside itself or another store) and `sortOrder`. A new code is written onto every item there (their storage bin) at once.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `parentId` | string | no |  |
| `kind` | string | no | One of: `bin` \| `warehouse` \| `zone` \| `shelf`. |
| `code` | string | no |  |
| `name` | string | no |  |
| `capacity` | number | no |  |
| `sortOrder` | number | no |  |

```json
{
  "parentId": "string",
  "kind": "bin",
  "code": "string",
  "name": "string",
  "capacity": 0,
  "sortOrder": 0
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/locations`.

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
curl -X PATCH "https://crossly.net/api/v1/locations/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"parentId":"string","kind":"bin","code":"string","name":"string","capacity":0,"sortOrder":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/locations/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"parentId":"string","kind":"bin","code":"string","name":"string","capacity":0,"sortOrder":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/locations/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"parentId": "string", "kind": "bin", "code": "string", "name": "string", "capacity": 0, "sortOrder": 0},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/locations/{id}", strings.NewReader(`{"parentId":"string","kind":"bin","code":"string","name":"string","capacity":0,"sortOrder":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/locations/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"parentId":"string","kind":"bin","code":"string","name":"string","capacity":0,"sortOrder":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/locations/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"parentId":"string","kind":"bin","code":"string","name":"string","capacity":0,"sortOrder":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/locations/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"parentId\":\"string\",\"kind\":\"bin\",\"code\":\"string\",\"name\":\"string\",\"capacity\":0,\"sortOrder\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatelocation](https://crossly.net/docs/ref-updatelocation). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
