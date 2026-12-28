<!-- Synced from https://crossly.net/docs/ref-createstorefrontconsignmentconsignorpayout.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Mark money paid to a consignor (`amountCents`, at most what is owed). `method` manual (default) or stripe_connect_transfer with the `stripeTransferId` you made.

> Read this page on crossly.net: **[crossly.net/docs/ref-createstorefrontconsignmentconsignorpayout](https://crossly.net/docs/ref-createstorefrontconsignmentconsignorpayout)**, the always-current version.

## Mark money paid to a consignor (`amountCents`, at most what is owed). `method` manual (default) or stripe_connect_transfer with the `stripeTransferId` you made.

**`POST https://crossly.net/api/v1/storefront/consignment/consignors/{id}/payouts`** — Mark money paid to a consignor (`amountCents`, at most what is owed). `method` manual (default) or stripe_connect_transfer with the `stripeTransferId` you made.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `amountCents` | number | yes |  |
| `method` | string | no | One of: `manual` \| `stripe_connect_transfer`. |
| `stripeTransferId` | string | no | The Stripe transfer (tr_…) when the money went through Stripe Connect. |
| `note` | string | no |  |
| `paidAt` | string | no |  |

```json
{
  "amountCents": 0,
  "method": "manual",
  "stripeTransferId": "string",
  "note": "string",
  "paidAt": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.amountCents` | number | yes |  |
| `data.method` | string | yes | One of: `manual` \| `stripe_connect_transfer`. |
| `data.note` | string | no |  |
| `data.paidAt` | string | yes |  |
| `data.stripeTransferId` | string | no |  |

```json
{
  "data": {
    "id": "string",
    "amountCents": 0,
    "method": "manual",
    "note": "string",
    "paidAt": "string",
    "stripeTransferId": "string"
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
curl -X POST "https://crossly.net/api/v1/storefront/consignment/consignors/{id}/payouts" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"amountCents":0,"method":"manual","stripeTransferId":"string","note":"string","paidAt":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront/consignment/consignors/{id}/payouts', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"amountCents":0,"method":"manual","stripeTransferId":"string","note":"string","paidAt":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/storefront/consignment/consignors/{id}/payouts",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"amountCents": 0, "method": "manual", "stripeTransferId": "string", "note": "string", "paidAt": "string"},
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
	"strings"
)

func main() {
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/storefront/consignment/consignors/{id}/payouts", strings.NewReader(`{"amountCents":0,"method":"manual","stripeTransferId":"string","note":"string","paidAt":"string"}`))
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
	req.Header.Set("Content-Type", "application/json")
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront/consignment/consignors/{id}/payouts');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"amountCents":0,"method":"manual","stripeTransferId":"string","note":"string","paidAt":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/storefront/consignment/consignors/{id}/payouts')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"amountCents":0,"method":"manual","stripeTransferId":"string","note":"string","paidAt":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/storefront/consignment/consignors/{id}/payouts"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"amountCents\":0,\"method\":\"manual\",\"stripeTransferId\":\"string\",\"note\":\"string\",\"paidAt\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createstorefrontconsignmentconsignorpayout](https://crossly.net/docs/ref-createstorefrontconsignmentconsignorpayout). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
