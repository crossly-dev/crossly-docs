<!-- Synced from https://crossly.net/shop/docs/ref-createbuyeragentsession.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Start a shopping agent conversation.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-createbuyeragentsession](https://crossly.net/shop/docs/ref-createbuyeragentsession)**, the always-current version.

## Start a shopping agent conversation.

**`POST https://crossly.net/api/v1/buyer/agent/sessions`** — Start a shopping agent conversation.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `title` | string | no |  |
| `brief` | object | yes |  |
| `brief.want` | string | no | What the item is, in a few words: "chunky cream knit sweater". |
| `brief.category` | string | no |  |
| `brief.brands` | string[] | no |  |
| `brief.avoidBrands` | string[] | no |  |
| `brief.minPrice` | number | no | Dollars. |
| `brief.maxPrice` | number | no |  |
| `brief.sizes` | string[] | no |  |
| `brief.colors` | string[] | no |  |
| `brief.conditions` | string[] | no | Allowed conditions (new \| like_new \| good \| fair). |
| `brief.include` | string[] | no | Words a match should have ("waterproof", "leather"). |
| `brief.exclude` | string[] | no | Words to stay away from ("logo", "cropped"). |
| `brief.freeShipping` | boolean | no |  |
| `brief.anchors` | string[] | no | Liked listings (slugs): "more like these". |
| `brief.rejected` | string[] | no | Rejected listings (slugs): never again this session, and less like them. |
| `brief.photo` | boolean | no | The buyer sent a photo ("find me this"): search near it. The vector is on the session (photo_vec). |
| `brief.gift` | object | no | The brief is a gift: the card offers "send as a gift" (recipient's name and email). |
| `brief.gift.for` | string | no |  |
| `brief.gift.occasion` | string | no |  |
| `brief.parts` | string[] | no | Several things bought together ("a jacket and boots"): each is searched on its own (outfit.ts). |
| `brief.totalMax` | number | no | Dollars for ALL the parts together ("under $200 total"). |
| `brief.pending` | object | no | An action waiting on the buyer's "yes" (a return, a dispute, a cancel request) — orders.ts. |
| `brief.pending.kind` | string | yes | One of: `cancel` \| `return` \| `dispute`. |
| `brief.pending.purchaseId` | string | yes |  |
| `brief.pending.title` | string | yes |  |
| `brief.pending.reason` | string | yes |  |
| `brief.pending.note` | string | yes |  |
| `brief.pending.sellerHandle` | string | no |  |
| `brief.digest` | boolean | no | "Send me new picks every day" — sweep.ts posts new matches here once a day. |
| `brief.digestAt` | string | no | ISO time of the last daily picks / price-drop check (the sweep's claim). |
| `brief.dropsSeen` | object | no | slug -> the price (cents) a drop was last reported at, so one drop is told once. |
| `turnCount` | number | yes |  |

```json
{
  "id": "string",
  "title": "string",
  "brief": {
    "want": "string",
    "category": "string",
    "brands": [
      "string"
    ],
    "avoidBrands": [
      "string"
    ],
    "minPrice": 0,
    "maxPrice": 0,
    "sizes": [
      "string"
    ],
    "colors": [
      "string"
    ],
    "conditions": [
      "string"
    ],
    "include": [
      "string"
    ],
    "exclude": [
      "string"
    ],
    "freeShipping": true,
    "anchors": [
      "string"
    ],
    "rejected": [
      "string"
    ],
    "photo": true,
    "gift": {
      "for": "string",
      "occasion": "string"
    },
    "parts": [
      "string"
    ],
    "totalMax": 0,
    "pending": {
      "kind": "cancel",
      "purchaseId": "string",
      "title": "string",
      "reason": "string",
      "note": "string",
      "sellerHandle": "string"
    },
    "digest": true,
    "digestAt": "string",
    "dropsSeen": {}
  },
  "turnCount": 0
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
curl -X POST "https://crossly.net/api/v1/buyer/agent/sessions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/agent/sessions', {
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
    "https://crossly.net/api/v1/buyer/agent/sessions",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/agent/sessions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/agent/sessions');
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

uri = URI('https://crossly.net/api/v1/buyer/agent/sessions')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/agent/sessions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-createbuyeragentsession](https://crossly.net/shop/docs/ref-createbuyeragentsession). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
