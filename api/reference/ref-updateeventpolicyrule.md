<!-- Synced from https://crossly.net/docs/ref-updateeventpolicyrule.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Set what Crossly does with one kind of detected event for one kind of item: scope global (scopeValue null), platform (scopeValue = platform id) or app (scopeValue = OAuth app id, app_managed items only). Replaces the rule for the same cell and scope. The action must be one the matrix allows for that cell; import actions exist only for untracked items.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateeventpolicyrule](https://crossly.net/docs/ref-updateeventpolicyrule)**, the always-current version.

## Set what Crossly does with one kind of detected event for one kind of item: scope global (scopeValue null), platform (scopeValue = platform id) or app (scopeValue = OAuth app id, app_managed items only). Replaces the rule for the same cell and scope. The action must be one the matrix allows for that cell; import actions exist only for untracked items.

**`PUT https://crossly.net/api/v1/event-policies/rules`** — Set what Crossly does with one kind of detected event for one kind of item: scope global (scopeValue null), platform (scopeValue = platform id) or app (scopeValue = OAuth app id, app_managed items only). Replaces the rule for the same cell and scope. The action must be one the matrix allows for that cell; import actions exist only for untracked items.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `scope` | string | yes | One of: `global` \| `platform` \| `app`. |
| `scopeValue` | string | no |  |
| `event` | string | yes | One of: `sale` \| `listing_ended` \| `offer` \| `order_cancelled` \| `label_ready` \| `shipped` \| `delivered` \| `refunded` \| `return_opened` \| `payout_sent` \| `message`. |
| `ownership` | string | yes | One of: `crossly` \| `imported` \| `app_managed` \| `other_tool` \| `untracked`. |
| `action` | string | yes | One of: `ignore` \| `notify` \| `review` \| `record` \| `record_and_delist` \| `import_and_record` \| `mark_ended` \| `mark_ended_and_delist` \| `import` \| `apply` \| `apply_and_restock`. |

```json
{
  "scope": "global",
  "scopeValue": "string",
  "event": "sale",
  "ownership": "crossly",
  "action": "ignore"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.scope` | string | yes | One of: `platform` \| `app` \| `global`. |
| `data.scopeValue` | string | no | Platform id (scope `platform`) or OAuth app id (scope `app`); null for `global`. |
| `data.event` | string | yes | One of: `message` \| `sale` \| `refunded` \| `offer` \| `order_cancelled` \| `return_opened` \| `label_ready` \| `shipped` \| `delivered` \| `payout_sent` \| `listing_ended`. |
| `data.ownership` | string | yes | One of: `imported` \| `crossly` \| `other_tool` \| `app_managed` \| `untracked`. |
| `data.action` | string | yes | One of: `ignore` \| `record` \| `notify` \| `review` \| `mark_ended` \| `import` \| `record_and_delist` \| `import_and_record` \| `mark_ended_and_delist` \| `apply` \| `apply_and_restock`. |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "scope": "platform",
    "scopeValue": "string",
    "event": "message",
    "ownership": "imported",
    "action": "ignore",
    "updatedAt": "string"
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
curl -X PUT "https://crossly.net/api/v1/event-policies/rules" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"scope":"global","scopeValue":"string","event":"sale","ownership":"crossly","action":"ignore"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/event-policies/rules', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"scope":"global","scopeValue":"string","event":"sale","ownership":"crossly","action":"ignore"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/event-policies/rules",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"scope": "global", "scopeValue": "string", "event": "sale", "ownership": "crossly", "action": "ignore"},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/event-policies/rules", strings.NewReader(`{"scope":"global","scopeValue":"string","event":"sale","ownership":"crossly","action":"ignore"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/event-policies/rules');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"scope":"global","scopeValue":"string","event":"sale","ownership":"crossly","action":"ignore"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/event-policies/rules')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"scope":"global","scopeValue":"string","event":"sale","ownership":"crossly","action":"ignore"}'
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
    .uri(URI.create("https://crossly.net/api/v1/event-policies/rules"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"scope\":\"global\",\"scopeValue\":\"string\",\"event\":\"sale\",\"ownership\":\"crossly\",\"action\":\"ignore\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateeventpolicyrule](https://crossly.net/docs/ref-updateeventpolicyrule). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
