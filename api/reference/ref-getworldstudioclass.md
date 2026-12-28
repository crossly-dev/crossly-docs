<!-- Synced from https://crossly.net/docs/ref-getworldstudioclass.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The engine's class table: insertable classes, services, and for ?name= one class with every property, its type, default and the exact JSON a place (and a studio edit) takes.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldstudioclass](https://crossly.net/docs/ref-getworldstudioclass)**, the always-current version.

## The engine's class table: insertable classes, services, and for ?name= one class with every property, its type, default and the exact JSON a place (and a studio edit) takes.

**`GET https://crossly.net/api/v1/worlds/studio/classes`** — The engine's class table: insertable classes, services, and for ?name= one class with every property, its type, default and the exact JSON a place (and a studio edit) takes.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `name` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.name` | string | no |  |
| `data.super` | string | no |  |
| `data.abstract` | boolean | no |  |
| `data.service` | boolean | no |  |
| `data.insertable` |  | yes |  |
| `data.ancestry` | string[] | no |  |
| `data.props` | GetWorldStudioClassResponseDataOneOfProps[] | no |  |
| `data.props.encoding` | string | yes |  |
| `data.props.name` | string | yes |  |
| `data.props.type` | string | yes | One of: `string` \| `ref` \| `enum` \| `bool` \| `f32` \| `f64` \| `i32` \| `color3` \| `cframe` \| `vector3` \| `vector2` \| `udim` \| `udim2`. |
| `data.props.values` | string[] | no | enum: the allowed values. |
| `data.props.refClass` | string | no | ref: the class the referenced instance must be (or derive from). |
| `data.props.max` | number | no | string: the longest value. |
| `data.props.declaredBy` | string | yes |  |
| `data.schemaHash` | number | no |  |
| `data.services` | string[] | no |  |
| `data.classes` | GetWorldStudioClassResponseDataOneOf1Classes[] | no |  |
| `data.classes.name` | string | yes |  |
| `data.classes.super` | string | no |  |
| `data.classes.abstract` | boolean | yes |  |
| `data.classes.service` | boolean | yes |  |
| `data.classes.ownProps` | string[] | yes |  |
| `data.encodings` | object | no |  |
| `data.encodings.string` | string | yes |  |
| `data.encodings.ref` | string | yes |  |
| `data.encodings.enum` | string | yes |  |
| `data.encodings.bool` | string | yes |  |
| `data.encodings.f32` | string | yes |  |
| `data.encodings.f64` | string | yes |  |
| `data.encodings.i32` | string | yes |  |
| `data.encodings.color3` | string | yes |  |
| `data.encodings.cframe` | string | yes |  |
| `data.encodings.vector3` | string | yes |  |
| `data.encodings.vector2` | string | yes |  |
| `data.encodings.udim` | string | yes |  |
| `data.encodings.udim2` | string | yes |  |

```json
{
  "data": {
    "name": "string",
    "super": "string",
    "abstract": true,
    "service": true,
    "insertable": {},
    "ancestry": [
      "string"
    ],
    "props": [
      {
        "encoding": "string",
        "name": "string",
        "type": "string",
        "values": [
          "string"
        ],
        "refClass": "string",
        "max": 0,
        "declaredBy": "string"
      }
    ],
    "schemaHash": 0,
    "services": [
      "string"
    ],
    "classes": [
      {
        "name": "string",
        "super": "string",
        "abstract": true,
        "service": true,
        "ownProps": [
          "string"
        ]
      }
    ],
    "encodings": {
      "string": "string",
      "ref": "string",
      "enum": "string",
      "bool": "string",
      "f32": "string",
      "f64": "string",
      "i32": "string",
      "color3": "string",
      "cframe": "string",
      "vector3": "string",
      "vector2": "string",
      "udim": "string",
      "udim2": "string"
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
curl -X GET "https://crossly.net/api/v1/worlds/studio/classes" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/studio/classes', {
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
    "https://crossly.net/api/v1/worlds/studio/classes",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/studio/classes", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/studio/classes');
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

uri = URI('https://crossly.net/api/v1/worlds/studio/classes')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/studio/classes"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldstudioclass](https://crossly.net/docs/ref-getworldstudioclass). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
