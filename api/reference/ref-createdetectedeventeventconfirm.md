<!-- Synced from https://crossly.net/docs/ref-createdetectedeventeventconfirm.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Answer an open ask (canConfirm true): optionally which item it is (itemId, one of the match candidates) and which actions to run instead of the ask's preselected ones. Returns the event. 409 ask_not_open when the event is not waiting. A legacy review decision from before the rules update (History, legacy: true) confirms here too: it runs what its setting would have done, once (item and actions are ignored).

> Read this page on crossly.net: **[crossly.net/docs/ref-createdetectedeventeventconfirm](https://crossly.net/docs/ref-createdetectedeventeventconfirm)**, the always-current version.

## Answer an open ask (canConfirm true): optionally which item it is (itemId, one of the match candidates) and which actions to run instead of the ask's preselected ones. Returns the event. 409 ask_not_open when the event is not waiting. A legacy review decision from before the rules update (History, legacy: true) confirms here too: it runs what its setting would have done, once (item and actions are ignored).

**`POST https://crossly.net/api/v1/detected-events/events/{id}/confirm`** — Answer an open ask (canConfirm true): optionally which item it is (itemId, one of the match candidates) and which actions to run instead of the ask's preselected ones. Returns the event. 409 ask_not_open when the event is not waiting. A legacy review decision from before the rules update (History, legacy: true) confirms here too: it runs what its setting would have done, once (item and actions are ignored).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `itemId` | string | no |  |
| `actions` | object[] | no |  |

```json
{
  "itemId": "string",
  "actions": [
    {}
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.event` | object | yes |  |
| `data.event.id` | string | yes |  |
| `data.event.status` | string | yes | One of: `failed` \| `acted` \| `held` \| `asked` \| `confirmed` \| `ignored` \| `undone` \| `dismissed`. |
| `data.event.ruleId` | string | no |  |
| `data.event.ruleName` | string | no |  |
| `data.event.reports` | object[] | yes |  |
| `data.event.guards` | object[] | yes |  |
| `data.event.plan` | object[] | yes |  |
| `data.event.actions` | object[] | yes |  |
| `data.event.canConfirm` | boolean | yes |  |
| `data.event.canUndo` | boolean | yes |  |
| `data.event.candidateTitles` | object | no |  |
| `data.event.title` | string | no |  |
| `data.event.legacy` | boolean | no | A legacy event_policy_decisions row shown in History (read-only, no actions). |
| `data.event.dismissedAt` | string | no | Dismiss on an ask (status dismissed). |
| `data.event.orderId` | string | no | orders.id the event is about (1460). |
| `data.event.listingId` | string | no | listings.id (the master listing, not the platform row) the event is about: the event page links to it. |
| `data.event.createdAt` | string | yes |  |

```json
{
  "data": {
    "event": {
      "id": "string",
      "status": "failed",
      "ruleId": "string",
      "ruleName": "string",
      "reports": [
        {}
      ],
      "guards": [
        {}
      ],
      "plan": [
        {}
      ],
      "actions": [
        {}
      ],
      "canConfirm": true,
      "canUndo": true,
      "candidateTitles": {},
      "title": "string",
      "legacy": true,
      "dismissedAt": "string",
      "orderId": "string",
      "listingId": "string",
      "createdAt": "string"
    }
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
curl -X POST "https://crossly.net/api/v1/detected-events/events/{id}/confirm" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"itemId":"string","actions":[{}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/events/{id}/confirm', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"itemId":"string","actions":[{}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/detected-events/events/{id}/confirm",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"itemId": "string", "actions": [{}]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/detected-events/events/{id}/confirm", strings.NewReader(`{"itemId":"string","actions":[{}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/events/{id}/confirm');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"itemId":"string","actions":[{}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/detected-events/events/{id}/confirm')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"itemId":"string","actions":[{}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/events/{id}/confirm"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"itemId\":\"string\",\"actions\":[{}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createdetectedeventeventconfirm](https://crossly.net/docs/ref-createdetectedeventeventconfirm). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
