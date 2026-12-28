<!-- Synced from https://crossly.net/docs/ref-createlistingcheckduplicate.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Check whether the seller already owns something matching this title/photo, and what to do about it.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingcheckduplicate](https://crossly.net/docs/ref-createlistingcheckduplicate)**, the always-current version.

## Check whether the seller already owns something matching this title/photo, and what to do about it.

**`POST https://crossly.net/api/v1/listings/check-duplicates`** — Check whether the seller already owns something matching this title/photo, and what to do about it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | string | no |  |
| `images` | string[] | no |  |
| `size` | string | no |  |

```json
{
  "title": "string",
  "images": [
    "string"
  ],
  "size": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `matches` | CreateListingCheckDuplicateResponseMatches[] | yes |  |
| `matches.suggested` | string | yes | What we'd offer to do about this match. A suggestion for which button to feature — never a decision. All three actions stay available. One of: `variation` \| `restock` \| `duplicate`. |
| `matches.variationGroupId` | string | no | The variation group to ADD to, when the match already belongs to one. Null means there is no group yet and choosing `variation` creates one from the match plus the new listing. Without this the UI has to guess, and guessing wrong means either a second group beside the first or a silent no-op. |
| `matches.listingId` | string | no | The seller's existing listing this scan probably duplicates (null if the match landed only on an inventory item with no listing row). |
| `matches.inventoryItemId` | string | no | The inventory item behind that listing, when linked. Drives the "View inventory" button. |
| `matches.title` | string | yes |  |
| `matches.imageUrl` | string | no |  |
| `matches.matchType` | string | yes | One of: `image` \| `title`. |
| `matches.score` | number | yes | 0–1 confidence. Image matches report 1; title matches the similarity. |

```json
{
  "matches": [
    {
      "suggested": "variation",
      "variationGroupId": "string",
      "listingId": "string",
      "inventoryItemId": "string",
      "title": "string",
      "imageUrl": "string",
      "matchType": "image",
      "score": 0
    }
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
curl -X POST "https://crossly.net/api/v1/listings/check-duplicates" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"title":"string","images":["string"],"size":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/check-duplicates', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"title":"string","images":["string"],"size":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/check-duplicates",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"title": "string", "images": ["string"], "size": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/check-duplicates", strings.NewReader(`{"title":"string","images":["string"],"size":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/check-duplicates');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"title":"string","images":["string"],"size":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/check-duplicates')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"title":"string","images":["string"],"size":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/check-duplicates"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"title\":\"string\",\"images\":[\"string\"],\"size\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingcheckduplicate](https://crossly.net/docs/ref-createlistingcheckduplicate). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
