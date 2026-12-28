<!-- Synced from https://crossly.net/docs/ref-createlistingbulkupdate.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Bulk update listing fields

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingbulkupdate](https://crossly.net/docs/ref-createlistingbulkupdate)**, the always-current version.

## Bulk update listing fields

**`POST https://crossly.net/api/v1/listings/bulk-update`** — Bulk update listing fields

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `rows` | CreateListingBulkUpdateRequestRows[] | yes |  |
| `rows.id` | string | yes |  |
| `rows.fields` | object | yes |  |
| `rows.fields.title` | object | no |  |
| `rows.fields.description` | object | no |  |
| `rows.fields.price` | object | no |  |
| `rows.fields.condition` | object | no |  |
| `rows.fields.brand` | object | no |  |
| `rows.fields.size` | object | no |  |
| `rows.fields.colors` | object | no |  |
| `rows.fields.categoryId` | object | no | No platform: the master category ("Shoes", or { main, sub, sub2 }). With one: that marketplace's own category id on its override. |
| `rows.fields.tags` | object | no | `set` replaces the tags; `add` / `remove` edit them (case-insensitive, order kept). |
| `rows.fields.quantity` | object | no | The listing's own advertised quantity (as the editor sets it): `set` it, or `adjust` it by +/- n (never below 0). |
| `rows.fields.cogs` | object | no | What the seller paid, in dollars (null clears). Written to the listing's inventory item; never published. |
| `rows.fields.sku` | object | no | `set` a SKU (null clears), or generate one per listing from a saved SKU preset's template. |
| `rows.fields.policyPresetId` | object | no | Apply a saved Return / Shipping / Payment policy preset (`set`, its id), or `clear` one kind's pick. |
| `rows.fields.package` | object | no | Package weight (lb + oz) and box (inches). Omitted keys are left alone; null clears. |
| `rows.fields.acceptOffers` | object | no | Turn best offers on or off on every offer-taking marketplace the listing is on. |
| `rows.fields.offerFloor` | object | no | The auto-decline floor on those marketplaces: `set` dollars (null clears), or `percentOfPrice` of the price. |
| `rows.fields.platformPrice` | object | no | One marketplace's own price. |
| `rows.fields.descriptionFooter` | object | no | A standard footer: `append` it (once) to every description, or `remove` it. |

```json
{
  "rows": [
    {
      "id": "string",
      "fields": {
        "title": {},
        "description": {},
        "price": {},
        "condition": {},
        "brand": {},
        "size": {},
        "colors": {},
        "categoryId": {},
        "tags": {},
        "quantity": {},
        "cogs": {},
        "sku": {},
        "policyPresetId": {},
        "package": {},
        "acceptOffers": {},
        "offerFloor": {},
        "platformPrice": {},
        "descriptionFooter": {}
      }
    }
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `skipped` | object | no |  |
| `skipped.cogs` | number | no |  |
| `rows` | CreateListingBulkUpdateResponseRows[] | yes |  |
| `rows.id` | string | yes |  |
| `rows.status` | string | yes | updated = written and queued for the marketplaces; not_found = not one of the seller's listings; error = this row's ops were refused (`error` says why), the other rows still saved. One of: `error` \| `not_found` \| `updated`. |
| `rows.error` | string | no |  |
| `updated` | number | yes |  |
| `bulkJobIds` | string[] | yes | One coordinator job per group of rows sharing the same ops (the job each row's marketplace push runs in). |
| `changeSetId` | string | no | The whole save's change set (one Undo), or null when none was recorded. |
| `success` | boolean | yes |  |

```json
{
  "skipped": {
    "cogs": 0
  },
  "rows": [
    {
      "id": "string",
      "status": "error",
      "error": "string"
    }
  ],
  "updated": 0,
  "bulkJobIds": [
    "string"
  ],
  "changeSetId": "string",
  "success": true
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
curl -X POST "https://crossly.net/api/v1/listings/bulk-update" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"rows":[{"id":"string","fields":{"title":{},"description":{},"price":{},"condition":{},"brand":{},"size":{},"colors":{},"categoryId":{},"tags":{},"quantity":{},"cogs":{},"sku":{},"policyPresetId":{},"package":{},"acceptOffers":{},"offerFloor":{},"platformPrice":{},"descriptionFooter":{}}}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/bulk-update', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"rows":[{"id":"string","fields":{"title":{},"description":{},"price":{},"condition":{},"brand":{},"size":{},"colors":{},"categoryId":{},"tags":{},"quantity":{},"cogs":{},"sku":{},"policyPresetId":{},"package":{},"acceptOffers":{},"offerFloor":{},"platformPrice":{},"descriptionFooter":{}}}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/bulk-update",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"rows": [{"id": "string", "fields": {"title": {}, "description": {}, "price": {}, "condition": {}, "brand": {}, "size": {}, "colors": {}, "categoryId": {}, "tags": {}, "quantity": {}, "cogs": {}, "sku": {}, "policyPresetId": {}, "package": {}, "acceptOffers": {}, "offerFloor": {}, "platformPrice": {}, "descriptionFooter": {}}}]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/bulk-update", strings.NewReader(`{"rows":[{"id":"string","fields":{"title":{},"description":{},"price":{},"condition":{},"brand":{},"size":{},"colors":{},"categoryId":{},"tags":{},"quantity":{},"cogs":{},"sku":{},"policyPresetId":{},"package":{},"acceptOffers":{},"offerFloor":{},"platformPrice":{},"descriptionFooter":{}}}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/bulk-update');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"rows":[{"id":"string","fields":{"title":{},"description":{},"price":{},"condition":{},"brand":{},"size":{},"colors":{},"categoryId":{},"tags":{},"quantity":{},"cogs":{},"sku":{},"policyPresetId":{},"package":{},"acceptOffers":{},"offerFloor":{},"platformPrice":{},"descriptionFooter":{}}}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/bulk-update')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"rows":[{"id":"string","fields":{"title":{},"description":{},"price":{},"condition":{},"brand":{},"size":{},"colors":{},"categoryId":{},"tags":{},"quantity":{},"cogs":{},"sku":{},"policyPresetId":{},"package":{},"acceptOffers":{},"offerFloor":{},"platformPrice":{},"descriptionFooter":{}}}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/bulk-update"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"rows\":[{\"id\":\"string\",\"fields\":{\"title\":{},\"description\":{},\"price\":{},\"condition\":{},\"brand\":{},\"size\":{},\"colors\":{},\"categoryId\":{},\"tags\":{},\"quantity\":{},\"cogs\":{},\"sku\":{},\"policyPresetId\":{},\"package\":{},\"acceptOffers\":{},\"offerFloor\":{},\"platformPrice\":{},\"descriptionFooter\":{}}}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingbulkupdate](https://crossly.net/docs/ref-createlistingbulkupdate). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
