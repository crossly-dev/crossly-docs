<!-- Synced from https://crossly.net/docs/ref-createvaultmarketpredictioncomborfq.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Ask makers for a price on a combo: 2 to 6 legs (a market and a side each) on different underlyings, a size, and an optional limit makers never see. Pays $1 a contract if every leg comes true. `venue` paper or live.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketpredictioncomborfq](https://crossly.net/docs/ref-createvaultmarketpredictioncomborfq)**, the always-current version.

## Ask makers for a price on a combo: 2 to 6 legs (a market and a side each) on different underlyings, a size, and an optional limit makers never see. Pays $1 a contract if every leg comes true. `venue` paper or live.

**`POST https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs`** — Ask makers for a price on a combo: 2 to 6 legs (a market and a side each) on different underlyings, a size, and an optional limit makers never see. Pays $1 a contract if every leg comes true. `venue` paper or live.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `words` | string | yes |  |
| `id` | string | yes |  |
| `venue` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `playMoney` | boolean | yes |  |
| `legs` | ListVaultMarketPredictionComboRfqsItemLegs[] | yes |  |
| `legs.marketId` | string | yes |  |
| `legs.side` | string | yes | One of: `no` \| `yes`. |
| `legs.ticker` | string | no |  |
| `legs.title` | string | no |  |
| `legs.probBps` | number | no |  |
| `contracts` | number | yes |  |
| `fairBps` | number | no |  |
| `status` | string | yes |  |
| `expiresAt` | string | yes |  |
| `comboId` | string | no |  |
| `mine` | boolean | yes |  |
| `limitCents` | number | no |  |
| `quotes` | ListVaultMarketPredictionComboRfqsItemQuotes[] | yes |  |
| `quotes.id` | string | yes |  |
| `quotes.priceCents` | number | yes |  |
| `quotes.firmUntil` | string | yes |  |
| `quotes.status` | string | yes |  |
| `quotes.firm` | boolean | yes |  |
| `quotes.yours` | boolean | yes |  |
| `quotes.withinLimit` | boolean | no |  |
| `createdAt` | string | yes |  |

```json
{
  "words": "string",
  "id": "string",
  "venue": "self",
  "playMoney": true,
  "legs": [
    {
      "marketId": "string",
      "side": "no",
      "ticker": "string",
      "title": "string",
      "probBps": 0
    }
  ],
  "contracts": 0,
  "fairBps": 0,
  "status": "string",
  "expiresAt": "string",
  "comboId": "string",
  "mine": true,
  "limitCents": 0,
  "quotes": [
    {
      "id": "string",
      "priceCents": 0,
      "firmUntil": "string",
      "status": "string",
      "firm": true,
      "yours": true,
      "withinLimit": true
    }
  ],
  "createdAt": "string"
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
curl -X POST "https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs', {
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
    "https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs');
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

uri = URI('https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketpredictioncomborfq](https://crossly.net/docs/ref-createvaultmarketpredictioncomborfq). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
