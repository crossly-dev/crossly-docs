<!-- Synced from https://crossly.net/docs/ref-createbookexpenseimport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Import expenses from CSV text (`csv`; headers date, amount, category, vendor, note). With commit false (default) answers a preview: each row with its errors and whether it repeats an expense already in the books (same date, amount and vendor) or an earlier row; commit true imports the valid new rows as source csv.

> Read this page on crossly.net: **[crossly.net/docs/ref-createbookexpenseimport](https://crossly.net/docs/ref-createbookexpenseimport)**, the always-current version.

## Import expenses from CSV text (`csv`; headers date, amount, category, vendor, note). With commit false (default) answers a preview: each row with its errors and whether it repeats an expense already in the books (same date, amount and vendor) or an earlier row; commit true imports the valid new rows as source csv.

**`POST https://crossly.net/api/v1/books/expenses/import`** — Import expenses from CSV text (`csv`; headers date, amount, category, vendor, note). With commit false (default) answers a preview: each row with its errors and whether it repeats an expense already in the books (same date, amount and vendor) or an earlier row; commit true imports the valid new rows as source csv.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.rows` | CreateBookExpenseImportResponseDataRows[] | yes |  |
| `data.rows.line` | number | yes | The CSV line the row starts on (the header is line 1). |
| `data.rows.date` | string | no |  |
| `data.rows.amountCents` | number | no |  |
| `data.rows.category` | string | no |  |
| `data.rows.vendor` | string | no |  |
| `data.rows.note` | string | no |  |
| `data.rows.errors` | string[] | yes |  |
| `data.rows.duplicate` | string | no | existing = the books already have this date + amount + vendor; file = an earlier row of this CSV does. One of: `file` \| `existing`. |
| `data.summary` | object | yes |  |
| `data.summary.total` | number | yes |  |
| `data.summary.valid` | number | yes |  |
| `data.summary.invalid` | number | yes |  |
| `data.summary.duplicates` | number | yes |  |
| `data.summary.toImport` | number | yes |  |
| `data.committed` | boolean | yes |  |
| `data.imported` | number | yes | Rows written on a commit (0 on a preview). |

```json
{
  "data": {
    "rows": [
      {
        "line": 0,
        "date": "string",
        "amountCents": 0,
        "category": "string",
        "vendor": "string",
        "note": "string",
        "errors": [
          "string"
        ],
        "duplicate": "file"
      }
    ],
    "summary": {
      "total": 0,
      "valid": 0,
      "invalid": 0,
      "duplicates": 0,
      "toImport": 0
    },
    "committed": true,
    "imported": 0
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
curl -X POST "https://crossly.net/api/v1/books/expenses/import" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/books/expenses/import', {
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
    "https://crossly.net/api/v1/books/expenses/import",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/books/expenses/import", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/books/expenses/import');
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

uri = URI('https://crossly.net/api/v1/books/expenses/import')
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
    .uri(URI.create("https://crossly.net/api/v1/books/expenses/import"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createbookexpenseimport](https://crossly.net/docs/ref-createbookexpenseimport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
