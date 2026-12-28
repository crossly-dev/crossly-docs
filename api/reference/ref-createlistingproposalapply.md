<!-- Synced from https://crossly.net/docs/ref-createlistingproposalapply.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Approve proposed changes.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingproposalapply](https://crossly.net/docs/ref-createlistingproposalapply)**, the always-current version.

## Approve proposed changes.

**`POST https://crossly.net/api/v1/listings/proposals/{id}/apply`** — Approve proposed changes.

Writes the chosen pending items (`itemIds`, or `all: true`) to the listings and pushes them to the marketplaces. An item whose listing changed since it was proposed, or that the guardrails stop, is `blocked` instead. Returns `proposal`, `applied`, `blocked`, `failed` and `changeSetId` (undo it with POST /v1/listings/change-sets/:id/revert). 409 `proposal_not_ready` while the AI is still writing it; 400 `proposal_nothing_pending` when none of the items sent is still pending.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `itemIds` | string[] | no |  |
| `all` | boolean | no |  |

```json
{
  "itemIds": [
    "string"
  ],
  "all": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.proposal` | object | yes |  |
| `data.proposal.items` | object[] | yes |  |
| `data.proposal.id` | string | yes |  |
| `data.proposal.source` | string | yes | One of: `api` \| `manual` \| `workflow` \| `mcp` \| `ai_bulk`. |
| `data.proposal.status` | string | yes | One of: `open` \| `failed` \| `closed` \| `generating`. |
| `data.proposal.label` | string | no |  |
| `data.proposal.fields` | CreateListingProposalApplyResponseDataProposalFieldsItem[] | yes | AI improve's fields (empty for a staged proposal). |
| `data.proposal.instructions` | string | no |  |
| `data.proposal.error` | string | no |  |
| `data.proposal.listingCount` | number | yes |  |
| `data.proposal.counts` | object | yes |  |
| `data.proposal.createdBy` | object | yes |  |
| `data.proposal.workflowId` | string | no |  |
| `data.proposal.createdAt` | string | yes |  |
| `data.proposal.updatedAt` | string | yes |  |
| `data.applied` | number | yes |  |
| `data.blocked` | number | yes |  |
| `data.failed` | number | yes |  |
| `data.changeSetId` | string | no | One change set for the whole approval (Undo), or null when nothing was written. |

```json
{
  "data": {
    "proposal": {
      "items": [
        {}
      ],
      "id": "string",
      "source": "api",
      "status": "open",
      "label": "string",
      "fields": [
        "tags"
      ],
      "instructions": "string",
      "error": "string",
      "listingCount": 0,
      "counts": {
        "pending": 0,
        "failed": 0,
        "rejected": 0,
        "applied": 0,
        "blocked": 0,
        "total": 0
      },
      "createdBy": {
        "kind": "user",
        "id": "string"
      },
      "workflowId": "string",
      "createdAt": "string",
      "updatedAt": "string"
    },
    "applied": 0,
    "blocked": 0,
    "failed": 0,
    "changeSetId": "string"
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
curl -X POST "https://crossly.net/api/v1/listings/proposals/{id}/apply" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"itemIds":["string"],"all":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/proposals/{id}/apply', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"itemIds":["string"],"all":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/proposals/{id}/apply",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"itemIds": ["string"], "all": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/proposals/{id}/apply", strings.NewReader(`{"itemIds":["string"],"all":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/proposals/{id}/apply');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"itemIds":["string"],"all":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/proposals/{id}/apply')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"itemIds":["string"],"all":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/proposals/{id}/apply"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"itemIds\":[\"string\"],\"all\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingproposalapply](https://crossly.net/docs/ref-createlistingproposalapply). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
