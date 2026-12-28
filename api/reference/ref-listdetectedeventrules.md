<!-- Synced from https://crossly.net/docs/ref-listdetectedeventrules.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The seller's detection rules, top-down in the order they are evaluated (first match wins unless a rule says continue): the seller's own rules, translations of their event-policy rules (source legacy), then the shipped default set (source default, ids default:<key>; a stored edit of a default replaces it). Each rule has a filter (event kinds, platforms, accounts, apps, tags, items), an optional condition over any event axis, the actions it runs (then / else) and its guard loosenings.

> Read this page on crossly.net: **[crossly.net/docs/ref-listdetectedeventrules](https://crossly.net/docs/ref-listdetectedeventrules)**, the always-current version.

## The seller's detection rules, top-down in the order they are evaluated (first match wins unless a rule says continue): the seller's own rules, translations of their event-policy rules (source legacy), then the shipped default set (source default, ids default:<key>; a stored edit of a default replaces it). Each rule has a filter (event kinds, platforms, accounts, apps, tags, items), an optional condition over any event axis, the actions it runs (then / else) and its guard loosenings.

**`GET https://crossly.net/api/v1/detected-events/rules`** — The seller's detection rules, top-down in the order they are evaluated (first match wins unless a rule says continue): the seller's own rules, translations of their event-policy rules (source legacy), then the shipped default set (source default, ids default:<key>; a stored edit of a default replaces it). Each rule has a filter (event kinds, platforms, accounts, apps, tags, items), an optional condition over any event axis, the actions it runs (then / else) and its guard loosenings.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListDetectedEventRulesItem[] | yes | The rows. |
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
| `data.then` | ListDetectedEventRulesItemThenItem[] | yes |  |
| `data.then.type` | string | yes |  |
| `data.then.params` |  | no |  |
| `data.else` | ListDetectedEventRulesItemElseItem[] | no |  |
| `data.else.type` | string | yes |  |
| `data.else.params` |  | no |  |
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
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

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
        {
          "type": "string",
          "params": {}
        }
      ],
      "else": [
        {
          "type": "string",
          "params": {}
        }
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
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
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
curl -X GET "https://crossly.net/api/v1/detected-events/rules" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/rules', {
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
    "https://crossly.net/api/v1/detected-events/rules",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/detected-events/rules", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/rules');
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

uri = URI('https://crossly.net/api/v1/detected-events/rules')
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/rules"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listdetectedeventrules](https://crossly.net/docs/ref-listdetectedeventrules). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
