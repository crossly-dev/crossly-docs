<!-- Synced from https://crossly.net/shop/docs/ref-createbuyerdropjoin.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Join a drop's line while it is open: one entry per account, the same odds as joining in the world. Repeating it returns the same entry.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-createbuyerdropjoin](https://crossly.net/shop/docs/ref-createbuyerdropjoin)**, the always-current version.

## Join a drop's line while it is open: one entry per account, the same odds as joining in the world. Repeating it returns the same entry.

**`POST https://crossly.net/api/v1/buyer/drops/{id}/join`** — Join a drop's line while it is open: one entry per account, the same odds as joining in the world. Repeating it returns the same entry.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `me` | object | yes |  |
| `me.entryId` | string | no |  |
| `me.joinedAt` | string | no |  |
| `me.inLine` | boolean | yes |  |
| `me.place` | number | no | 1-based place in the line (cosmetic: it does not change the odds). |
| `me.drawRank` | number | no |  |
| `me.outcome` | string | no | One of: `expired` \| `won` \| `waitlist` \| `claimed`. |
| `me.holdExpiresAt` | string | no |  |
| `me.checkoutPath` | string | no |  |
| `me.listingSlug` | string | no | While a winner's hold is live: the listing to put in the cart from the world (via drop:<id>). |
| `me.eligible` | boolean | yes |  |
| `me.ineligibleReason` | string | no | Why not, when not: 'sign_in' \| 'verified_only'. |
| `entryId` | string | yes |  |
| `joined` | boolean | yes |  |

```json
{
  "me": {
    "entryId": "string",
    "joinedAt": "string",
    "inLine": true,
    "place": 0,
    "drawRank": 0,
    "outcome": "expired",
    "holdExpiresAt": "string",
    "checkoutPath": "string",
    "listingSlug": "string",
    "eligible": true,
    "ineligibleReason": "string"
  },
  "entryId": "string",
  "joined": true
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
curl -X POST "https://crossly.net/api/v1/buyer/drops/{id}/join" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/drops/{id}/join', {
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
    "https://crossly.net/api/v1/buyer/drops/{id}/join",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/drops/{id}/join", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/drops/{id}/join');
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

uri = URI('https://crossly.net/api/v1/buyer/drops/{id}/join')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/drops/{id}/join"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-createbuyerdropjoin](https://crossly.net/shop/docs/ref-createbuyerdropjoin). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
