<!-- Synced from https://crossly.net/docs/ref-createlistingcsvimportvalidate.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Check a listings CSV (at most 1000 rows) without writing: drafts it adds, listings it changes, row problems.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingcsvimportvalidate](https://crossly.net/docs/ref-createlistingcsvimportvalidate)**, the always-current version.

## Check a listings CSV (at most 1000 rows) without writing: drafts it adds, listings it changes, row problems.

**`POST https://crossly.net/api/v1/listings/csv/import/validate`** — Check a listings CSV (at most 1000 rows) without writing: drafts it adds, listings it changes, row problems.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `csv` | string | yes | The CSV text, header row included. |
| `mapping` | object | no | Header → column key ("" skips the column). Headers left out are matched automatically. |

```json
{
  "csv": "string",
  "mapping": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.ok` | boolean | yes |  |
| `data.totalRows` | number | yes |  |
| `data.creates` | number | yes |  |
| `data.updates` | number | yes |  |
| `data.unchanged` | number | yes |  |
| `data.issueCount` | number | yes |  |
| `data.issues` | CreateListingCsvImportValidateResponseDataIssues[] | yes |  |
| `data.issues.line` | number | yes | The spreadsheet line (the header is line 1). |
| `data.issues.column` | string | no | The header of the cell at fault, or null for the row as a whole. |
| `data.issues.message` | string | yes |  |
| `data.columns` | CreateListingCsvImportCommitResponseDataColumns[] | yes |  |
| `data.columns.header` | string | yes |  |
| `data.columns.key` | string | no | The column it is read as (null = not read). |
| `data.columns.import` | string | no | One of: `key` \| `read_only` \| `write` \| `create`. |
| `data.rows` | CreateListingCsvImportCommitResponseDataRows[] | yes |  |
| `data.rows.line` | number | yes |  |
| `data.rows.action` | string | yes | One of: `update` \| `unchanged` \| `create`. |
| `data.rows.id` | string | no |  |
| `data.rows.title` | string | no |  |
| `data.maxRows` | number | yes |  |

```json
{
  "data": {
    "ok": true,
    "totalRows": 0,
    "creates": 0,
    "updates": 0,
    "unchanged": 0,
    "issueCount": 0,
    "issues": [
      {
        "line": 0,
        "column": "string",
        "message": "string"
      }
    ],
    "columns": [
      {
        "header": "string",
        "key": "string",
        "import": "key"
      }
    ],
    "rows": [
      {
        "line": 0,
        "action": "update",
        "id": "string",
        "title": "string"
      }
    ],
    "maxRows": 0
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
curl -X POST "https://crossly.net/api/v1/listings/csv/import/validate" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"csv":"string","mapping":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/csv/import/validate', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"csv":"string","mapping":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/csv/import/validate",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"csv": "string", "mapping": {}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/csv/import/validate", strings.NewReader(`{"csv":"string","mapping":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/csv/import/validate');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"csv":"string","mapping":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/csv/import/validate')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"csv":"string","mapping":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/csv/import/validate"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"csv\":\"string\",\"mapping\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingcsvimportvalidate](https://crossly.net/docs/ref-createlistingcsvimportvalidate). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
