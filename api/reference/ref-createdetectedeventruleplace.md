<!-- Synced from https://crossly.net/docs/ref-createdetectedeventruleplace.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Save one rule and the whole evaluation order in one transaction: rule.id is an existing id (replace) or any new client id (create); ids is every rule id top-down, naming the rule by that id. Returns the stored rule and the list.

> Read this page on crossly.net: **[crossly.net/docs/ref-createdetectedeventruleplace](https://crossly.net/docs/ref-createdetectedeventruleplace)**, the always-current version.

## Save one rule and the whole evaluation order in one transaction: rule.id is an existing id (replace) or any new client id (create); ids is every rule id top-down, naming the rule by that id. Returns the stored rule and the list.

**`POST https://crossly.net/api/v1/detected-events/rules/place`** — Save one rule and the whole evaluation order in one transaction: rule.id is an existing id (replace) or any new client id (create); ids is every rule id top-down, naming the rule by that id. Returns the stored rule and the list.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `rule` | object | yes |  |
| `rule.name` | string | yes |  |
| `rule.enabled` | boolean | no |  |
| `rule.order` | integer | no | Evaluation position, lowest first; omit on create to auto-place. |
| `rule.filter` | object | yes | { kinds: DetectedEventKind[], platforms?, accounts?, apps?, tags?, itemIds? } |
| `rule.when` | object | no | Condition AST: { and } \| { or } \| { not } \| { const } \| { field, op, value? } |
| `rule.then` | object[] | yes | Actions: { type, params? } |
| `rule.else` | object[] | no |  |
| `rule.continue` | boolean | no |  |
| `rule.allowWeakEvidence` | boolean | no |  |
| `rule.loosen` | object | no |  |
| `rule.target` | object | no |  |
| `rule.candidatePool` | object | no |  |
| `rule.meta` | object | no | Client-owned data stored with the rule as is (ignored by evaluation). |
| `ids` | string[] | yes |  |

```json
{
  "rule": {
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
  },
  "ids": [
    "string"
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.rule` | object | yes |  |
| `data.rule.id` | string | yes |  |
| `data.rule.name` | string | yes |  |
| `data.rule.enabled` | boolean | yes |  |
| `data.rule.order` | number | yes |  |
| `data.rule.filter` | object | yes |  |
| `data.rule.then` | object[] | yes |  |
| `data.rule.else` | object[] | no |  |
| `data.rule.continue` | boolean | no |  |
| `data.rule.allowWeakEvidence` | boolean | no | Guard 1 grant: destructive actions may run on a similarity match / fuzzy correlation / bare email. |
| `data.rule.loosen` | object | no | Guard 2/3 loosening: act on backfill events; act on a stale catch-up as written. |
| `data.rule.candidatePool` | object | no |  |
| `data.rule.source` | string | no | One of: `default` \| `legacy` \| `seller`. |
| `data.rule.defaultKey` | string | no | Default rules: the default this rule restores on "reset". |
| `data.rule.meta` | object | no | Client-owned passthrough (the grid's `meta.grid` split state); stored with the rule, ignored by the resolver. |
| `data.items` | CreateDetectedEventRulePlaceResponseDataItems[] | yes |  |
| `data.items.id` | string | yes |  |
| `data.items.name` | string | yes |  |
| `data.items.enabled` | boolean | yes |  |
| `data.items.order` | number | yes |  |
| `data.items.filter` | object | yes |  |
| `data.items.then` | object[] | yes |  |
| `data.items.else` | object[] | no |  |
| `data.items.continue` | boolean | no |  |
| `data.items.allowWeakEvidence` | boolean | no | Guard 1 grant: destructive actions may run on a similarity match / fuzzy correlation / bare email. |
| `data.items.loosen` | object | no | Guard 2/3 loosening: act on backfill events; act on a stale catch-up as written. |
| `data.items.candidatePool` | object | no |  |
| `data.items.source` | string | no | One of: `default` \| `legacy` \| `seller`. |
| `data.items.defaultKey` | string | no | Default rules: the default this rule restores on "reset". |
| `data.items.meta` | object | no | Client-owned passthrough (the grid's `meta.grid` split state); stored with the rule, ignored by the resolver. |

```json
{
  "data": {
    "rule": {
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
    },
    "items": [
      {
        "id": "string",
        "name": "string",
        "enabled": true,
        "order": 0,
        "filter": {},
        "then": [
          {}
        ],
        "else": [
          {}
        ],
        "continue": true,
        "allowWeakEvidence": true,
        "loosen": {},
        "candidatePool": {},
        "source": "default",
        "defaultKey": "string",
        "meta": {}
      }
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
curl -X POST "https://crossly.net/api/v1/detected-events/rules/place" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"rule":{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}},"ids":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/rules/place', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"rule":{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}},"ids":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/detected-events/rules/place",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"rule": {"name": "string", "enabled": True, "order": 0, "filter": {}, "when": {}, "then": [{}], "else": [{}], "continue": True, "allowWeakEvidence": True, "loosen": {}, "target": {}, "candidatePool": {}, "meta": {}}, "ids": ["string"]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/detected-events/rules/place", strings.NewReader(`{"rule":{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}},"ids":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/rules/place');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"rule":{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}},"ids":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/detected-events/rules/place')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"rule":{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}},"ids":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/rules/place"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"rule\":{\"name\":\"string\",\"enabled\":true,\"order\":0,\"filter\":{},\"when\":{},\"then\":[{}],\"else\":[{}],\"continue\":true,\"allowWeakEvidence\":true,\"loosen\":{},\"target\":{},\"candidatePool\":{},\"meta\":{}},\"ids\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createdetectedeventruleplace](https://crossly.net/docs/ref-createdetectedeventruleplace). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
