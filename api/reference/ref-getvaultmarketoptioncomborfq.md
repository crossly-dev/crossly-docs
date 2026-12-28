<!-- Synced from https://crossly.net/docs/ref-getvaultmarketoptioncomborfq.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One strategy quote request and its answers (all of them to the requester, your own to a responder).

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketoptioncomborfq](https://crossly.net/docs/ref-getvaultmarketoptioncomborfq)**, the always-current version.

## One strategy quote request and its answers (all of them to the requester, your own to a responder).

**`GET https://crossly.net/api/v1/vault-markets/options/combos/rfq/{id}`** — One strategy quote request and its answers (all of them to the requester, your own to a responder).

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
| `id` | string | yes |  |
| `strategy` | string | yes |  |
| `comboKey` | string | yes |  |
| `legs` | ListVaultMarketOptionCombosItemLegs[] | yes |  |
| `legs.contractId` | string | yes |  |
| `legs.side` | string | yes | One of: `buy` \| `sell`. |
| `legs.ratio` | number | yes |  |
| `side` | string | yes | One of: `buy` \| `sell`. |
| `qtyMilli` | number | yes |  |
| `status` | string | yes | One of: `expired` \| `open` \| `cancelled` \| `filled`. |
| `expiresAt` | string | yes |  |
| `mine` | boolean | yes |  |
| `limitCents` | number | no |  |
| `answers` | GetVaultMarketOptionComboRfqResponseAnswers[] | yes |  |
| `answers.id` | string | yes |  |
| `answers.priceCents` | number | yes |  |
| `answers.status` | string | yes | One of: `expired` \| `live` \| `accepted` \| `withdrawn`. |
| `answers.firmUntil` | string | yes |  |
| `answers.yours` | boolean | yes |  |

```json
{
  "id": "string",
  "strategy": "string",
  "comboKey": "string",
  "legs": [
    {
      "contractId": "string",
      "side": "buy",
      "ratio": 0
    }
  ],
  "side": "buy",
  "qtyMilli": 0,
  "status": "expired",
  "expiresAt": "string",
  "mine": true,
  "limitCents": 0,
  "answers": [
    {
      "id": "string",
      "priceCents": 0,
      "status": "expired",
      "firmUntil": "string",
      "yours": true
    }
  ]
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
curl -X GET "https://crossly.net/api/v1/vault-markets/options/combos/rfq/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/options/combos/rfq/{id}', {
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
    "https://crossly.net/api/v1/vault-markets/options/combos/rfq/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/options/combos/rfq/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/options/combos/rfq/{id}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/options/combos/rfq/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/options/combos/rfq/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketoptioncomborfq](https://crossly.net/docs/ref-getvaultmarketoptioncomborfq). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
