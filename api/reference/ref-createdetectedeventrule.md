<!-- Synced from https://crossly.net/docs/ref-createdetectedeventrule.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a detection rule: which detected events it applies to (filter + optional condition over any event axis) and what Crossly does then (and else). Without order it is placed most-specific-first, above the default set. Returns the stored rule with its id.

> Read this page on crossly.net: **[crossly.net/docs/ref-createdetectedeventrule](https://crossly.net/docs/ref-createdetectedeventrule)**, the always-current version.

## Create a detection rule: which detected events it applies to (filter + optional condition over any event axis) and what Crossly does then (and else). Without order it is placed most-specific-first, above the default set. Returns the stored rule with its id.

**`POST https://crossly.net/api/v1/detected-events/rules`** — Create a detection rule: which detected events it applies to (filter + optional condition over any event axis) and what Crossly does then (and else). Without order it is placed most-specific-first, above the default set. Returns the stored rule with its id.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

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

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.enabled` | boolean | yes |  |
| `data.order` | number | yes |  |
| `data.filter` | object | yes |  |
| `data.filter.kinds` | CreateDetectedEventRuleReorderResponseDataFilterKindsItem[] | yes |  |
| `data.filter.platforms` | string[] | no |  |
| `data.filter.accounts` | string[] | no |  |
| `data.filter.apps` | string[] | no |  |
| `data.filter.tags` | string[] | no |  |
| `data.filter.itemIds` | string[] | no |  |
| `data.filter.storefronts` | string[] | no | The stores this rule applies in (storefront ids); unset = every store of the account. "Copy to other stores…" writes a copy limited to each target store (api-sale detected-events/copy-rule.ts). |
| `data.then` | object[] | yes |  |
| `data.else` | object[] | no |  |
| `data.continue` | boolean | no |  |
| `data.allowWeakEvidence` | boolean | no | Guard 1 grant: destructive actions may run on a similarity match / fuzzy correlation / bare email. |
| `data.loosen` | object | no | Guard 2/3 loosening: act on backfill events; act on a stale catch-up as written. |
| `data.loosen.backfill` | boolean | no |  |
| `data.loosen.staleCatchUp` | boolean | no |  |
| `data.target` | object | no |  |
| `data.target.pick` | string | yes |  |
| `data.target.margin` | number | no |  |
| `data.candidatePool` | object | no |  |
| `data.candidatePool.statuses` | CreateDetectedEventRuleReorderResponseDataCandidatePoolStatusesItem[] | yes |  |
| `data.candidatePool.minStock` | number | yes |  |
| `data.candidatePool.platforms` | string[] | no |  |
| `data.candidatePool.imagePass` | boolean | no | Request the image (CLIP) pass, not only on ambiguous pairs. |
| `data.source` | string | no | One of: `default` \| `legacy` \| `seller`. |
| `data.defaultKey` | string | no | Default rules: the default this rule restores on "reset". |
| `data.meta` | object | no | Client-owned passthrough (the grid's `meta.grid` split state); stored with the rule, ignored by the resolver. |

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
curl -X POST "https://crossly.net/api/v1/detected-events/rules" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/rules', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/detected-events/rules",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/detected-events/rules", strings.NewReader(`{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/rules');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/detected-events/rules')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/rules"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"enabled\":true,\"order\":0,\"filter\":{},\"when\":{},\"then\":[{}],\"else\":[{}],\"continue\":true,\"allowWeakEvidence\":true,\"loosen\":{},\"target\":{},\"candidatePool\":{},\"meta\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createdetectedeventrule](https://crossly.net/docs/ref-createdetectedeventrule). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
