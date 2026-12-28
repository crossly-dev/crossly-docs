<!-- Synced from https://crossly.net/docs/ref-createbookreceiptinboxreceiptaccept.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Book a pending receipt as one expense (source email, the attachment as its receipt). Fields given (date, amountCents, category, vendor, description) replace the pre-fill. Accepting twice answers the same expense.

> Read this page on crossly.net: **[crossly.net/docs/ref-createbookreceiptinboxreceiptaccept](https://crossly.net/docs/ref-createbookreceiptinboxreceiptaccept)**, the always-current version.

## Book a pending receipt as one expense (source email, the attachment as its receipt). Fields given (date, amountCents, category, vendor, description) replace the pre-fill. Accepting twice answers the same expense.

**`POST https://crossly.net/api/v1/books/receipt-inbox/receipts/{id}/accept`** — Book a pending receipt as one expense (source email, the attachment as its receipt). Fields given (date, amountCents, category, vendor, description) replace the pre-fill. Accepting twice answers the same expense.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes | The receipt id (from GET /v1/books/receipt-inbox/receipts). |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.receipt` | object | yes |  |
| `data.receipt.id` | string | yes |  |
| `data.receipt.status` | string | yes | One of: `pending` \| `accepted` \| `dismissed`. |
| `data.receipt.via` | string | yes | One of: `inbox` \| `forward`. |
| `data.receipt.fromAddress` | string | no |  |
| `data.receipt.fromDomain` | string | no |  |
| `data.receipt.subject` | string | no |  |
| `data.receipt.receivedAt` | string | yes |  |
| `data.receipt.vendor` | string | no |  |
| `data.receipt.amountCents` | number | no |  |
| `data.receipt.date` | string | no |  |
| `data.receipt.suggestedCategory` | string | no |  |
| `data.receipt.suggestedCategoryLabel` | string | no |  |
| `data.receipt.scheduleCLine` | string | no |  |
| `data.receipt.attachmentUrl` | string | no |  |
| `data.receipt.attachmentType` | string | no |  |
| `data.receipt.attachmentName` | string | no |  |
| `data.receipt.expenseId` | string | no |  |
| `data.receipt.decidedAt` | string | no |  |
| `data.expense` | object | yes |  |
| `data.expense.id` | string | yes |  |
| `data.expense.date` | string | yes |  |
| `data.expense.amountCents` | number | yes |  |
| `data.expense.category` | string | yes |  |
| `data.expense.categoryLabel` | string | yes |  |
| `data.expense.scheduleCLine` | string | yes |  |
| `data.expense.vendor` | string | no |  |
| `data.expense.description` | string | no |  |
| `data.expense.receiptUrl` | string | no |  |
| `data.expense.recurring` | string | no | One of: `monthly` \| `yearly`. |
| `data.expense.recurringUntil` | string | no |  |
| `data.expense.source` | string | yes |  |
| `data.expense.sourceRef` | string | no | The charge it came from (a billing charge, an interest movement, a grading order); null for manual rows. |
| `data.expense.sourceLabel` | string | yes | Where it came from in words ("Crossly ads", "Entered by you"). |
| `data.expense.crossly` | boolean | yes | Posted by Crossly for its own charge (audit4 D4): read-only, shown with a Crossly badge. |
| `data.expense.possibleDuplicateOf` | object | no | On a new manual expense: a Crossly-posted row it may duplicate (same amount within 3 days). |
| `data.expense.createdAt` | string | no |  |
| `data.expense.updatedAt` | string | no |  |
| `data.expense.occurrences` | number | no | In a listed window: how many times it occurs there and what that totals. |
| `data.expense.amountInRangeCents` | number | no |  |

```json
{
  "data": {
    "receipt": {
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
    },
    "expense": {
      "id": "string",
      "date": "string",
      "amountCents": 0,
      "category": "string",
      "categoryLabel": "string",
      "scheduleCLine": "string",
      "vendor": "string",
      "description": "string",
      "receiptUrl": "string",
      "recurring": "monthly",
      "recurringUntil": "string",
      "source": "string",
      "sourceRef": "string",
      "sourceLabel": "string",
      "crossly": true,
      "possibleDuplicateOf": {
        "id": "string",
        "date": "string",
        "sourceLabel": "string",
        "description": "string"
      },
      "createdAt": "string",
      "updatedAt": "string",
      "occurrences": 0,
      "amountInRangeCents": 0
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
curl -X POST "https://crossly.net/api/v1/books/receipt-inbox/receipts/{id}/accept" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/books/receipt-inbox/receipts/{id}/accept', {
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
    "https://crossly.net/api/v1/books/receipt-inbox/receipts/{id}/accept",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/books/receipt-inbox/receipts/{id}/accept", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/books/receipt-inbox/receipts/{id}/accept');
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

uri = URI('https://crossly.net/api/v1/books/receipt-inbox/receipts/{id}/accept')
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
    .uri(URI.create("https://crossly.net/api/v1/books/receipt-inbox/receipts/{id}/accept"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createbookreceiptinboxreceiptaccept](https://crossly.net/docs/ref-createbookreceiptinboxreceiptaccept). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
