<!-- Synced from https://crossly.net/shop/docs/ref-updatebuyerfeedback.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Revise feedback you left, within 60 days.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-updatebuyerfeedback](https://crossly.net/shop/docs/ref-updatebuyerfeedback)**, the always-current version.

## Revise feedback you left, within 60 days.

**`PATCH https://crossly.net/api/v1/buyer/feedback/{id}`** — Revise feedback you left, within 60 days.

Replaces the stars and comment; detailed ratings you omit stay as they were.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes | The id. |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `rating` | integer | yes | Overall stars, 1-5. |
| `body` | string | no | The new comment. Omit to clear it. |
| `ratingAsDescribed` | integer | no | Item as described, 1-5. |
| `ratingCommunication` | integer | no | Communication, 1-5. |
| `ratingShipSpeed` | integer | no | Shipping speed, 1-5. |
| `ratingShipCost` | integer | no | Shipping cost, 1-5. |

```json
{
  "rating": 0,
  "body": "string",
  "ratingAsDescribed": 0,
  "ratingCommunication": 0,
  "ratingShipSpeed": 0,
  "ratingShipCost": 0
}
```

### Responses

**200** — OK

Fields: as for `200` of `PUT /v1/buyer/purchases/{id}/story`.

```json
{
  "data": {
    "ok": true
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
curl -X PATCH "https://crossly.net/api/v1/buyer/feedback/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"rating":0,"body":"string","ratingAsDescribed":0,"ratingCommunication":0,"ratingShipSpeed":0,"ratingShipCost":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/feedback/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"rating":0,"body":"string","ratingAsDescribed":0,"ratingCommunication":0,"ratingShipSpeed":0,"ratingShipCost":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/buyer/feedback/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"rating": 0, "body": "string", "ratingAsDescribed": 0, "ratingCommunication": 0, "ratingShipSpeed": 0, "ratingShipCost": 0},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/buyer/feedback/{id}", strings.NewReader(`{"rating":0,"body":"string","ratingAsDescribed":0,"ratingCommunication":0,"ratingShipSpeed":0,"ratingShipCost":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/feedback/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"rating":0,"body":"string","ratingAsDescribed":0,"ratingCommunication":0,"ratingShipSpeed":0,"ratingShipCost":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/buyer/feedback/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"rating":0,"body":"string","ratingAsDescribed":0,"ratingCommunication":0,"ratingShipSpeed":0,"ratingShipCost":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/feedback/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"rating\":0,\"body\":\"string\",\"ratingAsDescribed\":0,\"ratingCommunication\":0,\"ratingShipSpeed\":0,\"ratingShipCost\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-updatebuyerfeedback](https://crossly.net/shop/docs/ref-updatebuyerfeedback). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
