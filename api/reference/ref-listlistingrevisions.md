<!-- Synced from https://crossly.net/docs/ref-listlistingrevisions.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# List a listing's revisions.

> Read this page on crossly.net: **[crossly.net/docs/ref-listlistingrevisions](https://crossly.net/docs/ref-listlistingrevisions)**, the always-current version.

## List a listing's revisions.

**`GET https://crossly.net/api/v1/listings/{id}/revisions`** — List a listing's revisions.

Each revision: `diff` ({ field: { from, to } } over title, description, price, quantity, condition, brand, size, color, tags, sku, images, category), the change set it belongs to (`changeSetId`, `source`, `label`), who made it (`actor`) and `revertedAt` when that change set was undone. Newest first, keyset-paged: pass `meta.nextBefore` as `before` for the next page; absent on the last page.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |
| `limit` | query | number | no |  |
| `before` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListListingRevisionsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.listingId` | string | yes |  |
| `data.changeSetId` | string | yes |  |
| `data.source` | string | yes | One of: `api` \| `workflow` \| `mcp` \| `editor` \| `bulk_edit` \| `grid` \| `ai_improve` \| `repricer` \| `restore` \| `revert`. |
| `data.label` | string | no |  |
| `data.actor` | object | yes |  |
| `data.actor.kind` | string | yes | One of: `user` \| `api` \| `system` \| `workflow` \| `mcp` \| `member` \| `ai`. |
| `data.actor.id` | string | no |  |
| `data.diff` | object | yes |  |
| `data.diff.condition` | object | no |  |
| `data.diff.tags` | object | no |  |
| `data.diff.description` | object | no |  |
| `data.diff.brand` | object | no |  |
| `data.diff.category` | object | no |  |
| `data.diff.images` | object | no |  |
| `data.diff.title` | object | no |  |
| `data.diff.price` | object | no |  |
| `data.diff.size` | object | no |  |
| `data.diff.sku` | object | no |  |
| `data.diff.quantity` | object | no |  |
| `data.diff.color` | object | no |  |
| `data.createdAt` | string | yes |  |
| `data.revertedAt` | string | no | When the change set it belongs to was undone; null while it stands. |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "id": "string",
      "listingId": "string",
      "changeSetId": "string",
      "source": "api",
      "label": "string",
      "actor": {
        "kind": "user",
        "id": "string"
      },
      "diff": {
        "condition": {},
        "tags": {},
        "description": {},
        "brand": {},
        "category": {},
        "images": {},
        "title": {},
        "price": {},
        "size": {},
        "sku": {},
        "quantity": {},
        "color": {}
      },
      "createdAt": "string",
      "revertedAt": "string"
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/listings/{id}/revisions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/{id}/revisions', {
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
    "https://crossly.net/api/v1/listings/{id}/revisions",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/listings/{id}/revisions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/{id}/revisions');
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

uri = URI('https://crossly.net/api/v1/listings/{id}/revisions')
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
    .uri(URI.create("https://crossly.net/api/v1/listings/{id}/revisions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listlistingrevisions](https://crossly.net/docs/ref-listlistingrevisions). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
