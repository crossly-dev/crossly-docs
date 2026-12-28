<!-- Synced from https://crossly.net/docs/ref-getvaultmarketdigestpreview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# This week's vault digest as it would go out: units at the display marks (unmarked units counted, not valued), the like-for-like change from a week ago, offers on your units, watched keys that got a first mark, and one Learn card.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketdigestpreview](https://crossly.net/docs/ref-getvaultmarketdigestpreview)**, the always-current version.

## This week's vault digest as it would go out: units at the display marks (unmarked units counted, not valued), the like-for-like change from a week ago, offers on your units, watched keys that got a first mark, and one Learn card.

**`GET https://crossly.net/api/v1/vault-markets/digest/preview`** — This week's vault digest as it would go out: units at the display marks (unmarked units counted, not valued), the like-for-like change from a week ago, offers on your units, watched keys that got a first mark, and one Learn card.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `lines` | string[] | yes |  |
| `week` | string | yes |  |
| `value` | object | yes |  |
| `value.markedNowCents` | number | yes | Marked units valued at today's display mark. |
| `value.markedUnits` | number | yes |  |
| `value.unmarkedUnits` | number | yes | Units whose key has no display mark: counted, never valued. |
| `value.comparableUnits` | number | yes | The units marked both now and a week ago: what moved, like for like. |
| `value.comparableNowCents` | number | yes |  |
| `value.comparableThenCents` | number | yes |  |
| `value.changeBps` | number | no |  |
| `offers` | GetVaultMarketDigestPreviewResponseOffers[] | yes |  |
| `offers.bookKey` | string | yes |  |
| `offers.name` | string | no |  |
| `offers.bestBidCents` | number | yes |  |
| `firstMarks` | GetVaultMarketDigestPreviewResponseFirstMarks[] | yes |  |
| `firstMarks.bookKey` | string | yes |  |
| `firstMarks.name` | string | no |  |
| `firstMarks.cents` | number | yes |  |
| `firstMarks.quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `learn` | object | yes |  |
| `learn.slug` | string | yes |  |
| `learn.title` | string | yes |  |
| `learn.blurb` | string | yes |  |

```json
{
  "lines": [
    "string"
  ],
  "week": "string",
  "value": {
    "markedNowCents": 0,
    "markedUnits": 0,
    "unmarkedUnits": 0,
    "comparableUnits": 0,
    "comparableNowCents": 0,
    "comparableThenCents": 0,
    "changeBps": 0
  },
  "offers": [
    {
      "bookKey": "string",
      "name": "string",
      "bestBidCents": 0
    }
  ],
  "firstMarks": [
    {
      "bookKey": "string",
      "name": "string",
      "cents": 0,
      "quality": "none"
    }
  ],
  "learn": {
    "slug": "string",
    "title": "string",
    "blurb": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/digest/preview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/digest/preview', {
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
    "https://crossly.net/api/v1/vault-markets/digest/preview",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/digest/preview", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/digest/preview');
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

uri = URI('https://crossly.net/api/v1/vault-markets/digest/preview')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/digest/preview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketdigestpreview](https://crossly.net/docs/ref-getvaultmarketdigestpreview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
