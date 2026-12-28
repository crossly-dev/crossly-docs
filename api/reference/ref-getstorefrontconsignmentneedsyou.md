<!-- Synced from https://crossly.net/docs/ref-getstorefrontconsignmentneedsyou.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What waits on you: intakes to review and consigned items unsold past their agreement’s duration (each with the action the agreement names).

> Read this page on crossly.net: **[crossly.net/docs/ref-getstorefrontconsignmentneedsyou](https://crossly.net/docs/ref-getstorefrontconsignmentneedsyou)**, the always-current version.

## What waits on you: intakes to review and consigned items unsold past their agreement’s duration (each with the action the agreement names).

**`GET https://crossly.net/api/v1/storefront/consignment/needs-you`** — What waits on you: intakes to review and consigned items unsold past their agreement’s duration (each with the action the agreement names).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `limit` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.due` | GetStorefrontConsignmentNeedsYouResponseDataDue[] | yes |  |
| `data.due.itemId` | string | yes |  |
| `data.due.title` | string | yes |  |
| `data.due.image` | string | no |  |
| `data.due.consignorId` | string | yes |  |
| `data.due.consignorName` | string | yes |  |
| `data.due.dueAt` | string | yes |  |
| `data.due.daysOver` | number | yes |  |
| `data.due.unsoldAction` | string | yes | One of: `reduce` \| `return` \| `buyout` \| `donate`. |
| `data.due.minPriceCents` | number | no |  |
| `data.pendingIntakes` | number | yes |  |
| `data.dueItems` | number | yes |  |

```json
{
  "data": {
    "due": [
      {
        "itemId": "string",
        "title": "string",
        "image": "string",
        "consignorId": "string",
        "consignorName": "string",
        "dueAt": "string",
        "daysOver": 0,
        "unsoldAction": "reduce",
        "minPriceCents": 0
      }
    ],
    "pendingIntakes": 0,
    "dueItems": 0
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
curl -X GET "https://crossly.net/api/v1/storefront/consignment/needs-you" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront/consignment/needs-you', {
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
    "https://crossly.net/api/v1/storefront/consignment/needs-you",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/storefront/consignment/needs-you", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront/consignment/needs-you');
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

uri = URI('https://crossly.net/api/v1/storefront/consignment/needs-you')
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
    .uri(URI.create("https://crossly.net/api/v1/storefront/consignment/needs-you"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getstorefrontconsignmentneedsyou](https://crossly.net/docs/ref-getstorefrontconsignmentneedsyou). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
