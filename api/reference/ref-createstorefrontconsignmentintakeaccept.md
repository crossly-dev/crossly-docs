<!-- Synced from https://crossly.net/docs/ref-createstorefrontconsignmentintakeaccept.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Accept a lot into inventory: one item per `items` entry (else `itemCount` items from the description), for `consignorId` or a new consignor from the sender. Items with photos get a Magic List AI draft (`magicDraft`, default true); nothing is published.

> Read this page on crossly.net: **[crossly.net/docs/ref-createstorefrontconsignmentintakeaccept](https://crossly.net/docs/ref-createstorefrontconsignmentintakeaccept)**, the always-current version.

## Accept a lot into inventory: one item per `items` entry (else `itemCount` items from the description), for `consignorId` or a new consignor from the sender. Items with photos get a Magic List AI draft (`magicDraft`, default true); nothing is published.

**`POST https://crossly.net/api/v1/storefront/consignment/intakes/{id}/accept`** — Accept a lot into inventory: one item per `items` entry (else `itemCount` items from the description), for `consignorId` or a new consignor from the sender. Items with photos get a Magic List AI draft (`magicDraft`, default true); nothing is published.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `consignorId` | string | no | An existing consignor; omitted = a new one from the submitter's name and email, on the store's default terms. |
| `items` | CreateStorefrontConsignmentIntakeAcceptRequestItems[] | no | One inventory item per entry; omitted = `itemCount` items titled from the description. |
| `items.title` | string | yes |  |
| `items.photos` | string[] | no |  |
| `magicDraft` | boolean | no | Start a Magic List AI draft for each item that has photos (default true). |

```json
{
  "consignorId": "string",
  "items": [
    {
      "title": "string",
      "photos": [
        "string"
      ]
    }
  ],
  "magicDraft": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.intake` | object | yes |  |
| `data.intake.id` | string | yes |  |
| `data.intake.status` | string | yes | One of: `pending` \| `accepted` \| `declined`. |
| `data.intake.name` | string | yes |  |
| `data.intake.email` | string | no |  |
| `data.intake.phone` | string | no |  |
| `data.intake.description` | string | yes |  |
| `data.intake.photos` | string[] | yes |  |
| `data.intake.itemCount` | number | yes |  |
| `data.intake.consignorId` | string | no |  |
| `data.intake.itemIds` | string[] | yes |  |
| `data.intake.declineReason` | string | no |  |
| `data.intake.createdAt` | string | yes |  |
| `data.intake.decidedAt` | string | no |  |
| `data.consignorId` | string | yes |  |
| `data.itemIds` | string[] | yes |  |

```json
{
  "data": {
    "intake": {
      "id": "string",
      "status": "pending",
      "name": "string",
      "email": "string",
      "phone": "string",
      "description": "string",
      "photos": [
        "string"
      ],
      "itemCount": 0,
      "consignorId": "string",
      "itemIds": [
        "string"
      ],
      "declineReason": "string",
      "createdAt": "string",
      "decidedAt": "string"
    },
    "consignorId": "string",
    "itemIds": [
      "string"
    ]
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
curl -X POST "https://crossly.net/api/v1/storefront/consignment/intakes/{id}/accept" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"consignorId":"string","items":[{"title":"string","photos":["string"]}],"magicDraft":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront/consignment/intakes/{id}/accept', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"consignorId":"string","items":[{"title":"string","photos":["string"]}],"magicDraft":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/storefront/consignment/intakes/{id}/accept",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"consignorId": "string", "items": [{"title": "string", "photos": ["string"]}], "magicDraft": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/storefront/consignment/intakes/{id}/accept", strings.NewReader(`{"consignorId":"string","items":[{"title":"string","photos":["string"]}],"magicDraft":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront/consignment/intakes/{id}/accept');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"consignorId":"string","items":[{"title":"string","photos":["string"]}],"magicDraft":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/storefront/consignment/intakes/{id}/accept')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"consignorId":"string","items":[{"title":"string","photos":["string"]}],"magicDraft":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/storefront/consignment/intakes/{id}/accept"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"consignorId\":\"string\",\"items\":[{\"title\":\"string\",\"photos\":[\"string\"]}],\"magicDraft\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createstorefrontconsignmentintakeaccept](https://crossly.net/docs/ref-createstorefrontconsignmentintakeaccept). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
