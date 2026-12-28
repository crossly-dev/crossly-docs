<!-- Synced from https://crossly.net/docs/ref-createlistingbulkupdatepreview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Preview a bulk listing field update

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingbulkupdatepreview](https://crossly.net/docs/ref-createlistingbulkupdatepreview)**, the always-current version.

## Preview a bulk listing field update

**`POST https://crossly.net/api/v1/listings/bulk-update/preview`** — Preview a bulk listing field update

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `listingIds` | string[] | yes |  |
| `updates` | object | yes |  |
| `updates.title` | object | no |  |
| `updates.title.action` | string | yes | One of: `remove` \| `set` \| `insert_start` \| `insert_end` \| `find_replace`. |
| `updates.title.value` | string | no |  |
| `updates.title.find` | string | no |  |
| `updates.title.replace` | string | no |  |
| `updates.description` | object | no |  |
| `updates.description.action` | string | yes | One of: `remove` \| `set` \| `insert_start` \| `insert_end` \| `find_replace`. |
| `updates.description.value` | string | no |  |
| `updates.description.find` | string | no |  |
| `updates.description.replace` | string | no |  |
| `updates.price` | object | no |  |
| `updates.price.action` | string | yes | One of: `set` \| `drop_percent` \| `drop_amount` \| `raise_percent` \| `raise_amount`. |
| `updates.price.value` | number | yes |  |
| `updates.price.rounding` | string | no | One of: `up` \| `down` \| `none`. |
| `updates.condition` | object | no |  |
| `updates.condition.set` | string | yes | One of: `new` \| `fair` \| `good` \| `refurbished` \| `like_new` \| `poor`. |
| `updates.brand` | object | no |  |
| `updates.brand.set` | string | yes |  |
| `updates.size` | object | no |  |
| `updates.size.set` | string | yes |  |
| `updates.colors` | object | no |  |
| `updates.colors.set` | string[] | yes |  |
| `updates.categoryId` | object | no | No platform: the master category ("Shoes", or { main, sub, sub2 }). With one: that marketplace's own category id on its override. |
| `updates.categoryId.set` |  | yes |  |
| `updates.categoryId.platform` | string | no |  |
| `updates.tags` | object | no | `set` replaces the tags; `add` / `remove` edit them (case-insensitive, order kept). |
| `updates.tags.add` | string[] | no |  |
| `updates.tags.remove` | string[] | no |  |
| `updates.tags.set` | string[] | no |  |
| `updates.quantity` | object | no | The listing's own advertised quantity (as the editor sets it): `set` it, or `adjust` it by +/- n (never below 0). |
| `updates.quantity.set` | number | no |  |
| `updates.quantity.adjust` | number | no |  |
| `updates.cogs` | object | no | What the seller paid, in dollars (null clears). Written to the listing's inventory item; never published. |
| `updates.cogs.set` | number | yes |  |
| `updates.sku` | object | no | `set` a SKU (null clears), or generate one per listing from a saved SKU preset's template. |
| `updates.sku.set` | string | no |  |
| `updates.sku.fromPreset` | string | no |  |
| `updates.policyPresetId` | object | no | Apply a saved Return / Shipping / Payment policy preset (`set`, its id), or `clear` one kind's pick. |
| `updates.policyPresetId.set` | string | no |  |
| `updates.policyPresetId.clear` | string | no | One of: `shipping` \| `return` \| `payment`. |
| `updates.package` | object | no | Package weight (lb + oz) and box (inches). Omitted keys are left alone; null clears. |
| `updates.package.weightLb` | number | no |  |
| `updates.package.weightOz` | number | no |  |
| `updates.package.lengthIn` | number | no |  |
| `updates.package.widthIn` | number | no |  |
| `updates.package.heightIn` | number | no |  |
| `updates.acceptOffers` | object | no | Turn best offers on or off on every offer-taking marketplace the listing is on. |
| `updates.acceptOffers.set` | boolean | yes |  |
| `updates.offerFloor` | object | no | The auto-decline floor on those marketplaces: `set` dollars (null clears), or `percentOfPrice` of the price. |
| `updates.offerFloor.set` | number | no |  |
| `updates.offerFloor.percentOfPrice` | number | no |  |
| `updates.platformPrice` | object | no | One marketplace's own price. |
| `updates.platformPrice.platform` | string | yes |  |
| `updates.platformPrice.op` | string | yes | One of: `set` \| `amount` \| `percent` \| `from_rule`. |
| `updates.platformPrice.value` | number | no |  |
| `updates.platformPrice.rounding` | string | no | One of: `up` \| `down` \| `none`. |
| `updates.descriptionFooter` | object | no | A standard footer: `append` it (once) to every description, or `remove` it. |
| `updates.descriptionFooter.append` | string | no |  |
| `updates.descriptionFooter.remove` | string | no |  |
| `allowLive` | boolean | no | bulk-hard-delete only: also delete listings that are NOT archived/sold. They stay live on the marketplaces (delete never delists — archive does) and Crossly stops tracking them. Without it, such a request 409s with the counts a confirmation needs. |
| `dryRun` | boolean | no | bulk-hard-delete only: return the counts (found / live / per marketplace) without deleting — what the confirmation dialog shows. |
| `filters` | object | no | Optional narrowing filters from the dialog's Advanced section. Applied server-side BEFORE coordinator fan-out. |
| `filters.listedMoreThanDays` | number | no | Listing went live > N days ago anywhere. Uses MIN(listed_at) across the listing's platform_listings; falls back to listings.createdAt when there's no platform_listing yet. |
| `filters.noSaleDays` | number | no | No sale in the last N days. Joins against the sales table on inventory_item_id. "Never sold" passes. |
| `filters.priceMin` | number | no | Effective price (listings.price → inventory_items.default_price) ≥ X. |
| `filters.priceMax` | number | no |  |
| `filters.viewsLessThan` | number | no | SUM(platform_listings.views) across all active PLs for the listing is strictly less than this. Use 1 to catch "zero views". |
| `filters.favoritesLessThan` | number | no | SUM(platform_listings.favorites) strictly less than this. |
| `filters.quantityAvailableLessThanOrEqual` | number | no | listings.quantity_available ≤ X. quantity=0 catches OOS items. |
| `filters.listedOnLessThan` | number | no | Count of distinct active platform_listings for this listing < X. listedOnLessThan=2 = "only on one platform" (under-crossposted). |
| `filters.listedOnAtLeast` | number | no | Count of distinct active platform_listings ≥ X (over-exposed). |
| `filters.brandContains` | string | no | Case-insensitive brand contains. Effective brand (listings.brand → inventory_items.brand). |
| `filters.hasAnyLabels` | string[] | no | OR-match: at least one of these labels present on the listing's inventory_item.labels array. |
| `filters.hasNoneLabels` | string[] | no | NONE of these labels present. |
| `filters.condition` | string | no | Effective condition exactly matches (e.g. 'used', 'new_with_tags'). |

```json
{
  "listingIds": [
    "string"
  ],
  "updates": {
    "title": {
      "action": "remove",
      "value": "string",
      "find": "string",
      "replace": "string"
    },
    "description": {
      "action": "remove",
      "value": "string",
      "find": "string",
      "replace": "string"
    },
    "price": {
      "action": "set",
      "value": 0,
      "rounding": "up"
    },
    "condition": {
      "set": "new"
    },
    "brand": {
      "set": "string"
    },
    "size": {
      "set": "string"
    },
    "colors": {
      "set": [
        "string"
      ]
    },
    "categoryId": {
      "set": {},
      "platform": "string"
    },
    "tags": {
      "add": [
        "string"
      ],
      "remove": [
        "string"
      ],
      "set": [
        "string"
      ]
    },
    "quantity": {
      "set": 0,
      "adjust": 0
    },
    "cogs": {
      "set": 0
    },
    "sku": {
      "set": "string",
      "fromPreset": "string"
    },
    "policyPresetId": {
      "set": "string",
      "clear": "shipping"
    },
    "package": {
      "weightLb": 0,
      "weightOz": 0,
      "lengthIn": 0,
      "widthIn": 0,
      "heightIn": 0
    },
    "acceptOffers": {
      "set": true
    },
    "offerFloor": {
      "set": 0,
      "percentOfPrice": 0
    },
    "platformPrice": {
      "platform": "string",
      "op": "set",
      "value": 0,
      "rounding": "up"
    },
    "descriptionFooter": {
      "append": "string",
      "remove": "string"
    }
  },
  "allowLive": true,
  "dryRun": true,
  "filters": {
    "listedMoreThanDays": 0,
    "noSaleDays": 0,
    "priceMin": 0,
    "priceMax": 0,
    "viewsLessThan": 0,
    "favoritesLessThan": 0,
    "quantityAvailableLessThanOrEqual": 0,
    "listedOnLessThan": 0,
    "listedOnAtLeast": 0,
    "brandContains": "string",
    "hasAnyLabels": [
      "string"
    ],
    "hasNoneLabels": [
      "string"
    ],
    "condition": "string"
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `matched` | number | yes |  |
| `rows` | CreateListingBulkUpdatePreviewResponseRows[] | yes |  |
| `rows.listingId` | string | yes |  |
| `rows.title` | string | no |  |
| `rows.before` | object | yes |  |
| `rows.after` | object | yes |  |
| `rows.rejects` | object[] | yes |  |
| `rejects` | object | yes |  |
| `rejects.listings` | number | yes |  |
| `rejects.reasons` | CreateListingBulkUpdatePreviewResponseRejectsReasons[] | yes |  |
| `rejects.reasons.platform` | string | yes |  |
| `rejects.reasons.reason` | string | yes |  |
| `rejects.reasons.count` | number | yes |  |
| `scanned` | number | yes | Rows checked for refusals (at most BULK_PREVIEW_SCAN_MAX); `partial` when the selection is larger. |
| `partial` | boolean | yes |  |

```json
{
  "matched": 0,
  "rows": [
    {
      "listingId": "string",
      "title": "string",
      "before": {},
      "after": {},
      "rejects": [
        {}
      ]
    }
  ],
  "rejects": {
    "listings": 0,
    "reasons": [
      {
        "platform": "string",
        "reason": "string",
        "count": 0
      }
    ]
  },
  "scanned": 0,
  "partial": true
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
curl -X POST "https://crossly.net/api/v1/listings/bulk-update/preview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"listingIds":["string"],"updates":{"title":{"action":"remove","value":"string","find":"string","replace":"string"},"description":{"action":"remove","value":"string","find":"string","replace":"string"},"price":{"action":"set","value":0,"rounding":"up"},"condition":{"set":"new"},"brand":{"set":"string"},"size":{"set":"string"},"colors":{"set":["string"]},"categoryId":{"set":{},"platform":"string"},"tags":{"add":["string"],"remove":["string"],"set":["string"]},"quantity":{"set":0,"adjust":0},"cogs":{"set":0},"sku":{"set":"string","fromPreset":"string"},"policyPresetId":{"set":"string","clear":"shipping"},"package":{"weightLb":0,"weightOz":0,"lengthIn":0,"widthIn":0,"heightIn":0},"acceptOffers":{"set":true},"offerFloor":{"set":0,"percentOfPrice":0},"platformPrice":{"platform":"string","op":"set","value":0,"rounding":"up"},"descriptionFooter":{"append":"string","remove":"string"}},"allowLive":true,"dryRun":true,"filters":{"listedMoreThanDays":0,"noSaleDays":0,"priceMin":0,"priceMax":0,"viewsLessThan":0,"favoritesLessThan":0,"quantityAvailableLessThanOrEqual":0,"listedOnLessThan":0,"listedOnAtLeast":0,"brandContains":"string","hasAnyLabels":["string"],"hasNoneLabels":["string"],"condition":"string"}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/bulk-update/preview', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"listingIds":["string"],"updates":{"title":{"action":"remove","value":"string","find":"string","replace":"string"},"description":{"action":"remove","value":"string","find":"string","replace":"string"},"price":{"action":"set","value":0,"rounding":"up"},"condition":{"set":"new"},"brand":{"set":"string"},"size":{"set":"string"},"colors":{"set":["string"]},"categoryId":{"set":{},"platform":"string"},"tags":{"add":["string"],"remove":["string"],"set":["string"]},"quantity":{"set":0,"adjust":0},"cogs":{"set":0},"sku":{"set":"string","fromPreset":"string"},"policyPresetId":{"set":"string","clear":"shipping"},"package":{"weightLb":0,"weightOz":0,"lengthIn":0,"widthIn":0,"heightIn":0},"acceptOffers":{"set":true},"offerFloor":{"set":0,"percentOfPrice":0},"platformPrice":{"platform":"string","op":"set","value":0,"rounding":"up"},"descriptionFooter":{"append":"string","remove":"string"}},"allowLive":true,"dryRun":true,"filters":{"listedMoreThanDays":0,"noSaleDays":0,"priceMin":0,"priceMax":0,"viewsLessThan":0,"favoritesLessThan":0,"quantityAvailableLessThanOrEqual":0,"listedOnLessThan":0,"listedOnAtLeast":0,"brandContains":"string","hasAnyLabels":["string"],"hasNoneLabels":["string"],"condition":"string"}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/bulk-update/preview",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"listingIds": ["string"], "updates": {"title": {"action": "remove", "value": "string", "find": "string", "replace": "string"}, "description": {"action": "remove", "value": "string", "find": "string", "replace": "string"}, "price": {"action": "set", "value": 0, "rounding": "up"}, "condition": {"set": "new"}, "brand": {"set": "string"}, "size": {"set": "string"}, "colors": {"set": ["string"]}, "categoryId": {"set": {}, "platform": "string"}, "tags": {"add": ["string"], "remove": ["string"], "set": ["string"]}, "quantity": {"set": 0, "adjust": 0}, "cogs": {"set": 0}, "sku": {"set": "string", "fromPreset": "string"}, "policyPresetId": {"set": "string", "clear": "shipping"}, "package": {"weightLb": 0, "weightOz": 0, "lengthIn": 0, "widthIn": 0, "heightIn": 0}, "acceptOffers": {"set": True}, "offerFloor": {"set": 0, "percentOfPrice": 0}, "platformPrice": {"platform": "string", "op": "set", "value": 0, "rounding": "up"}, "descriptionFooter": {"append": "string", "remove": "string"}}, "allowLive": True, "dryRun": True, "filters": {"listedMoreThanDays": 0, "noSaleDays": 0, "priceMin": 0, "priceMax": 0, "viewsLessThan": 0, "favoritesLessThan": 0, "quantityAvailableLessThanOrEqual": 0, "listedOnLessThan": 0, "listedOnAtLeast": 0, "brandContains": "string", "hasAnyLabels": ["string"], "hasNoneLabels": ["string"], "condition": "string"}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/bulk-update/preview", strings.NewReader(`{"listingIds":["string"],"updates":{"title":{"action":"remove","value":"string","find":"string","replace":"string"},"description":{"action":"remove","value":"string","find":"string","replace":"string"},"price":{"action":"set","value":0,"rounding":"up"},"condition":{"set":"new"},"brand":{"set":"string"},"size":{"set":"string"},"colors":{"set":["string"]},"categoryId":{"set":{},"platform":"string"},"tags":{"add":["string"],"remove":["string"],"set":["string"]},"quantity":{"set":0,"adjust":0},"cogs":{"set":0},"sku":{"set":"string","fromPreset":"string"},"policyPresetId":{"set":"string","clear":"shipping"},"package":{"weightLb":0,"weightOz":0,"lengthIn":0,"widthIn":0,"heightIn":0},"acceptOffers":{"set":true},"offerFloor":{"set":0,"percentOfPrice":0},"platformPrice":{"platform":"string","op":"set","value":0,"rounding":"up"},"descriptionFooter":{"append":"string","remove":"string"}},"allowLive":true,"dryRun":true,"filters":{"listedMoreThanDays":0,"noSaleDays":0,"priceMin":0,"priceMax":0,"viewsLessThan":0,"favoritesLessThan":0,"quantityAvailableLessThanOrEqual":0,"listedOnLessThan":0,"listedOnAtLeast":0,"brandContains":"string","hasAnyLabels":["string"],"hasNoneLabels":["string"],"condition":"string"}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/bulk-update/preview');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"listingIds":["string"],"updates":{"title":{"action":"remove","value":"string","find":"string","replace":"string"},"description":{"action":"remove","value":"string","find":"string","replace":"string"},"price":{"action":"set","value":0,"rounding":"up"},"condition":{"set":"new"},"brand":{"set":"string"},"size":{"set":"string"},"colors":{"set":["string"]},"categoryId":{"set":{},"platform":"string"},"tags":{"add":["string"],"remove":["string"],"set":["string"]},"quantity":{"set":0,"adjust":0},"cogs":{"set":0},"sku":{"set":"string","fromPreset":"string"},"policyPresetId":{"set":"string","clear":"shipping"},"package":{"weightLb":0,"weightOz":0,"lengthIn":0,"widthIn":0,"heightIn":0},"acceptOffers":{"set":true},"offerFloor":{"set":0,"percentOfPrice":0},"platformPrice":{"platform":"string","op":"set","value":0,"rounding":"up"},"descriptionFooter":{"append":"string","remove":"string"}},"allowLive":true,"dryRun":true,"filters":{"listedMoreThanDays":0,"noSaleDays":0,"priceMin":0,"priceMax":0,"viewsLessThan":0,"favoritesLessThan":0,"quantityAvailableLessThanOrEqual":0,"listedOnLessThan":0,"listedOnAtLeast":0,"brandContains":"string","hasAnyLabels":["string"],"hasNoneLabels":["string"],"condition":"string"}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/bulk-update/preview')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"listingIds":["string"],"updates":{"title":{"action":"remove","value":"string","find":"string","replace":"string"},"description":{"action":"remove","value":"string","find":"string","replace":"string"},"price":{"action":"set","value":0,"rounding":"up"},"condition":{"set":"new"},"brand":{"set":"string"},"size":{"set":"string"},"colors":{"set":["string"]},"categoryId":{"set":{},"platform":"string"},"tags":{"add":["string"],"remove":["string"],"set":["string"]},"quantity":{"set":0,"adjust":0},"cogs":{"set":0},"sku":{"set":"string","fromPreset":"string"},"policyPresetId":{"set":"string","clear":"shipping"},"package":{"weightLb":0,"weightOz":0,"lengthIn":0,"widthIn":0,"heightIn":0},"acceptOffers":{"set":true},"offerFloor":{"set":0,"percentOfPrice":0},"platformPrice":{"platform":"string","op":"set","value":0,"rounding":"up"},"descriptionFooter":{"append":"string","remove":"string"}},"allowLive":true,"dryRun":true,"filters":{"listedMoreThanDays":0,"noSaleDays":0,"priceMin":0,"priceMax":0,"viewsLessThan":0,"favoritesLessThan":0,"quantityAvailableLessThanOrEqual":0,"listedOnLessThan":0,"listedOnAtLeast":0,"brandContains":"string","hasAnyLabels":["string"],"hasNoneLabels":["string"],"condition":"string"}}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/bulk-update/preview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"listingIds\":[\"string\"],\"updates\":{\"title\":{\"action\":\"remove\",\"value\":\"string\",\"find\":\"string\",\"replace\":\"string\"},\"description\":{\"action\":\"remove\",\"value\":\"string\",\"find\":\"string\",\"replace\":\"string\"},\"price\":{\"action\":\"set\",\"value\":0,\"rounding\":\"up\"},\"condition\":{\"set\":\"new\"},\"brand\":{\"set\":\"string\"},\"size\":{\"set\":\"string\"},\"colors\":{\"set\":[\"string\"]},\"categoryId\":{\"set\":{},\"platform\":\"string\"},\"tags\":{\"add\":[\"string\"],\"remove\":[\"string\"],\"set\":[\"string\"]},\"quantity\":{\"set\":0,\"adjust\":0},\"cogs\":{\"set\":0},\"sku\":{\"set\":\"string\",\"fromPreset\":\"string\"},\"policyPresetId\":{\"set\":\"string\",\"clear\":\"shipping\"},\"package\":{\"weightLb\":0,\"weightOz\":0,\"lengthIn\":0,\"widthIn\":0,\"heightIn\":0},\"acceptOffers\":{\"set\":true},\"offerFloor\":{\"set\":0,\"percentOfPrice\":0},\"platformPrice\":{\"platform\":\"string\",\"op\":\"set\",\"value\":0,\"rounding\":\"up\"},\"descriptionFooter\":{\"append\":\"string\",\"remove\":\"string\"}},\"allowLive\":true,\"dryRun\":true,\"filters\":{\"listedMoreThanDays\":0,\"noSaleDays\":0,\"priceMin\":0,\"priceMax\":0,\"viewsLessThan\":0,\"favoritesLessThan\":0,\"quantityAvailableLessThanOrEqual\":0,\"listedOnLessThan\":0,\"listedOnAtLeast\":0,\"brandContains\":\"string\",\"hasAnyLabels\":[\"string\"],\"hasNoneLabels\":[\"string\"],\"condition\":\"string\"}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingbulkupdatepreview](https://crossly.net/docs/ref-createlistingbulkupdatepreview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
