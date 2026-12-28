<!-- Synced from https://crossly.net/docs/ref-getvaultmarketrfq.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One quote request: the requester sees every answer (anonymous); a responder sees the request and their own answer.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketrfq](https://crossly.net/docs/ref-getvaultmarketrfq)**, the always-current version.

## One quote request: the requester sees every answer (anonymous); a responder sees the request and their own answer.

**`GET https://crossly.net/api/v1/vault-markets/rfq/{id}`** — One quote request: the requester sees every answer (anonymous); a responder sees the request and their own answer.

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
| `responses` | CreateVaultMarketRfqRespondResponse[] | yes |  |
| `responses.mine` | boolean | no |  |
| `responses.id` | string | yes |  |
| `responses.priceCents` | number | yes |  |
| `responses.quantity` | number | yes |  |
| `responses.status` | string | yes |  |
| `responses.expiresAt` | string | yes |  |
| `responses.createdAt` | string | yes |  |
| `limitCents` | number | no |  |
| `funding` | string | no |  |
| `blockId` | string | no |  |
| `failReason` | string | no |  |
| `id` | string | yes |  |
| `bookKey` | string | yes |  |
| `key` | object | no |  |
| `key.variantId` | string | yes |  |
| `key.condition` | string | yes |  |
| `key.gradeKey` | string | no |  |
| `side` | string | yes | One of: `buy` \| `sell`. |
| `quantity` | number | yes |  |
| `status` | string | yes |  |
| `expiresAt` | string | yes |  |
| `createdAt` | string | yes |  |
| `closedAt` | string | no |  |

```json
{
  "responses": [
    {
      "mine": true,
      "id": "string",
      "priceCents": 0,
      "quantity": 0,
      "status": "string",
      "expiresAt": "string",
      "createdAt": "string"
    }
  ],
  "limitCents": 0,
  "funding": "string",
  "blockId": "string",
  "failReason": "string",
  "id": "string",
  "bookKey": "string",
  "key": {
    "variantId": "string",
    "condition": "string",
    "gradeKey": "string"
  },
  "side": "buy",
  "quantity": 0,
  "status": "string",
  "expiresAt": "string",
  "createdAt": "string",
  "closedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/rfq/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/rfq/{id}', {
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
    "https://crossly.net/api/v1/vault-markets/rfq/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/rfq/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/rfq/{id}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/rfq/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/rfq/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketrfq](https://crossly.net/docs/ref-getvaultmarketrfq). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
