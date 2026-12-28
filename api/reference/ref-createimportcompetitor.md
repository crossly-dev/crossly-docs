<!-- Synced from https://crossly.net/docs/ref-createimportcompetitor.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Import a CSV exported from Vendoo, List Perfectly, Crosslist, Nifty or PrimeLister. Each row is will_create / will_merge (SKU on file) / already_in (its marketplace link is already one of your listings) / over_limit / problem; marketplace links become already-listed records, never relists. Pass dryRun to preview.

> Read this page on crossly.net: **[crossly.net/docs/ref-createimportcompetitor](https://crossly.net/docs/ref-createimportcompetitor)**, the always-current version.

## Import a CSV exported from Vendoo, List Perfectly, Crosslist, Nifty or PrimeLister. Each row is will_create / will_merge (SKU on file) / already_in (its marketplace link is already one of your listings) / over_limit / problem; marketplace links become already-listed records, never relists. Pass dryRun to preview.

**`POST https://crossly.net/api/v1/imports/competitor`** — Import a CSV exported from Vendoo, List Perfectly, Crosslist, Nifty or PrimeLister. Each row is will_create / will_merge (SKU on file) / already_in (its marketplace link is already one of your listings) / over_limit / problem; marketplace links become already-listed records, never relists. Pass dryRun to preview.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `csv` | string | yes | The export file's text, header row included. |
| `tool` | string | no | The tool it came from; omit to read it from the header (400 tool_unknown when the header names none). One of: `vendoo` \| `list_perfectly` \| `crosslist` \| `nifty` \| `primelister`. |
| `dryRun` | boolean | no |  |

```json
{
  "csv": "string",
  "tool": "vendoo",
  "dryRun": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `tool` | string | yes | One of: `vendoo` \| `list_perfectly` \| `crosslist` \| `nifty` \| `primelister`. |
| `toolName` | string | yes |  |
| `detected` | boolean | yes | True when the tool was read from the header rather than given. |
| `dryRun` | boolean | yes |  |
| `totalRows` | number | yes |  |
| `rowsNotRead` | number | yes | Rows past `maxRows`, not read: split the file and import the rest. |
| `counts` | object | yes |  |
| `counts.problem` | number | yes |  |
| `counts.will_create` | number | yes |  |
| `counts.will_merge` | number | yes |  |
| `counts.already_in` | number | yes |  |
| `counts.over_limit` | number | yes |  |
| `linksRegistered` | number | yes | Marketplace links registered as "already listed there" (0 on a dry run). |
| `listingsCreated` | number | yes |  |
| `capacity` | object | yes |  |
| `capacity.limit` | number | no | Items the plan allows per calendar month. `null` = unlimited. |
| `capacity.used` | number | yes | Items already created this month, before this import. |
| `capacity.remaining` | number | no | New items this import may still add. `null` = unlimited. |
| `capacity.tier` | string | yes |  |
| `columns` | object | yes | What the file's headers fed, and what nothing read. |
| `columns.mapped` | object | yes |  |
| `columns.linkHeaders` | string[] | yes |  |
| `columns.unmapped` | string[] | yes |  |
| `rows` | CreateImportCompetitorResponseRows[] | yes |  |
| `rows.line` | number | yes |  |
| `rows.state` | string | yes | One of: `problem` \| `will_create` \| `will_merge` \| `already_in` \| `over_limit`. |
| `rows.title` | string | no |  |
| `rows.sku` | string | no |  |
| `rows.price` | string | no | The price cell as the file wrote it. |
| `rows.links` | object[] | yes |  |
| `rows.message` | string | no |  |
| `rows.itemId` | string | no | The item written (after a commit) or matched (a merge, an already-in row). |
| `rows.listingId` | string | no | The draft listing created, or the listing the row is already in. |
| `maxRows` | number | yes |  |

```json
{
  "tool": "vendoo",
  "toolName": "string",
  "detected": true,
  "dryRun": true,
  "totalRows": 0,
  "rowsNotRead": 0,
  "counts": {
    "problem": 0,
    "will_create": 0,
    "will_merge": 0,
    "already_in": 0,
    "over_limit": 0
  },
  "linksRegistered": 0,
  "listingsCreated": 0,
  "capacity": {
    "limit": 0,
    "used": 0,
    "remaining": 0,
    "tier": "string"
  },
  "columns": {
    "mapped": {},
    "linkHeaders": [
      "string"
    ],
    "unmapped": [
      "string"
    ]
  },
  "rows": [
    {
      "line": 0,
      "state": "problem",
      "title": "string",
      "sku": "string",
      "price": "string",
      "links": [
        {}
      ],
      "message": "string",
      "itemId": "string",
      "listingId": "string"
    }
  ],
  "maxRows": 0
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
curl -X POST "https://crossly.net/api/v1/imports/competitor" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"csv":"string","tool":"vendoo","dryRun":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/imports/competitor', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"csv":"string","tool":"vendoo","dryRun":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/imports/competitor",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"csv": "string", "tool": "vendoo", "dryRun": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/imports/competitor", strings.NewReader(`{"csv":"string","tool":"vendoo","dryRun":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/imports/competitor');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"csv":"string","tool":"vendoo","dryRun":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/imports/competitor')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"csv":"string","tool":"vendoo","dryRun":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/imports/competitor"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"csv\":\"string\",\"tool\":\"vendoo\",\"dryRun\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createimportcompetitor](https://crossly.net/docs/ref-createimportcompetitor). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
