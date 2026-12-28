<!-- Synced from https://crossly.net/docs/ref-getbookreceiptinboxreceipt.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Receipts emailed to your receipt inbox, newest first, with the pre-filled vendor, amount (cents), date, suggested Schedule C category and the attachment link. status pending (default), accepted or dismissed. Paged.

> Read this page on crossly.net: **[crossly.net/docs/ref-getbookreceiptinboxreceipt](https://crossly.net/docs/ref-getbookreceiptinboxreceipt)**, the always-current version.

## Receipts emailed to your receipt inbox, newest first, with the pre-filled vendor, amount (cents), date, suggested Schedule C category and the attachment link. status pending (default), accepted or dismissed. Paged.

**`GET https://crossly.net/api/v1/books/receipt-inbox/receipts`** — Receipts emailed to your receipt inbox, newest first, with the pre-filled vendor, amount (cents), date, suggested Schedule C category and the attachment link. status pending (default), accepted or dismissed. Paged.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `status` | query | string | no |  |
| `page` | query | integer | no |  |
| `size` | query | integer | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.items` | CreateBookReceiptInboxReceiptAcceptResponseDataReceipt[] | yes |  |
| `data.items.id` | string | yes |  |
| `data.items.status` | string | yes | One of: `pending` \| `accepted` \| `dismissed`. |
| `data.items.via` | string | yes | One of: `inbox` \| `forward`. |
| `data.items.fromAddress` | string | no |  |
| `data.items.fromDomain` | string | no |  |
| `data.items.subject` | string | no |  |
| `data.items.receivedAt` | string | yes |  |
| `data.items.vendor` | string | no |  |
| `data.items.amountCents` | number | no |  |
| `data.items.date` | string | no |  |
| `data.items.suggestedCategory` | string | no |  |
| `data.items.suggestedCategoryLabel` | string | no |  |
| `data.items.scheduleCLine` | string | no |  |
| `data.items.attachmentUrl` | string | no |  |
| `data.items.attachmentType` | string | no |  |
| `data.items.attachmentName` | string | no |  |
| `data.items.expenseId` | string | no |  |
| `data.items.decidedAt` | string | no |  |
| `data.page` | object | yes |  |
| `data.page.page` | number | yes |  |
| `data.page.size` | number | yes |  |
| `data.page.total` | number | yes |  |

```json
{
  "data": {
    "items": [
      {
        "id": "string",
        "status": "pending",
        "via": "inbox",
        "fromAddress": "string",
        "fromDomain": "string",
        "subject": "string",
        "receivedAt": "string",
        "vendor": "string",
        "amountCents": 0,
        "date": "string",
        "suggestedCategory": "string",
        "suggestedCategoryLabel": "string",
        "scheduleCLine": "string",
        "attachmentUrl": "string",
        "attachmentType": "string",
        "attachmentName": "string",
        "expenseId": "string",
        "decidedAt": "string"
      }
    ],
    "page": {
      "page": 0,
      "size": 0,
      "total": 0
    }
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
curl -X GET "https://crossly.net/api/v1/books/receipt-inbox/receipts" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/books/receipt-inbox/receipts', {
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
    "https://crossly.net/api/v1/books/receipt-inbox/receipts",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/books/receipt-inbox/receipts", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/books/receipt-inbox/receipts');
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

uri = URI('https://crossly.net/api/v1/books/receipt-inbox/receipts')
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
    .uri(URI.create("https://crossly.net/api/v1/books/receipt-inbox/receipts"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getbookreceiptinboxreceipt](https://crossly.net/docs/ref-getbookreceiptinboxreceipt). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
