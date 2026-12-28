<!-- Synced from https://crossly.net/docs/ref-getlistingchangeset.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Get a change set with its revisions.

> Read this page on crossly.net: **[crossly.net/docs/ref-getlistingchangeset](https://crossly.net/docs/ref-getlistingchangeset)**, the always-current version.

## Get a change set with its revisions.

**`GET https://crossly.net/api/v1/listings/change-sets/{id}`** — Get a change set with its revisions.

The change set and up to 200 of its revisions, each with its field `diff` ({ field: { from, to } }).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.changeSet` | object | yes |  |
| `data.changeSet.id` | string | yes |  |
| `data.changeSet.source` | string | yes | One of: `api` \| `workflow` \| `mcp` \| `editor` \| `bulk_edit` \| `grid` \| `ai_improve` \| `repricer` \| `restore` \| `revert`. |
| `data.changeSet.label` | string | no |  |
| `data.changeSet.rowCount` | number | yes |  |
| `data.changeSet.fields` | ListListingChangeSetsItemFieldsItem[] | yes |  |
| `data.changeSet.actor` | object | yes |  |
| `data.changeSet.createdAt` | string | yes |  |
| `data.changeSet.revertedAt` | string | no |  |
| `data.changeSet.revertedByChangeSetId` | string | no | The change set that undid this one. |
| `data.changeSet.revertsChangeSetId` | string | no | The change set this one undid (a revert's own change set). |
| `data.changeSet.sample` | ListListingChangeSetsItemSample[] | yes | A few of its listings, for the row's subtitle. |
| `data.revisions` | ListListingRevisionsItem[] | yes |  |
| `data.revisions.id` | string | yes |  |
| `data.revisions.listingId` | string | yes |  |
| `data.revisions.changeSetId` | string | yes |  |
| `data.revisions.source` | string | yes | One of: `api` \| `workflow` \| `mcp` \| `editor` \| `bulk_edit` \| `grid` \| `ai_improve` \| `repricer` \| `restore` \| `revert`. |
| `data.revisions.label` | string | no |  |
| `data.revisions.actor` | object | yes |  |
| `data.revisions.diff` | object | yes |  |
| `data.revisions.createdAt` | string | yes |  |
| `data.revisions.revertedAt` | string | no | When the change set it belongs to was undone; null while it stands. |

```json
{
  "data": {
    "changeSet": {
      "id": "string",
      "source": "api",
      "label": "string",
      "rowCount": 0,
      "fields": [
        "condition"
      ],
      "actor": {
        "kind": "user",
        "id": "string"
      },
      "createdAt": "string",
      "revertedAt": "string",
      "revertedByChangeSetId": "string",
      "revertsChangeSetId": "string",
      "sample": [
        {
          "listingId": "string",
          "title": "string"
        }
      ]
    },
    "revisions": [
      {
        "id": "string",
        "listingId": "string",
        "changeSetId": "string",
        "source": "api",
        "label": "string",
        "actor": {
          "kind": "user",
          "id": "string"
        },
        "diff": {
          "condition": {},
          "tags": {},
          "description": {},
          "brand": {},
          "category": {},
          "images": {},
          "title": {},
          "price": {},
          "size": {},
          "sku": {},
          "quantity": {},
          "color": {}
        },
        "createdAt": "string",
        "revertedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/listings/change-sets/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/change-sets/{id}', {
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
    "https://crossly.net/api/v1/listings/change-sets/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/listings/change-sets/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/change-sets/{id}');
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

uri = URI('https://crossly.net/api/v1/listings/change-sets/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/listings/change-sets/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getlistingchangeset](https://crossly.net/docs/ref-getlistingchangeset). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
