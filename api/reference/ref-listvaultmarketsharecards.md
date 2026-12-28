<!-- Synced from https://crossly.net/docs/ref-listvaultmarketsharecards.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your share cards (not taken down), each as the public sees it.

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketsharecards](https://crossly.net/docs/ref-listvaultmarketsharecards)**, the always-current version.

## Your share cards (not taken down), each as the public sees it.

**`GET https://crossly.net/api/v1/vault-markets/share-cards`** — Your share cards (not taken down), each as the public sees it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketShareCardsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.kind` | string | yes | One of: `position` \| `unit` \| `portfolio` \| `index`. |
| `data.verified` | boolean | yes |  |
| `data.createdAt` | string | yes |  |
| `data.showAmounts` | boolean | yes |  |
| `data.owner` | object | yes |  |
| `data.owner.handle` |  | yes |  |
| `data.owner.displayName` | string | yes |  |
| `data.owner.avatarUrl` |  | no |  |
| `data.owner.profileUrl` |  | yes |  |
| `data.title` | string | yes |  |
| `data.subtitle` | string | no |  |
| `data.imageUrl` | string | no |  |
| `data.bookKey` | string | no |  |
| `data.indexSlug` | string | no |  |
| `data.mark` | object | no |  |
| `data.mark.cents` | number | no |  |
| `data.mark.quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `data.mark.asOf` | string | no |  |
| `data.level` | object | no |  |
| `data.level.value` | number | no |  |
| `data.level.asOf` | string | no |  |
| `data.level.quality` | string | yes |  |
| `data.level.n` | number | yes |  |
| `data.level.insufficient` | boolean | yes |  |
| `data.change` | object | yes |  |
| `data.change.bps` | number | no |  |
| `data.change.since` | string | no | What the % is measured from. One of: `fill` \| `entry` \| `cost` \| `inception`. |
| `data.change.sinceAt` | string | no |  |
| `data.change.state` | string | yes | One of: `live` \| `open` \| `closed` \| `sold` \| `held` \| `gone`. |
| `data.change.side` | string | no | One of: `short` \| `long` \| `own`. |
| `data.amounts` | object | no | Only when the owner turned amounts on. |
| `data.amounts.fillCents` | number | no |  |
| `data.amounts.exitCents` | number | no |  |
| `data.amounts.valueCents` | number | no |  |
| `data.amounts.pnlCents` | number | no |  |
| `data.portfolio` | object | no |  |
| `data.portfolio.markedUnits` | number | yes |  |
| `data.portfolio.unmarkedUnits` | number | yes |  |
| `data.links` | object | yes |  |
| `data.links.page` | string | yes |  |
| `data.links.image` | string | yes |  |
| `data.links.unfurl` | string | yes |  |
| `data.links.target` | string | no |  |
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
      "kind": "position",
      "verified": true,
      "createdAt": "string",
      "showAmounts": true,
      "owner": {
        "handle": {},
        "displayName": "string",
        "avatarUrl": {},
        "profileUrl": {}
      },
      "title": "string",
      "subtitle": "string",
      "imageUrl": "string",
      "bookKey": "string",
      "indexSlug": "string",
      "mark": {
        "cents": 0,
        "quality": "none",
        "asOf": "string"
      },
      "level": {
        "value": 0,
        "asOf": "string",
        "quality": "string",
        "n": 0,
        "insufficient": true
      },
      "change": {
        "bps": 0,
        "since": "fill",
        "sinceAt": "string",
        "state": "live",
        "side": "short"
      },
      "amounts": {
        "fillCents": 0,
        "exitCents": 0,
        "valueCents": 0,
        "pnlCents": 0
      },
      "portfolio": {
        "markedUnits": 0,
        "unmarkedUnits": 0
      },
      "links": {
        "page": "string",
        "image": "string",
        "unfurl": "string",
        "target": "string"
      }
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
curl -X GET "https://crossly.net/api/v1/vault-markets/share-cards" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/share-cards', {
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
    "https://crossly.net/api/v1/vault-markets/share-cards",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/share-cards", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/share-cards');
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

uri = URI('https://crossly.net/api/v1/vault-markets/share-cards')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/share-cards"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketsharecards](https://crossly.net/docs/ref-listvaultmarketsharecards). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
