<!-- Synced from https://crossly.net/docs/ref-createintegrationquickbookdocrepost.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Post a failed document, or one deleted or voided in QuickBooks, again (queued with the next sync).

> Read this page on crossly.net: **[crossly.net/docs/ref-createintegrationquickbookdocrepost](https://crossly.net/docs/ref-createintegrationquickbookdocrepost)**, the always-current version.

## Post a failed document, or one deleted or voided in QuickBooks, again (queued with the next sync).

**`POST https://crossly.net/api/v1/integrations/quickbooks/docs/{id}/repost`** — Post a failed document, or one deleted or voided in QuickBooks, again (queued with the next sync).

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
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.kind` | string | yes | One of: `sales_receipt` \| `expense` \| `refund_receipt` \| `fee_refund` \| `journal_entry`. |
| `data.marketplace` | string | no | The marketplace (platform id), or null for a COGS journal entry covering every marketplace. |
| `data.currency` | string | yes |  |
| `data.txnDate` | string | yes | YYYY-MM-DD: the transaction date in QuickBooks. |
| `data.status` | string | yes | One of: `pending` \| `failed` \| `posted` \| `deleted_in_qbo`. |
| `data.total` | number | yes | Signed dollars as posted (a Deposit / refund is the amount returned). |
| `data.saleCount` | number | yes |  |
| `data.docNumber` | string | no |  |
| `data.qboId` | string | no |  |
| `data.qboUrl` | string | no | Opens the transaction in QuickBooks (null until posted). |
| `data.error` | string | no |  |
| `data.attempts` | number | yes |  |
| `data.postedAt` | string | no |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "kind": "sales_receipt",
    "marketplace": "string",
    "currency": "string",
    "txnDate": "string",
    "status": "pending",
    "total": 0,
    "saleCount": 0,
    "docNumber": "string",
    "qboId": "string",
    "qboUrl": "string",
    "error": "string",
    "attempts": 0,
    "postedAt": "string",
    "updatedAt": "string"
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
curl -X POST "https://crossly.net/api/v1/integrations/quickbooks/docs/{id}/repost" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/integrations/quickbooks/docs/{id}/repost', {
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
    "https://crossly.net/api/v1/integrations/quickbooks/docs/{id}/repost",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/integrations/quickbooks/docs/{id}/repost", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/integrations/quickbooks/docs/{id}/repost');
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

uri = URI('https://crossly.net/api/v1/integrations/quickbooks/docs/{id}/repost')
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
    .uri(URI.create("https://crossly.net/api/v1/integrations/quickbooks/docs/{id}/repost"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createintegrationquickbookdocrepost](https://crossly.net/docs/ref-createintegrationquickbookdocrepost). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
