<!-- Synced from https://crossly.net/docs/ref-createlistingcsvimportcommit.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Import a listings CSV, all or nothing: rows without an Id become drafts, rows with one update only the cells that changed (blank cells are left alone). Any row problem is a 400 and nothing is written.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingcsvimportcommit](https://crossly.net/docs/ref-createlistingcsvimportcommit)**, the always-current version.

## Import a listings CSV, all or nothing: rows without an Id become drafts, rows with one update only the cells that changed (blank cells are left alone). Any row problem is a 400 and nothing is written.

**`POST https://crossly.net/api/v1/listings/csv/import/commit`** — Import a listings CSV, all or nothing: rows without an Id become drafts, rows with one update only the cells that changed (blank cells are left alone). Any row problem is a 400 and nothing is written.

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
| `data.createdListingIds` | string[] | yes |  |
| `data.bulkJobIds` | string[] | yes |  |
| `data.changeSetIds` | string[] | yes |  |
| `data.updateErrors` | CreateListingCsvImportCommitResponseDataUpdateErrors[] | yes | Listings a marketplace rule refused at save time (the rest still saved), with why. |
| `data.updateErrors.id` | string | yes |  |
| `data.updateErrors.status` | string | yes | One of: `error` \| `not_found`. |
| `data.updateErrors.error` | string | no |  |
| `data.columns` | CreateListingCsvImportCommitResponseDataColumns[] | yes |  |
| `data.columns.header` | string | yes |  |
| `data.columns.key` | string | no | The column it is read as (null = not read). |
| `data.columns.import` | string | no | One of: `key` \| `read_only` \| `write` \| `create`. |
| `data.rows` | CreateListingCsvImportCommitResponseDataRows[] | yes |  |
| `data.rows.line` | number | yes |  |
| `data.rows.action` | string | yes | One of: `update` \| `unchanged` \| `create`. |
| `data.rows.id` | string | no |  |
| `data.rows.title` | string | no |  |
| `data.unchanged` | number | yes |  |
| `data.totalRows` | number | yes |  |
| `data.creates` | number | yes |  |
| `data.updates` | number | yes |  |
| `data.maxRows` | number | yes |  |

```json
{
  "data": {
    "createdListingIds": [
      "string"
    ],
    "bulkJobIds": [
      "string"
    ],
    "changeSetIds": [
      "string"
    ],
    "updateErrors": [
      {
        "id": "string",
        "status": "error",
        "error": "string"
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
    "unchanged": 0,
    "totalRows": 0,
    "creates": 0,
    "updates": 0,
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
curl -X POST "https://crossly.net/api/v1/listings/csv/import/commit" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"csv":"string","mapping":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/csv/import/commit', {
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
    "https://crossly.net/api/v1/listings/csv/import/commit",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/csv/import/commit", strings.NewReader(`{"csv":"string","mapping":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/csv/import/commit');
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

uri = URI('https://crossly.net/api/v1/listings/csv/import/commit')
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
    .uri(URI.create("https://crossly.net/api/v1/listings/csv/import/commit"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"csv\":\"string\",\"mapping\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingcsvimportcommit](https://crossly.net/docs/ref-createlistingcsvimportcommit). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
