<!-- Synced from https://crossly.net/docs/ref-createfieldrule.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a per-channel field rule.

> Read this page on crossly.net: **[crossly.net/docs/ref-createfieldrule](https://crossly.net/docs/ref-createfieldrule)**, the always-current version.

## Create a per-channel field rule.

**`POST https://crossly.net/api/v1/field-rules`** — Create a per-channel field rule.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `platform` | string | yes |  |
| `target` | string | yes | One of: `description` \| `title` \| `attribute` \| `item_specific`. |
| `actions` | CreateFieldRuleRequestActionsItem[] | yes |  |
| `actions.type` | string | yes |  |
| `actions.value` | string | no |  |
| `actions.template` | string | no |  |
| `actions.separator` | string | no |  |
| `actions.find` | string | no |  |
| `actions.replace` | string | no |  |
| `actions.mode` | string | no | One of: `literal` \| `regex` \| `title` \| `upper` \| `lower` \| `sentence`. |
| `actions.caseSensitive` | boolean | no |  |
| `actions.pattern` | string | no |  |
| `actions.group` | number | no |  |
| `actions.onNoMatch` | string | no | One of: `clear` \| `keep`. |
| `actions.entries` | object[] | no |  |
| `actions.match` | string | no | One of: `substring` \| `whole`. |
| `actions.fallback` | string | no | Used when nothing matched; omit to keep the value as it was. |
| `actions.max` | number | no |  |
| `actions.ellipsis` | boolean | no |  |
| `accountSlot` | number | no |  |
| `position` | number | no |  |
| `enabled` | boolean | no |  |
| `targetKey` | string | no |  |
| `conditions` | object | no |  |
| `conditions.match` | string | no | One of: `all` \| `any`. |
| `conditions.items` | CreateFieldRuleRequestConditionsItems[] | no |  |
| `conditions.items.field` | string | yes | One of: `condition` \| `description` \| `brand` \| `category` \| `title` \| `price` \| `size` \| `tag` \| `sku` \| `material` \| `color`. |
| `conditions.items.op` | string | yes | One of: `in` \| `matches` \| `eq` \| `gt` \| `gte` \| `lt` \| `lte` \| `between` \| `contains` \| `not_contains` \| `starts_with` \| `ends_with` \| `not_in` \| `is_empty` \| `equals` \| `not_equals` \| `is_not_empty`. |
| `conditions.items.value` |  | no | Text, a number (price, in DOLLARS), or a list for in / not_in. |
| `conditions.items.valueMax` | number | no | Upper bound for `between` (price, DOLLARS, inclusive). |
| `stopAfter` | boolean | no |  |

```json
{
  "name": "string",
  "platform": "string",
  "target": "description",
  "actions": [
    {
      "type": "string",
      "value": "string",
      "template": "string",
      "separator": "string",
      "find": "string",
      "replace": "string",
      "mode": "literal",
      "caseSensitive": true,
      "pattern": "string",
      "group": 0,
      "onNoMatch": "clear",
      "entries": [
        {}
      ],
      "match": "substring",
      "fallback": "string",
      "max": 0,
      "ellipsis": true
    }
  ],
  "accountSlot": 0,
  "position": 0,
  "enabled": true,
  "targetKey": "string",
  "conditions": {
    "match": "all",
    "items": [
      {
        "field": "condition",
        "op": "in",
        "value": {},
        "valueMax": 0
      }
    ]
  },
  "stopAfter": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `platform` | string | yes |  |
| `name` | string | yes |  |
| `createdAt` | string | yes |  |
| `updatedAt` | string | yes |  |
| `userId` | string | yes |  |
| `accountSlot` | number | no |  |
| `enabled` | boolean | yes |  |
| `target` | string | yes |  |
| `position` | number | yes |  |
| `targetKey` | string | no |  |
| `stopAfter` | boolean | yes |  |

```json
{
  "id": "string",
  "platform": "string",
  "name": "string",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z",
  "userId": "string",
  "accountSlot": 0,
  "enabled": true,
  "target": "string",
  "position": 0,
  "targetKey": "string",
  "stopAfter": true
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
curl -X POST "https://crossly.net/api/v1/field-rules" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","platform":"string","target":"description","actions":[{"type":"string","value":"string","template":"string","separator":"string","find":"string","replace":"string","mode":"literal","caseSensitive":true,"pattern":"string","group":0,"onNoMatch":"clear","entries":[{}],"match":"substring","fallback":"string","max":0,"ellipsis":true}],"accountSlot":0,"position":0,"enabled":true,"targetKey":"string","conditions":{"match":"all","items":[{"field":"condition","op":"in","value":{},"valueMax":0}]},"stopAfter":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/field-rules', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","platform":"string","target":"description","actions":[{"type":"string","value":"string","template":"string","separator":"string","find":"string","replace":"string","mode":"literal","caseSensitive":true,"pattern":"string","group":0,"onNoMatch":"clear","entries":[{}],"match":"substring","fallback":"string","max":0,"ellipsis":true}],"accountSlot":0,"position":0,"enabled":true,"targetKey":"string","conditions":{"match":"all","items":[{"field":"condition","op":"in","value":{},"valueMax":0}]},"stopAfter":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/field-rules",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "platform": "string", "target": "description", "actions": [{"type": "string", "value": "string", "template": "string", "separator": "string", "find": "string", "replace": "string", "mode": "literal", "caseSensitive": True, "pattern": "string", "group": 0, "onNoMatch": "clear", "entries": [{}], "match": "substring", "fallback": "string", "max": 0, "ellipsis": True}], "accountSlot": 0, "position": 0, "enabled": True, "targetKey": "string", "conditions": {"match": "all", "items": [{"field": "condition", "op": "in", "value": {}, "valueMax": 0}]}, "stopAfter": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/field-rules", strings.NewReader(`{"name":"string","platform":"string","target":"description","actions":[{"type":"string","value":"string","template":"string","separator":"string","find":"string","replace":"string","mode":"literal","caseSensitive":true,"pattern":"string","group":0,"onNoMatch":"clear","entries":[{}],"match":"substring","fallback":"string","max":0,"ellipsis":true}],"accountSlot":0,"position":0,"enabled":true,"targetKey":"string","conditions":{"match":"all","items":[{"field":"condition","op":"in","value":{},"valueMax":0}]},"stopAfter":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/field-rules');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","platform":"string","target":"description","actions":[{"type":"string","value":"string","template":"string","separator":"string","find":"string","replace":"string","mode":"literal","caseSensitive":true,"pattern":"string","group":0,"onNoMatch":"clear","entries":[{}],"match":"substring","fallback":"string","max":0,"ellipsis":true}],"accountSlot":0,"position":0,"enabled":true,"targetKey":"string","conditions":{"match":"all","items":[{"field":"condition","op":"in","value":{},"valueMax":0}]},"stopAfter":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/field-rules')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","platform":"string","target":"description","actions":[{"type":"string","value":"string","template":"string","separator":"string","find":"string","replace":"string","mode":"literal","caseSensitive":true,"pattern":"string","group":0,"onNoMatch":"clear","entries":[{}],"match":"substring","fallback":"string","max":0,"ellipsis":true}],"accountSlot":0,"position":0,"enabled":true,"targetKey":"string","conditions":{"match":"all","items":[{"field":"condition","op":"in","value":{},"valueMax":0}]},"stopAfter":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/field-rules"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"platform\":\"string\",\"target\":\"description\",\"actions\":[{\"type\":\"string\",\"value\":\"string\",\"template\":\"string\",\"separator\":\"string\",\"find\":\"string\",\"replace\":\"string\",\"mode\":\"literal\",\"caseSensitive\":true,\"pattern\":\"string\",\"group\":0,\"onNoMatch\":\"clear\",\"entries\":[{}],\"match\":\"substring\",\"fallback\":\"string\",\"max\":0,\"ellipsis\":true}],\"accountSlot\":0,\"position\":0,\"enabled\":true,\"targetKey\":\"string\",\"conditions\":{\"match\":\"all\",\"items\":[{\"field\":\"condition\",\"op\":\"in\",\"value\":{},\"valueMax\":0}]},\"stopAfter\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createfieldrule](https://crossly.net/docs/ref-createfieldrule). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
