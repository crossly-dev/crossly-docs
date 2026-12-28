<!-- Synced from https://crossly.net/docs/ref-updatedetectedeventrule.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Replace a detection rule. An id default:<key> stores your edit of that shipped default (delete it, or reset-defaults, to go back to the shipped one).

> Read this page on crossly.net: **[crossly.net/docs/ref-updatedetectedeventrule](https://crossly.net/docs/ref-updatedetectedeventrule)**, the always-current version.

## Replace a detection rule. An id default:<key> stores your edit of that shipped default (delete it, or reset-defaults, to go back to the shipped one).

**`PUT https://crossly.net/api/v1/detected-events/rules/{id}`** — Replace a detection rule. An id default:<key> stores your edit of that shipped default (delete it, or reset-defaults, to go back to the shipped one).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `enabled` | boolean | no |  |
| `order` | integer | no | Evaluation position, lowest first; omit on create to auto-place. |
| `filter` | object | yes | { kinds: DetectedEventKind[], platforms?, accounts?, apps?, tags?, itemIds? } |
| `when` | object | no | Condition AST: { and } \| { or } \| { not } \| { const } \| { field, op, value? } |
| `then` | object[] | yes | Actions: { type, params? } |
| `else` | object[] | no |  |
| `continue` | boolean | no |  |
| `allowWeakEvidence` | boolean | no |  |
| `loosen` | object | no |  |
| `target` | object | no |  |
| `candidatePool` | object | no |  |
| `meta` | object | no | Client-owned data stored with the rule as is (ignored by evaluation). |

```json
{
  "name": "string",
  "enabled": true,
  "order": 0,
  "filter": {},
  "when": {},
  "then": [
    {}
  ],
  "else": [
    {}
  ],
  "continue": true,
  "allowWeakEvidence": true,
  "loosen": {},
  "target": {},
  "candidatePool": {},
  "meta": {}
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/detected-events/rules`.

```json
{
  "data": {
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
    "target": {
      "pick": "string",
      "margin": 0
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
curl -X PUT "https://crossly.net/api/v1/detected-events/rules/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/rules/{id}', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/detected-events/rules/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "enabled": True, "order": 0, "filter": {}, "when": {}, "then": [{}], "else": [{}], "continue": True, "allowWeakEvidence": True, "loosen": {}, "target": {}, "candidatePool": {}, "meta": {}},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/detected-events/rules/{id}", strings.NewReader(`{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/rules/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/detected-events/rules/{id}')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/rules/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"name\":\"string\",\"enabled\":true,\"order\":0,\"filter\":{},\"when\":{},\"then\":[{}],\"else\":[{}],\"continue\":true,\"allowWeakEvidence\":true,\"loosen\":{},\"target\":{},\"candidatePool\":{},\"meta\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatedetectedeventrule](https://crossly.net/docs/ref-updatedetectedeventrule). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
