<!-- Synced from https://crossly.net/docs/ref-createvaultmarketbullionfamilypeg.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Set a family-wide spot-pegged quote: one "any 1 oz gold coin" quote resting on each product book of a bullion family at the chosen condition (DS, VNDS or Used). When any leg fills it comes off the others and goes back on only for what is left; two fills at once are settled one at a time against what is left. A bid pays from your custodian account. Replaces your live family quote on the same family, condition and side. ID required.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketbullionfamilypeg](https://crossly.net/docs/ref-createvaultmarketbullionfamilypeg)**, the always-current version.

## Set a family-wide spot-pegged quote: one "any 1 oz gold coin" quote resting on each product book of a bullion family at the chosen condition (DS, VNDS or Used). When any leg fills it comes off the others and goes back on only for what is left; two fills at once are settled one at a time against what is left. A bid pays from your custodian account. Replaces your live family quote on the same family, condition and side. ID required.

**`POST https://crossly.net/api/v1/vault-markets/bullion/family-pegs`** — Set a family-wide spot-pegged quote: one "any 1 oz gold coin" quote resting on each product book of a bullion family at the chosen condition (DS, VNDS or Used). When any leg fills it comes off the others and goes back on only for what is left; two fills at once are settled one at a time against what is left. A bid pays from your custodian account. Replaces your live family quote on the same family, condition and side. ID required.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `slug` | string | yes |  |
| `condition` | string | yes |  |
| `side` | string | yes |  |
| `quantity` | number | yes |  |
| `filled` | number | yes |  |
| `remaining` | number | yes |  |
| `kind` | string | yes |  |
| `premiumCents` | number | no |  |
| `premiumBps` | number | no |  |
| `floorCents` | number | no |  |
| `capCents` | number | no |  |
| `peg` | string | yes |  |
| `funding` | string | yes |  |
| `status` | string | yes |  |
| `stoppedReason` | string | no |  |
| `note` | string | yes |  |
| `legs` | ListVaultMarketBullionPegsItem[] | yes |  |
| `legs.id` | string | yes |  |
| `legs.bookKey` | string | yes |  |
| `legs.side` | string | yes |  |
| `legs.quantity` | number | yes |  |
| `legs.filled` | number | yes |  |
| `legs.kind` | string | yes |  |
| `legs.premiumCents` | number | no |  |
| `legs.premiumBps` | number | no |  |
| `legs.floorCents` | number | no |  |
| `legs.capCents` | number | no |  |
| `legs.peg` | string | yes |  |
| `legs.funding` | string | yes |  |
| `legs.orderId` | string | no |  |
| `legs.status` | string | yes |  |
| `legs.pulledReason` | string | no |  |
| `legs.lastPriceCents` | number | no |  |
| `legs.lastSpotCents` | number | no |  |
| `legs.pricedAt` | string | no |  |
| `legs.familyPegId` | string | no |  |
| `legs.createdAt` | string | yes |  |
| `legs.updatedAt` | string | yes |  |
| `resting` | number | yes |  |
| `createdAt` | string | yes |  |
| `updatedAt` | string | yes |  |

```json
{
  "id": "string",
  "slug": "string",
  "condition": "string",
  "side": "string",
  "quantity": 0,
  "filled": 0,
  "remaining": 0,
  "kind": "string",
  "premiumCents": 0,
  "premiumBps": 0,
  "floorCents": 0,
  "capCents": 0,
  "peg": "string",
  "funding": "string",
  "status": "string",
  "stoppedReason": "string",
  "note": "string",
  "legs": [
    {
      "id": "string",
      "bookKey": "string",
      "side": "string",
      "quantity": 0,
      "filled": 0,
      "kind": "string",
      "premiumCents": 0,
      "premiumBps": 0,
      "floorCents": 0,
      "capCents": 0,
      "peg": "string",
      "funding": "string",
      "orderId": "string",
      "status": "string",
      "pulledReason": "string",
      "lastPriceCents": 0,
      "lastSpotCents": 0,
      "pricedAt": "string",
      "familyPegId": "string",
      "createdAt": "string",
      "updatedAt": "string"
    }
  ],
  "resting": 0,
  "createdAt": "string",
  "updatedAt": "string"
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
curl -X POST "https://crossly.net/api/v1/vault-markets/bullion/family-pegs" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/bullion/family-pegs', {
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
    "https://crossly.net/api/v1/vault-markets/bullion/family-pegs",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/bullion/family-pegs", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/bullion/family-pegs');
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

uri = URI('https://crossly.net/api/v1/vault-markets/bullion/family-pegs')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/bullion/family-pegs"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketbullionfamilypeg](https://crossly.net/docs/ref-createvaultmarketbullionfamilypeg). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
