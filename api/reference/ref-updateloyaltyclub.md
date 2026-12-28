<!-- Synced from https://crossly.net/docs/ref-updateloyaltyclub.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create or update your loyalty club: name, on/off, and up to 6 spend tiers each with a discount (≤ 30%) and perks.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateloyaltyclub](https://crossly.net/docs/ref-updateloyaltyclub)**, the always-current version.

## Create or update your loyalty club: name, on/off, and up to 6 spend tiers each with a discount (≤ 30%) and perks.

**`PUT https://crossly.net/api/v1/loyalty/club`** — Create or update your loyalty club: name, on/off, and up to 6 spend tiers each with a discount (≤ 30%) and perks.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `tiers` | UpdateLoyaltyClubRequestTiers[] | yes |  |
| `tiers.name` | string | yes |  |
| `tiers.minSpendCents` | number | yes |  |
| `tiers.discountBps` | number | yes |  |
| `tiers.id` | string | no |  |
| `tiers.perks` | string | no |  |
| `description` | string | no |  |
| `active` | boolean | no |  |

```json
{
  "name": "string",
  "tiers": [
    {
      "name": "string",
      "minSpendCents": 0,
      "discountBps": 0,
      "id": "string",
      "perks": "string"
    }
  ],
  "description": "string",
  "active": true
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/loyalty/club`.

```json
{
  "data": {
    "id": "string",
    "storefrontId": "string",
    "name": "string",
    "description": "string",
    "active": true,
    "tiers": [
      {
        "id": "string",
        "name": "string",
        "minSpendCents": 0,
        "discountBps": 0,
        "perks": "string",
        "members": 0
      }
    ],
    "memberCount": 0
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
curl -X PUT "https://crossly.net/api/v1/loyalty/club" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","tiers":[{"name":"string","minSpendCents":0,"discountBps":0,"id":"string","perks":"string"}],"description":"string","active":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/loyalty/club', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","tiers":[{"name":"string","minSpendCents":0,"discountBps":0,"id":"string","perks":"string"}],"description":"string","active":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/loyalty/club",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "tiers": [{"name": "string", "minSpendCents": 0, "discountBps": 0, "id": "string", "perks": "string"}], "description": "string", "active": True},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/loyalty/club", strings.NewReader(`{"name":"string","tiers":[{"name":"string","minSpendCents":0,"discountBps":0,"id":"string","perks":"string"}],"description":"string","active":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/loyalty/club');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","tiers":[{"name":"string","minSpendCents":0,"discountBps":0,"id":"string","perks":"string"}],"description":"string","active":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/loyalty/club')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","tiers":[{"name":"string","minSpendCents":0,"discountBps":0,"id":"string","perks":"string"}],"description":"string","active":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/loyalty/club"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"name\":\"string\",\"tiers\":[{\"name\":\"string\",\"minSpendCents\":0,\"discountBps\":0,\"id\":\"string\",\"perks\":\"string\"}],\"description\":\"string\",\"active\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateloyaltyclub](https://crossly.net/docs/ref-updateloyaltyclub). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
