<!-- Synced from https://crossly.net/docs/ref-createmagicautodecisionundo.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Undo an automated Magic List decision, deleting its unpublished draft.

> Read this page on crossly.net: **[crossly.net/docs/ref-createmagicautodecisionundo](https://crossly.net/docs/ref-createmagicautodecisionundo)**, the always-current version.

## Undo an automated Magic List decision, deleting its unpublished draft.

**`POST https://crossly.net/api/v1/magic/auto/decisions/{decisionId}/undo`** — Undo an automated Magic List decision, deleting its unpublished draft.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `decisionId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `decision` | object | yes |  |
| `decision.id` | string | yes |  |
| `decision.runId` | string | yes |  |
| `decision.itemRef` | string | yes |  |
| `decision.version` | number | yes |  |
| `decision.actor` | string | yes | One of: `seller` \| `auto`. |
| `decision.mode` | string | no | One of: `off` \| `auto` \| `review_all`. |
| `decision.verdict` | string | no | One of: `accept` \| `none` \| `review`. |
| `decision.acceptedKeys` | string[] | yes |  |
| `decision.rejectedKeys` | string[] | yes |  |
| `decision.score` | number | no |  |
| `decision.thresholdVersion` | string | no |  |
| `decision.draftId` | string | no |  |
| `decision.listingId` | string | no |  |
| `decision.undoneAt` | string | no |  |
| `decision.createdAt` | string | yes |  |
| `deletedDraftId` | string | no |  |
| `deletedListingId` | string | no |  |
| `suggestedKeys` | string[] | yes | The keys to pre-mark in the deck after the undo. |

```json
{
  "decision": {
    "id": "string",
    "runId": "string",
    "itemRef": "string",
    "version": 0,
    "actor": "seller",
    "mode": "off",
    "verdict": "accept",
    "acceptedKeys": [
      "string"
    ],
    "rejectedKeys": [
      "string"
    ],
    "score": 0,
    "thresholdVersion": "string",
    "draftId": "string",
    "listingId": "string",
    "undoneAt": "string",
    "createdAt": "string"
  },
  "deletedDraftId": "string",
  "deletedListingId": "string",
  "suggestedKeys": [
    "string"
  ]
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
curl -X POST "https://crossly.net/api/v1/magic/auto/decisions/{decisionId}/undo" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/magic/auto/decisions/{decisionId}/undo', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/magic/auto/decisions/{decisionId}/undo",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/magic/auto/decisions/{decisionId}/undo", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/magic/auto/decisions/{decisionId}/undo');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/magic/auto/decisions/{decisionId}/undo')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/magic/auto/decisions/{decisionId}/undo"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createmagicautodecisionundo](https://crossly.net/docs/ref-createmagicautodecisionundo). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
