<!-- Synced from https://crossly.net/docs/ref-createdetectedeventruleresetdefault.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Drop your edits of the shipped default rules (keys, or all when omitted). Returns the list.

> Read this page on crossly.net: **[crossly.net/docs/ref-createdetectedeventruleresetdefault](https://crossly.net/docs/ref-createdetectedeventruleresetdefault)**, the always-current version.

## Drop your edits of the shipped default rules (keys, or all when omitted). Returns the list.

**`POST https://crossly.net/api/v1/detected-events/rules/reset-defaults`** — Drop your edits of the shipped default rules (keys, or all when omitted). Returns the list.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `keys` | string[] | no |  |

```json
{
  "keys": [
    "string"
  ]
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/detected-events/rules/reorder`.

```json
{
  "data": [
    {
      "id": "string",
      "name": "string",
      "enabled": true,
      "order": 0,
      "filter": {
        "kinds": [
          "sale"
        ],
        "platforms": [
          "string"
        ],
        "accounts": [
          "string"
        ],
        "apps": [
          "string"
        ],
        "tags": [
          "string"
        ],
        "itemIds": [
          "string"
        ],
        "storefronts": [
          "string"
        ]
      },
      "then": [
        {}
      ],
      "else": [
        {}
      ],
      "continue": true,
      "allowWeakEvidence": true,
      "loosen": {
        "backfill": true,
        "staleCatchUp": true
      },
      "candidatePool": {
        "statuses": [
          "active"
        ],
        "minStock": 0,
        "platforms": [
          "string"
        ],
        "imagePass": true
      },
      "source": "default",
      "defaultKey": "string",
      "meta": {}
    }
  ],
  "pagination": {
    "limit": 0,
    "nextCursor": "string",
    "hasMore": true
  },
  "meta": {}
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
curl -X POST "https://crossly.net/api/v1/detected-events/rules/reset-defaults" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"keys":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/rules/reset-defaults', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"keys":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/detected-events/rules/reset-defaults",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"keys": ["string"]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/detected-events/rules/reset-defaults", strings.NewReader(`{"keys":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/rules/reset-defaults');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"keys":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/detected-events/rules/reset-defaults')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"keys":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/rules/reset-defaults"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"keys\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createdetectedeventruleresetdefault](https://crossly.net/docs/ref-createdetectedeventruleresetdefault). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
