<!-- Synced from https://crossly.net/docs/ref-createvaultmarketsharecard.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Make a verified share card of a position, a vault unit, a public index or your portfolio (`kind`, `refId`). The % on it is the price move since your real fill; amounts stay hidden unless `showAmounts`.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketsharecard](https://crossly.net/docs/ref-createvaultmarketsharecard)**, the always-current version.

## Make a verified share card of a position, a vault unit, a public index or your portfolio (`kind`, `refId`). The % on it is the price move since your real fill; amounts stay hidden unless `showAmounts`.

**`POST https://crossly.net/api/v1/vault-markets/share-cards`** — Make a verified share card of a position, a vault unit, a public index or your portfolio (`kind`, `refId`). The % on it is the price move since your real fill; amounts stay hidden unless `showAmounts`.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `kind` | string | yes | One of: `position` \| `unit` \| `portfolio` \| `index`. |
| `verified` | boolean | yes |  |
| `createdAt` | string | yes |  |
| `showAmounts` | boolean | yes |  |
| `owner` | object | yes |  |
| `owner.handle` |  | yes |  |
| `owner.displayName` | string | yes |  |
| `owner.avatarUrl` |  | no |  |
| `owner.profileUrl` |  | yes |  |
| `title` | string | yes |  |
| `subtitle` | string | no |  |
| `imageUrl` | string | no |  |
| `bookKey` | string | no |  |
| `indexSlug` | string | no |  |
| `mark` | object | no |  |
| `mark.cents` | number | no |  |
| `mark.quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `mark.asOf` | string | no |  |
| `level` | object | no |  |
| `level.value` | number | no |  |
| `level.asOf` | string | no |  |
| `level.quality` | string | yes |  |
| `level.n` | number | yes |  |
| `level.insufficient` | boolean | yes |  |
| `change` | object | yes |  |
| `change.bps` | number | no |  |
| `change.since` | string | no | What the % is measured from. One of: `fill` \| `entry` \| `cost` \| `inception`. |
| `change.sinceAt` | string | no |  |
| `change.state` | string | yes | One of: `live` \| `open` \| `closed` \| `sold` \| `held` \| `gone`. |
| `change.side` | string | no | One of: `short` \| `long` \| `own`. |
| `amounts` | object | no | Only when the owner turned amounts on. |
| `amounts.fillCents` | number | no |  |
| `amounts.exitCents` | number | no |  |
| `amounts.valueCents` | number | no |  |
| `amounts.pnlCents` | number | no |  |
| `portfolio` | object | no |  |
| `portfolio.markedUnits` | number | yes |  |
| `portfolio.unmarkedUnits` | number | yes |  |
| `links` | object | yes |  |
| `links.page` | string | yes |  |
| `links.image` | string | yes |  |
| `links.unfurl` | string | yes |  |
| `links.target` | string | no |  |

```json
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
curl -X POST "https://crossly.net/api/v1/vault-markets/share-cards" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/share-cards', {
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/share-cards", nil)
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

uri = URI('https://crossly.net/api/v1/vault-markets/share-cards')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/share-cards"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketsharecard](https://crossly.net/docs/ref-createvaultmarketsharecard). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
