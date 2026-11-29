<!-- Synced from https://crossly.net/docs/ref-creategamepackbreakpick.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Pick the pull you think is worth the most: every lowest open ask is revealed, and a win earns a fee-back coupon.

> Read this page on crossly.net: **[crossly.net/docs/ref-creategamepackbreakpick](https://crossly.net/docs/ref-creategamepackbreakpick)**, the always-current version.

## Pick the pull you think is worth the most: every lowest open ask is revealed, and a win earns a fee-back coupon.

**`POST https://crossly.net/api/v1/games/pack-break/{id}/pick`** — Pick the pull you think is worth the most: every lowest open ask is revealed, and a win earns a fee-back coupon.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.picked` | number | yes |  |
| `data.won` | boolean | yes |  |
| `data.pulls` | CreateGamePackBreakPickResponseDataPulls[] | yes |  |
| `data.pulls.askCents` | number | yes | The lowest open ask when the pack was dealt, in cents. |
| `data.pulls.href` | string | yes | The piece's market page. |
| `data.pulls.skuId` | string | yes |  |
| `data.pulls.name` | string | yes |  |
| `data.pulls.imageUrl` | string | no |  |
| `data.pulls.category` | string | yes |  |
| `data.coupon` | object | no | The coupon this win earned (null on a loss, or past the daily coupon). |
| `data.coupon.id` | string | yes |  |
| `data.coupon.game` | string | yes |  |
| `data.coupon.valueCents` | number | yes |  |
| `data.coupon.status` | string | yes |  |
| `data.coupon.earnedAt` | number | yes |  |
| `data.coupon.expiresAt` | number | yes |  |
| `data.coupon.paidCents` | number | no | Bucks it paid, once redeemed. |

```json
{
  "data": {
    "id": "string",
    "picked": 0,
    "won": true,
    "pulls": [
      {
        "askCents": 0,
        "href": "string",
        "skuId": "string",
        "name": "string",
        "imageUrl": "string",
        "category": "string"
      }
    ],
    "coupon": {
      "id": "string",
      "game": "string",
      "valueCents": 0,
      "status": "live",
      "earnedAt": 0,
      "expiresAt": 0,
      "paidCents": 0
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/games/pack-break/{id}/pick" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/games/pack-break/{id}/pick', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/games/pack-break/{id}/pick",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/games/pack-break/{id}/pick", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/games/pack-break/{id}/pick');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/games/pack-break/{id}/pick')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/games/pack-break/{id}/pick"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-creategamepackbreakpick](https://crossly.net/docs/ref-creategamepackbreakpick). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
