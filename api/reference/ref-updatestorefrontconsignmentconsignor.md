<!-- Synced from https://crossly.net/docs/ref-updatestorefrontconsignmentconsignor.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change a consignor’s contact, payout method, notes or default split, or archive them (`archived: true`).

> Read this page on crossly.net: **[crossly.net/docs/ref-updatestorefrontconsignmentconsignor](https://crossly.net/docs/ref-updatestorefrontconsignmentconsignor)**, the always-current version.

## Change a consignor’s contact, payout method, notes or default split, or archive them (`archived: true`).

**`PATCH https://crossly.net/api/v1/storefront/consignment/consignors/{id}`** — Change a consignor’s contact, payout method, notes or default split, or archive them (`archived: true`).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | no |  |
| `email` | string | no |  |
| `notes` | string | no |  |
| `phone` | string | no |  |
| `payoutMethod` | string | no | One of: `manual` \| `stripe_connect_transfer`. |
| `stripeAccountId` | string | no |  |
| `defaultSplitBps` | number | no |  |
| `archived` | boolean | no |  |

```json
{
  "name": "string",
  "email": "string",
  "notes": "string",
  "phone": "string",
  "payoutMethod": "manual",
  "stripeAccountId": "string",
  "defaultSplitBps": 0,
  "archived": true
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/storefront/consignment/consignors`.

```json
{
  "data": {
    "id": "string",
    "name": "string",
    "email": "string",
    "phone": "string",
    "payoutMethod": "manual",
    "stripeAccountOnFile": true,
    "defaultSplitBps": 0,
    "notes": "string",
    "archived": true,
    "createdAt": "string",
    "items": 0,
    "activeItems": 0,
    "soldItems": 0,
    "soldCents": 0,
    "owedCents": 0,
    "paidCents": 0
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
curl -X PATCH "https://crossly.net/api/v1/storefront/consignment/consignors/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","email":"string","notes":"string","phone":"string","payoutMethod":"manual","stripeAccountId":"string","defaultSplitBps":0,"archived":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront/consignment/consignors/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","email":"string","notes":"string","phone":"string","payoutMethod":"manual","stripeAccountId":"string","defaultSplitBps":0,"archived":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/storefront/consignment/consignors/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "email": "string", "notes": "string", "phone": "string", "payoutMethod": "manual", "stripeAccountId": "string", "defaultSplitBps": 0, "archived": True},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/storefront/consignment/consignors/{id}", strings.NewReader(`{"name":"string","email":"string","notes":"string","phone":"string","payoutMethod":"manual","stripeAccountId":"string","defaultSplitBps":0,"archived":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront/consignment/consignors/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","email":"string","notes":"string","phone":"string","payoutMethod":"manual","stripeAccountId":"string","defaultSplitBps":0,"archived":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/storefront/consignment/consignors/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","email":"string","notes":"string","phone":"string","payoutMethod":"manual","stripeAccountId":"string","defaultSplitBps":0,"archived":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/storefront/consignment/consignors/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"name\":\"string\",\"email\":\"string\",\"notes\":\"string\",\"phone\":\"string\",\"payoutMethod\":\"manual\",\"stripeAccountId\":\"string\",\"defaultSplitBps\":0,\"archived\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatestorefrontconsignmentconsignor](https://crossly.net/docs/ref-updatestorefrontconsignmentconsignor). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
