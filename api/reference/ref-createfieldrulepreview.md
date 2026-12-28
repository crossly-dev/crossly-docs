<!-- Synced from https://crossly.net/docs/ref-createfieldrulepreview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Preview field-rule output for a listing on one channel.

> Read this page on crossly.net: **[crossly.net/docs/ref-createfieldrulepreview](https://crossly.net/docs/ref-createfieldrulepreview)**, the always-current version.

## Preview field-rule output for a listing on one channel.

**`POST https://crossly.net/api/v1/field-rules/preview`** — Preview field-rule output for a listing on one channel.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `platform` | string | yes |  |
| `accountSlot` | number | no |  |
| `listingId` | string | no | Preview against a real listing… |
| `sample` | object | no | …or an inline sample (title/description/brand/price/category/tags/…). |
| `rules` | CreateFieldRulePreviewRequestRules[] | no | Unsaved draft rules to preview instead of the stored ones. |
| `rules.name` | string | yes |  |
| `rules.platform` | string | yes |  |
| `rules.target` | string | yes | One of: `description` \| `title` \| `attribute` \| `item_specific`. |
| `rules.actions` | object[] | yes |  |
| `rules.accountSlot` | number | no |  |
| `rules.position` | number | no |  |
| `rules.enabled` | boolean | no |  |
| `rules.targetKey` | string | no |  |
| `rules.conditions` | object | no |  |
| `rules.conditions.match` | string | no | One of: `all` \| `any`. |
| `rules.conditions.items` | object[] | no |  |
| `rules.stopAfter` | boolean | no |  |

```json
{
  "platform": "string",
  "accountSlot": 0,
  "listingId": "string",
  "sample": {},
  "rules": [
    {
      "name": "string",
      "platform": "string",
      "target": "description",
      "actions": [
        {}
      ],
      "accountSlot": 0,
      "position": 0,
      "enabled": true,
      "targetKey": "string",
      "conditions": {
        "match": "all",
        "items": [
          {}
        ]
      },
      "stopAfter": true
    }
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.fields` | object | yes |  |
| `data.fields.title` | string | yes |  |
| `data.fields.description` | string | yes |  |
| `data.fields.attributes` | object | yes |  |
| `data.fields.itemSpecifics` | object | yes |  |
| `data.changed` | string[] | yes | Field keys (see RuleTrace.field) a rule actually changed. |
| `data.trimmed` | string[] | yes | Field keys that were cut to the platform's length limit after the rules ran. |
| `data.trace` | CreateFieldRulePreviewResponseDataTrace[] | yes |  |
| `data.trace.ruleId` | string | yes |  |
| `data.trace.name` | string | yes |  |
| `data.trace.field` | string | yes | "title" \| "description" \| "attribute:brand" \| "item_specific:Department". |
| `data.trace.status` | string | yes | One of: `applied` \| `no_match` \| `overridden` \| `disabled` \| `unchanged`. |
| `data.trace.before` | string | no |  |
| `data.trace.after` | string | no |  |
| `data.trace.errors` | string[] | no |  |

```json
{
  "data": {
    "fields": {
      "title": "string",
      "description": "string",
      "attributes": {},
      "itemSpecifics": {}
    },
    "changed": [
      "string"
    ],
    "trimmed": [
      "string"
    ],
    "trace": [
      {
        "ruleId": "string",
        "name": "string",
        "field": "string",
        "status": "applied",
        "before": "string",
        "after": "string",
        "errors": [
          "string"
        ]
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
curl -X POST "https://crossly.net/api/v1/field-rules/preview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"platform":"string","accountSlot":0,"listingId":"string","sample":{},"rules":[{"name":"string","platform":"string","target":"description","actions":[{}],"accountSlot":0,"position":0,"enabled":true,"targetKey":"string","conditions":{"match":"all","items":[{}]},"stopAfter":true}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/field-rules/preview', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"platform":"string","accountSlot":0,"listingId":"string","sample":{},"rules":[{"name":"string","platform":"string","target":"description","actions":[{}],"accountSlot":0,"position":0,"enabled":true,"targetKey":"string","conditions":{"match":"all","items":[{}]},"stopAfter":true}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/field-rules/preview",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"platform": "string", "accountSlot": 0, "listingId": "string", "sample": {}, "rules": [{"name": "string", "platform": "string", "target": "description", "actions": [{}], "accountSlot": 0, "position": 0, "enabled": True, "targetKey": "string", "conditions": {"match": "all", "items": [{}]}, "stopAfter": True}]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/field-rules/preview", strings.NewReader(`{"platform":"string","accountSlot":0,"listingId":"string","sample":{},"rules":[{"name":"string","platform":"string","target":"description","actions":[{}],"accountSlot":0,"position":0,"enabled":true,"targetKey":"string","conditions":{"match":"all","items":[{}]},"stopAfter":true}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/field-rules/preview');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"platform":"string","accountSlot":0,"listingId":"string","sample":{},"rules":[{"name":"string","platform":"string","target":"description","actions":[{}],"accountSlot":0,"position":0,"enabled":true,"targetKey":"string","conditions":{"match":"all","items":[{}]},"stopAfter":true}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/field-rules/preview')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"platform":"string","accountSlot":0,"listingId":"string","sample":{},"rules":[{"name":"string","platform":"string","target":"description","actions":[{}],"accountSlot":0,"position":0,"enabled":true,"targetKey":"string","conditions":{"match":"all","items":[{}]},"stopAfter":true}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/field-rules/preview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"platform\":\"string\",\"accountSlot\":0,\"listingId\":\"string\",\"sample\":{},\"rules\":[{\"name\":\"string\",\"platform\":\"string\",\"target\":\"description\",\"actions\":[{}],\"accountSlot\":0,\"position\":0,\"enabled\":true,\"targetKey\":\"string\",\"conditions\":{\"match\":\"all\",\"items\":[{}]},\"stopAfter\":true}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createfieldrulepreview](https://crossly.net/docs/ref-createfieldrulepreview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
