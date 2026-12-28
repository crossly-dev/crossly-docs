<!-- Synced from https://crossly.net/docs/ref-updatefieldrule.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Update a field rule.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatefieldrule](https://crossly.net/docs/ref-updatefieldrule)**, the always-current version.

## Update a field rule.

**`PATCH https://crossly.net/api/v1/field-rules/{id}`** — Update a field rule.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | no |  |
| `accountSlot` | number | no |  |
| `position` | number | no |  |
| `enabled` | boolean | no |  |
| `target` | string | no | One of: `description` \| `title` \| `attribute` \| `item_specific`. |
| `targetKey` | string | no |  |
| `conditions` | object | no |  |
| `conditions.match` | string | no | One of: `all` \| `any`. |
| `conditions.items` | CreateFieldRuleRequestConditionsItems[] | no |  |
| `conditions.items.field` | string | yes | One of: `condition` \| `description` \| `brand` \| `category` \| `title` \| `price` \| `size` \| `tag` \| `sku` \| `material` \| `color`. |
| `conditions.items.op` | string | yes | One of: `in` \| `matches` \| `eq` \| `gt` \| `gte` \| `lt` \| `lte` \| `between` \| `contains` \| `not_contains` \| `starts_with` \| `ends_with` \| `not_in` \| `is_empty` \| `equals` \| `not_equals` \| `is_not_empty`. |
| `conditions.items.value` |  | no | Text, a number (price, in DOLLARS), or a list for in / not_in. |
| `conditions.items.valueMax` | number | no | Upper bound for `between` (price, DOLLARS, inclusive). |
| `actions` | UpdateFieldRuleRequestActionsItem[] | no |  |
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
| `stopAfter` | boolean | no |  |

```json
{
  "name": "string",
  "accountSlot": 0,
  "position": 0,
  "enabled": true,
  "target": "description",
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
  "stopAfter": true
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/field-rules`.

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
curl -X PATCH "https://crossly.net/api/v1/field-rules/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","accountSlot":0,"position":0,"enabled":true,"target":"description","targetKey":"string","conditions":{"match":"all","items":[{"field":"condition","op":"in","value":{},"valueMax":0}]},"actions":[{"type":"string","value":"string","template":"string","separator":"string","find":"string","replace":"string","mode":"literal","caseSensitive":true,"pattern":"string","group":0,"onNoMatch":"clear","entries":[{}],"match":"substring","fallback":"string","max":0,"ellipsis":true}],"stopAfter":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/field-rules/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","accountSlot":0,"position":0,"enabled":true,"target":"description","targetKey":"string","conditions":{"match":"all","items":[{"field":"condition","op":"in","value":{},"valueMax":0}]},"actions":[{"type":"string","value":"string","template":"string","separator":"string","find":"string","replace":"string","mode":"literal","caseSensitive":true,"pattern":"string","group":0,"onNoMatch":"clear","entries":[{}],"match":"substring","fallback":"string","max":0,"ellipsis":true}],"stopAfter":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/field-rules/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "accountSlot": 0, "position": 0, "enabled": True, "target": "description", "targetKey": "string", "conditions": {"match": "all", "items": [{"field": "condition", "op": "in", "value": {}, "valueMax": 0}]}, "actions": [{"type": "string", "value": "string", "template": "string", "separator": "string", "find": "string", "replace": "string", "mode": "literal", "caseSensitive": True, "pattern": "string", "group": 0, "onNoMatch": "clear", "entries": [{}], "match": "substring", "fallback": "string", "max": 0, "ellipsis": True}], "stopAfter": True},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/field-rules/{id}", strings.NewReader(`{"name":"string","accountSlot":0,"position":0,"enabled":true,"target":"description","targetKey":"string","conditions":{"match":"all","items":[{"field":"condition","op":"in","value":{},"valueMax":0}]},"actions":[{"type":"string","value":"string","template":"string","separator":"string","find":"string","replace":"string","mode":"literal","caseSensitive":true,"pattern":"string","group":0,"onNoMatch":"clear","entries":[{}],"match":"substring","fallback":"string","max":0,"ellipsis":true}],"stopAfter":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/field-rules/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","accountSlot":0,"position":0,"enabled":true,"target":"description","targetKey":"string","conditions":{"match":"all","items":[{"field":"condition","op":"in","value":{},"valueMax":0}]},"actions":[{"type":"string","value":"string","template":"string","separator":"string","find":"string","replace":"string","mode":"literal","caseSensitive":true,"pattern":"string","group":0,"onNoMatch":"clear","entries":[{}],"match":"substring","fallback":"string","max":0,"ellipsis":true}],"stopAfter":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/field-rules/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","accountSlot":0,"position":0,"enabled":true,"target":"description","targetKey":"string","conditions":{"match":"all","items":[{"field":"condition","op":"in","value":{},"valueMax":0}]},"actions":[{"type":"string","value":"string","template":"string","separator":"string","find":"string","replace":"string","mode":"literal","caseSensitive":true,"pattern":"string","group":0,"onNoMatch":"clear","entries":[{}],"match":"substring","fallback":"string","max":0,"ellipsis":true}],"stopAfter":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/field-rules/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"name\":\"string\",\"accountSlot\":0,\"position\":0,\"enabled\":true,\"target\":\"description\",\"targetKey\":\"string\",\"conditions\":{\"match\":\"all\",\"items\":[{\"field\":\"condition\",\"op\":\"in\",\"value\":{},\"valueMax\":0}]},\"actions\":[{\"type\":\"string\",\"value\":\"string\",\"template\":\"string\",\"separator\":\"string\",\"find\":\"string\",\"replace\":\"string\",\"mode\":\"literal\",\"caseSensitive\":true,\"pattern\":\"string\",\"group\":0,\"onNoMatch\":\"clear\",\"entries\":[{}],\"match\":\"substring\",\"fallback\":\"string\",\"max\":0,\"ellipsis\":true}],\"stopAfter\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatefieldrule](https://crossly.net/docs/ref-updatefieldrule). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
