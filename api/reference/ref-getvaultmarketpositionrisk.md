<!-- Synced from https://crossly.net/docs/ref-getvaultmarketpositionrisk.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One position's call and liquidation marks.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketpositionrisk](https://crossly.net/docs/ref-getvaultmarketpositionrisk)**, the always-current version.

## One position's call and liquidation marks.

**`GET https://crossly.net/api/v1/vault-markets/positions/{id}/risk`** — One position's call and liquidation marks.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `distanceToLiquidationBps` | number | no | Signed move from the mark to the liquidation mark (a short's is up, a long's down). |
| `provisional` | boolean | yes |  |
| `callCents` | number | no | The mark at which the position is called (below maintenance). |
| `liquidationCents` | number | no | The mark at which it goes straight to a buy-in / sell-off (half the floor, no grace). |
| `direction` | string | yes | A short is liquidated when the mark rises to it; a long when it falls to it. One of: `at_or_above` \| `at_or_below`. |
| `positionId` | string | yes |  |
| `kind` | string | yes | One of: `short` \| `long`. |
| `status` | string | yes |  |
| `bookKey` | string | yes |  |
| `tier` | string | yes | One of: `thin` \| `closed` \| `standard` \| `deep`. |
| `markCents` | number | no |  |
| `healthBps` | number | no |  |
| `marginState` | string | no | One of: `healthy` \| `call` \| `buy_in`. |
| `maintenanceBps` | number | yes |  |

```json
{
  "distanceToLiquidationBps": 0,
  "provisional": true,
  "callCents": 0,
  "liquidationCents": 0,
  "direction": "at_or_above",
  "positionId": "string",
  "kind": "short",
  "status": "string",
  "bookKey": "string",
  "tier": "thin",
  "markCents": 0,
  "healthBps": 0,
  "marginState": "healthy",
  "maintenanceBps": 0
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
curl -X GET "https://crossly.net/api/v1/vault-markets/positions/{id}/risk" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/positions/{id}/risk', {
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
    "https://crossly.net/api/v1/vault-markets/positions/{id}/risk",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/positions/{id}/risk", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/positions/{id}/risk');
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

uri = URI('https://crossly.net/api/v1/vault-markets/positions/{id}/risk')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/positions/{id}/risk"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketpositionrisk](https://crossly.net/docs/ref-getvaultmarketpositionrisk). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
