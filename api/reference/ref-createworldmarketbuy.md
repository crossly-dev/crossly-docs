<!-- Synced from https://crossly.net/docs/ref-createworldmarketbuy.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Buy a plot or a street.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldmarketbuy](https://crossly.net/docs/ref-createworldmarketbuy)**, the always-current version.

## Buy a plot or a street.

**`POST https://crossly.net/api/v1/world/market/{kind}/{id}/buy`** — Buy a plot or a street.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `kind` | path | string | yes |  |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `rail` | string | no | One of: `cash` \| `cbx`. |
| `attemptId` | string | no | A client-made id per attempt: resending it after 3-D Secure never charges twice. |
| `showroomId` | string | no |  |
| `autopay` | boolean | no |  |

```json
{
  "rail": "cash",
  "attemptId": "string",
  "showroomId": "string",
  "autopay": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.done` | boolean | no |  |
| `data.paymentId` | string | no |  |
| `data.requiresAction` | boolean | no |  |
| `data.clientSecret` | string | no |  |
| `data.deedId` | string | no |  |
| `data.priceCents` | number | no |  |
| `data.paidThrough` | string | no |  |
| `data.placed` | object | no |  |
| `data.placed.plotId` | string | yes |  |
| `data.placed.street` | string | yes | The street's slug. |
| `data.placed.number` | number | yes |  |
| `data.placed.label` | string | yes | "12 Main Street". |
| `data.placed.tenure` | string | yes | One of: `owned` \| `rented`. |
| `data.streetId` | string | no |  |
| `data.slug` | string | no |  |

```json
{
  "data": {
    "done": true,
    "paymentId": "string",
    "requiresAction": true,
    "clientSecret": "string",
    "deedId": "string",
    "priceCents": 0,
    "paidThrough": "string",
    "placed": {
      "plotId": "string",
      "street": "string",
      "number": 0,
      "label": "string",
      "tenure": "owned"
    },
    "streetId": "string",
    "slug": "string"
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
curl -X POST "https://crossly.net/api/v1/world/market/{kind}/{id}/buy" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"rail":"cash","attemptId":"string","showroomId":"string","autopay":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/market/{kind}/{id}/buy', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"rail":"cash","attemptId":"string","showroomId":"string","autopay":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/world/market/{kind}/{id}/buy",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"rail": "cash", "attemptId": "string", "showroomId": "string", "autopay": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/world/market/{kind}/{id}/buy", strings.NewReader(`{"rail":"cash","attemptId":"string","showroomId":"string","autopay":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/market/{kind}/{id}/buy');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"rail":"cash","attemptId":"string","showroomId":"string","autopay":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/world/market/{kind}/{id}/buy')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"rail":"cash","attemptId":"string","showroomId":"string","autopay":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/world/market/{kind}/{id}/buy"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"rail\":\"cash\",\"attemptId\":\"string\",\"showroomId\":\"string\",\"autopay\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldmarketbuy](https://crossly.net/docs/ref-createworldmarketbuy). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
