<!-- Synced from https://crossly.net/docs/ref-createlistingproposal.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Propose listing changes for review.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingproposal](https://crossly.net/docs/ref-createlistingproposal)**, the always-current version.

## Propose listing changes for review.

**`POST https://crossly.net/api/v1/listings/proposals`** — Propose listing changes for review.

Exactly one of: `{ listingIds, generate: { fields: [title, description, specifics, tags], instructions? } }` (the AI writes each listing in the background: 202 with `status: generating`, poll GET /:id), `{ items: [{ listingId, field, after }] }` (fields: title, description, price, condition, brand, size, colors, tags) or `{ rows }` (a bulk-update rows body with "set" ops only). Values equal to the listing's are dropped; ones the store's automation guardrails stop are `blocked` with a `reason`. 400 `ai_key_required` without a usable AI key, `proposal_not_stageable` for an op that is not a "set".

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `listingIds` | string[] | no |  |
| `generate` | object | no |  |
| `generate.fields` | CreateListingProposalRequestGenerateFieldsItem[] | yes |  |
| `generate.instructions` | string | no |  |
| `items` | CreateListingProposalRequestItems[] | no |  |
| `items.listingId` | string | yes |  |
| `items.field` | string | yes | One of: `condition` \| `tags` \| `description` \| `brand` \| `title` \| `price` \| `size` \| `colors`. |
| `items.after` |  | yes |  |
| `rows` | CreateListingProposalRequestRows[] | no |  |
| `rows.id` | string | yes |  |
| `rows.fields` | object | yes |  |
| `label` | string | no |  |

```json
{
  "listingIds": [
    "string"
  ],
  "generate": {
    "fields": [
      "tags"
    ],
    "instructions": "string"
  },
  "items": [
    {
      "listingId": "string",
      "field": "condition",
      "after": {}
    }
  ],
  "rows": [
    {
      "id": "string",
      "fields": {}
    }
  ],
  "label": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.items` | ListingProposalResponseDataItems[] | yes |  |
| `data.items.id` | string | yes |  |
| `data.items.listingId` | string | yes |  |
| `data.items.listingTitle` | string | no |  |
| `data.items.field` | string | yes | One of: `condition` \| `tags` \| `description` \| `brand` \| `title` \| `price` \| `size` \| `colors`. |
| `data.items.status` | string | yes | One of: `pending` \| `failed` \| `rejected` \| `applied` \| `blocked`. |
| `data.items.reason` | string | no |  |
| `data.items.changeSetId` | string | no | The revision history's change set that applied it (its Undo). |
| `data.items.decidedAt` | string | no |  |
| `data.id` | string | yes |  |
| `data.source` | string | yes | One of: `api` \| `manual` \| `workflow` \| `mcp` \| `ai_bulk`. |
| `data.status` | string | yes | One of: `open` \| `failed` \| `closed` \| `generating`. |
| `data.label` | string | no |  |
| `data.fields` | ListingProposalResponseDataFieldsItem[] | yes | AI improve's fields (empty for a staged proposal). |
| `data.instructions` | string | no |  |
| `data.error` | string | no |  |
| `data.listingCount` | number | yes |  |
| `data.counts` | object | yes |  |
| `data.counts.pending` | number | yes |  |
| `data.counts.failed` | number | yes |  |
| `data.counts.rejected` | number | yes |  |
| `data.counts.applied` | number | yes |  |
| `data.counts.blocked` | number | yes |  |
| `data.counts.total` | number | yes |  |
| `data.createdBy` | object | yes |  |
| `data.createdBy.kind` | string | yes | One of: `user` \| `api` \| `system` \| `workflow` \| `mcp` \| `member` \| `ai`. |
| `data.createdBy.id` | string | no |  |
| `data.workflowId` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "items": [
      {
        "id": "string",
        "listingId": "string",
        "listingTitle": "string",
        "field": "condition",
        "status": "pending",
        "reason": "string",
        "changeSetId": "string",
        "decidedAt": "string"
      }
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
curl -X POST "https://crossly.net/api/v1/listings/proposals" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"listingIds":["string"],"generate":{"fields":["tags"],"instructions":"string"},"items":[{"listingId":"string","field":"condition","after":{}}],"rows":[{"id":"string","fields":{}}],"label":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/proposals', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"listingIds":["string"],"generate":{"fields":["tags"],"instructions":"string"},"items":[{"listingId":"string","field":"condition","after":{}}],"rows":[{"id":"string","fields":{}}],"label":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/proposals",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"listingIds": ["string"], "generate": {"fields": ["tags"], "instructions": "string"}, "items": [{"listingId": "string", "field": "condition", "after": {}}], "rows": [{"id": "string", "fields": {}}], "label": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/proposals", strings.NewReader(`{"listingIds":["string"],"generate":{"fields":["tags"],"instructions":"string"},"items":[{"listingId":"string","field":"condition","after":{}}],"rows":[{"id":"string","fields":{}}],"label":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/proposals');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"listingIds":["string"],"generate":{"fields":["tags"],"instructions":"string"},"items":[{"listingId":"string","field":"condition","after":{}}],"rows":[{"id":"string","fields":{}}],"label":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/proposals')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"listingIds":["string"],"generate":{"fields":["tags"],"instructions":"string"},"items":[{"listingId":"string","field":"condition","after":{}}],"rows":[{"id":"string","fields":{}}],"label":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/proposals"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"listingIds\":[\"string\"],\"generate\":{\"fields\":[\"tags\"],\"instructions\":\"string\"},\"items\":[{\"listingId\":\"string\",\"field\":\"condition\",\"after\":{}}],\"rows\":[{\"id\":\"string\",\"fields\":{}}],\"label\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingproposal](https://crossly.net/docs/ref-createlistingproposal). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
