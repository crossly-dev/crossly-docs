<!-- Synced from https://crossly.net/docs/ref-createlisting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a listing and fan out crosspost jobs across platforms.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlisting](https://crossly.net/docs/ref-createlisting)**, the always-current version.

## Create a listing and fan out crosspost jobs across platforms.

**`POST https://crossly.net/api/v1/listings`** — Create a listing and fan out crosspost jobs across platforms.

Listing fields go in `data`. Channel apps can also send `categoryId` (GET /v1/categories/search), `itemSpecifics` (validated against GET /v1/categories/:id/aspects; `warnings` lists soft problems), `condition`, `brand`, per-marketplace `overrides` and `policies` (preset ids from GET /v1/policies), folded in the way the web form does: an override replaces the master value on that marketplace, anything derived only fills blanks. Omit `platforms` (or send []) to save a draft and dispatch nothing: the only create a `listings:draft` token may make (it also may not schedule or set status active; 403 insufficient_scope otherwise). `clientReferenceId` is your own id for the item: a repeat returns the listing already made, and it comes back on listings, orders, sales and webhooks.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes | Listing data — merged with any inventory-item defaults. |
| `clientReferenceId` | string | no | The caller's own id for this listing (its SKU / product id). A repeat with the same reference returns the listing already made (200, `existing: true`) instead of creating a second one. Scoped to the calling app. |
| `packageWeightAndSize` |  | no |  |
| `listingPolicies` |  | no |  |
| `shippingDetails` |  | no |  |
| `dispatchTimeMax` |  | no |  |
| `shippingPackageDetails` |  | no |  |
| `policies` | object | no |  |
| `policies.returnPresetId` | string | no |  |
| `policies.shippingPresetId` | string | no |  |
| `policies.paymentPresetId` | string | no |  |
| `categoryId` | string | no | A canonical category id (GET /v1/categories/search). |
| `itemSpecifics` | object | no | Aspect name -> value or values (GET /v1/categories/:id/aspects). |
| `strictItemSpecifics` | boolean | no | Refuse (422) instead of warn when a required aspect is missing. |
| `condition` | string | no | One of: `new` \| `fair` \| `good` \| `refurbished` \| `like_new` \| `poor`. |
| `brand` | string | no |  |
| `overrides` | object | no | Per-marketplace overrides, e.g. { ebay: { conditionId: '3000' }, poshmark: { brand: 'Nike' } }; `photos` ({ ids: [<photo url>] }) is that marketplace's photo subset and order. |
| `supplier` | object | no |  |
| `supplier.name` | string | yes |  |
| `supplier.kind` | string | no | One of: `wholesale` \| `retailer`. |
| `supplier.productUrl` | string | no |  |
| `supplier.productId` | string | no |  |
| `supplier.sku` | string | no |  |
| `supplier.handlingTimeDays` | number | no |  |
| `supplier.shipFromRegion` | string | no |  |
| `aiMediaUrls` | string[] | no |  |
| `aiMediaDeclared` | boolean | no | The seller's own "this listing uses AI images/video" declaration. |
| `inventoryItemId` | string | no |  |
| `createInventoryItem` | boolean | no | Create the inventory item behind this listing from its own fields. Without an item there is no quantity to decrement on a sale, no cost basis, no aging, and the listing is invisible to every inventory analytic — an agent bulk-creating a catalogue would produce a shelf that reports as empty. Ignored when `inventoryItemId` is supplied. |
| `inventoryItemQuantity` | number | no | Physical units on the shelf. Defaults to the listing's `quantity`, then 1. Distinct from the advertised quantity when a listing consumes several units per sale. |
| `compositionQuantity` | number | no | Units of the item consumed per sale of this listing. |
| `platforms` | string[] | no | Platforms to crosspost to. Each entry gets a dispatched job. Empty or absent = save a draft and dispatch nothing (the only create a `listings:draft` token may make). |
| `storefrontId` | string | no | Crossly only: the store to publish into (default store when omitted); 422 storefront_requirements_missing if it is not set up. |
| `automationAssignedRuleIds` | string[] | no | Per-listing automation overrides (see migration 0098). Force-include or exempt this listing from specific rules / workflow chains. |
| `automationBlockedRuleIds` | string[] | no |  |
| `automationAssignedChainIds` | string[] | no |  |
| `automationBlockedChainIds` | string[] | no |  |
| `workflowAssignedIds` | string[] | no | Per-listing workflow overrides (docs/WORKFLOWS.md §10): force-include / exempt this listing. |
| `workflowBlockedIds` | string[] | no |  |

```json
{
  "data": {},
  "clientReferenceId": "string",
  "packageWeightAndSize": {},
  "listingPolicies": {},
  "shippingDetails": {},
  "dispatchTimeMax": {},
  "shippingPackageDetails": {},
  "policies": {
    "returnPresetId": "string",
    "shippingPresetId": "string",
    "paymentPresetId": "string"
  },
  "categoryId": "string",
  "itemSpecifics": {},
  "strictItemSpecifics": true,
  "condition": "new",
  "brand": "string",
  "overrides": {},
  "supplier": {
    "name": "string",
    "kind": "wholesale",
    "productUrl": "string",
    "productId": "string",
    "sku": "string",
    "handlingTimeDays": 0,
    "shipFromRegion": "string"
  },
  "aiMediaUrls": [
    "string"
  ],
  "aiMediaDeclared": true,
  "inventoryItemId": "string",
  "createInventoryItem": true,
  "inventoryItemQuantity": 0,
  "compositionQuantity": 0,
  "platforms": [
    "string"
  ],
  "storefrontId": "string",
  "automationAssignedRuleIds": [
    "string"
  ],
  "automationBlockedRuleIds": [
    "string"
  ],
  "automationAssignedChainIds": [
    "string"
  ],
  "automationBlockedChainIds": [
    "string"
  ],
  "workflowAssignedIds": [
    "string"
  ],
  "workflowBlockedIds": [
    "string"
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `listing` | object | yes |  |
| `listing.id` | string | yes |  |
| `jobs` | CreateListingResponseJobs[] | yes | One dispatched crosspost job per accepted platform. |
| `jobs.platform` | string | yes |  |
| `jobs.jobId` | string | yes |  |
| `skipped` | CreateListingResponseSkipped[] | yes | Platforms not dispatched, and why (category gate, dropship_not_allowed_on_platform, a dispatch refusal such as validation_error "Add a weight before listing", ...). The listing itself was created. |
| `skipped.platform` | string | yes |  |
| `skipped.reason` | string | yes |  |
| `skipped.code` | string | no |  |
| `bulkJobId` | string | no |  |
| `clientReferenceId` | string | no |  |
| `existing` | boolean | no |  |
| `warnings` | CreateListingResponseWarnings[] | no | Soft item-specifics problems (strictItemSpecifics off) and eBay fields accepted but mapped or ignored. |
| `warnings.code` | string | yes | `description_truncated`: the HTML description ends mid-tag or unbalanced (lib/description-view.ts). One of: `item_specifics_invalid` \| `aspect_cardinality` \| `aspect_required_missing` \| `aspect_unknown` \| `aspect_value_too_long` \| `ebay_field_ignored` \| `ebay_field_mapped` \| `description_truncated`. |
| `warnings.aspect` | string | no |  |
| `warnings.field` | string | no |  |
| `warnings.message` | string | yes |  |

```json
{
  "listing": {
    "id": "string"
  },
  "jobs": [
    {
      "platform": "string",
      "jobId": "string"
    }
  ],
  "skipped": [
    {
      "platform": "string",
      "reason": "string",
      "code": "string"
    }
  ],
  "bulkJobId": "string",
  "clientReferenceId": "string",
  "existing": true,
  "warnings": [
    {
      "code": "item_specifics_invalid",
      "aspect": "string",
      "field": "string",
      "message": "string"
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
curl -X POST "https://crossly.net/api/v1/listings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"data":{},"clientReferenceId":"string","packageWeightAndSize":{},"listingPolicies":{},"shippingDetails":{},"dispatchTimeMax":{},"shippingPackageDetails":{},"policies":{"returnPresetId":"string","shippingPresetId":"string","paymentPresetId":"string"},"categoryId":"string","itemSpecifics":{},"strictItemSpecifics":true,"condition":"new","brand":"string","overrides":{},"supplier":{"name":"string","kind":"wholesale","productUrl":"string","productId":"string","sku":"string","handlingTimeDays":0,"shipFromRegion":"string"},"aiMediaUrls":["string"],"aiMediaDeclared":true,"inventoryItemId":"string","createInventoryItem":true,"inventoryItemQuantity":0,"compositionQuantity":0,"platforms":["string"],"storefrontId":"string","automationAssignedRuleIds":["string"],"automationBlockedRuleIds":["string"],"automationAssignedChainIds":["string"],"automationBlockedChainIds":["string"],"workflowAssignedIds":["string"],"workflowBlockedIds":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"data":{},"clientReferenceId":"string","packageWeightAndSize":{},"listingPolicies":{},"shippingDetails":{},"dispatchTimeMax":{},"shippingPackageDetails":{},"policies":{"returnPresetId":"string","shippingPresetId":"string","paymentPresetId":"string"},"categoryId":"string","itemSpecifics":{},"strictItemSpecifics":true,"condition":"new","brand":"string","overrides":{},"supplier":{"name":"string","kind":"wholesale","productUrl":"string","productId":"string","sku":"string","handlingTimeDays":0,"shipFromRegion":"string"},"aiMediaUrls":["string"],"aiMediaDeclared":true,"inventoryItemId":"string","createInventoryItem":true,"inventoryItemQuantity":0,"compositionQuantity":0,"platforms":["string"],"storefrontId":"string","automationAssignedRuleIds":["string"],"automationBlockedRuleIds":["string"],"automationAssignedChainIds":["string"],"automationBlockedChainIds":["string"],"workflowAssignedIds":["string"],"workflowBlockedIds":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"data": {}, "clientReferenceId": "string", "packageWeightAndSize": {}, "listingPolicies": {}, "shippingDetails": {}, "dispatchTimeMax": {}, "shippingPackageDetails": {}, "policies": {"returnPresetId": "string", "shippingPresetId": "string", "paymentPresetId": "string"}, "categoryId": "string", "itemSpecifics": {}, "strictItemSpecifics": True, "condition": "new", "brand": "string", "overrides": {}, "supplier": {"name": "string", "kind": "wholesale", "productUrl": "string", "productId": "string", "sku": "string", "handlingTimeDays": 0, "shipFromRegion": "string"}, "aiMediaUrls": ["string"], "aiMediaDeclared": True, "inventoryItemId": "string", "createInventoryItem": True, "inventoryItemQuantity": 0, "compositionQuantity": 0, "platforms": ["string"], "storefrontId": "string", "automationAssignedRuleIds": ["string"], "automationBlockedRuleIds": ["string"], "automationAssignedChainIds": ["string"], "automationBlockedChainIds": ["string"], "workflowAssignedIds": ["string"], "workflowBlockedIds": ["string"]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings", strings.NewReader(`{"data":{},"clientReferenceId":"string","packageWeightAndSize":{},"listingPolicies":{},"shippingDetails":{},"dispatchTimeMax":{},"shippingPackageDetails":{},"policies":{"returnPresetId":"string","shippingPresetId":"string","paymentPresetId":"string"},"categoryId":"string","itemSpecifics":{},"strictItemSpecifics":true,"condition":"new","brand":"string","overrides":{},"supplier":{"name":"string","kind":"wholesale","productUrl":"string","productId":"string","sku":"string","handlingTimeDays":0,"shipFromRegion":"string"},"aiMediaUrls":["string"],"aiMediaDeclared":true,"inventoryItemId":"string","createInventoryItem":true,"inventoryItemQuantity":0,"compositionQuantity":0,"platforms":["string"],"storefrontId":"string","automationAssignedRuleIds":["string"],"automationBlockedRuleIds":["string"],"automationAssignedChainIds":["string"],"automationBlockedChainIds":["string"],"workflowAssignedIds":["string"],"workflowBlockedIds":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"data":{},"clientReferenceId":"string","packageWeightAndSize":{},"listingPolicies":{},"shippingDetails":{},"dispatchTimeMax":{},"shippingPackageDetails":{},"policies":{"returnPresetId":"string","shippingPresetId":"string","paymentPresetId":"string"},"categoryId":"string","itemSpecifics":{},"strictItemSpecifics":true,"condition":"new","brand":"string","overrides":{},"supplier":{"name":"string","kind":"wholesale","productUrl":"string","productId":"string","sku":"string","handlingTimeDays":0,"shipFromRegion":"string"},"aiMediaUrls":["string"],"aiMediaDeclared":true,"inventoryItemId":"string","createInventoryItem":true,"inventoryItemQuantity":0,"compositionQuantity":0,"platforms":["string"],"storefrontId":"string","automationAssignedRuleIds":["string"],"automationBlockedRuleIds":["string"],"automationAssignedChainIds":["string"],"automationBlockedChainIds":["string"],"workflowAssignedIds":["string"],"workflowBlockedIds":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"data":{},"clientReferenceId":"string","packageWeightAndSize":{},"listingPolicies":{},"shippingDetails":{},"dispatchTimeMax":{},"shippingPackageDetails":{},"policies":{"returnPresetId":"string","shippingPresetId":"string","paymentPresetId":"string"},"categoryId":"string","itemSpecifics":{},"strictItemSpecifics":true,"condition":"new","brand":"string","overrides":{},"supplier":{"name":"string","kind":"wholesale","productUrl":"string","productId":"string","sku":"string","handlingTimeDays":0,"shipFromRegion":"string"},"aiMediaUrls":["string"],"aiMediaDeclared":true,"inventoryItemId":"string","createInventoryItem":true,"inventoryItemQuantity":0,"compositionQuantity":0,"platforms":["string"],"storefrontId":"string","automationAssignedRuleIds":["string"],"automationBlockedRuleIds":["string"],"automationAssignedChainIds":["string"],"automationBlockedChainIds":["string"],"workflowAssignedIds":["string"],"workflowBlockedIds":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"data\":{},\"clientReferenceId\":\"string\",\"packageWeightAndSize\":{},\"listingPolicies\":{},\"shippingDetails\":{},\"dispatchTimeMax\":{},\"shippingPackageDetails\":{},\"policies\":{\"returnPresetId\":\"string\",\"shippingPresetId\":\"string\",\"paymentPresetId\":\"string\"},\"categoryId\":\"string\",\"itemSpecifics\":{},\"strictItemSpecifics\":true,\"condition\":\"new\",\"brand\":\"string\",\"overrides\":{},\"supplier\":{\"name\":\"string\",\"kind\":\"wholesale\",\"productUrl\":\"string\",\"productId\":\"string\",\"sku\":\"string\",\"handlingTimeDays\":0,\"shipFromRegion\":\"string\"},\"aiMediaUrls\":[\"string\"],\"aiMediaDeclared\":true,\"inventoryItemId\":\"string\",\"createInventoryItem\":true,\"inventoryItemQuantity\":0,\"compositionQuantity\":0,\"platforms\":[\"string\"],\"storefrontId\":\"string\",\"automationAssignedRuleIds\":[\"string\"],\"automationBlockedRuleIds\":[\"string\"],\"automationAssignedChainIds\":[\"string\"],\"automationBlockedChainIds\":[\"string\"],\"workflowAssignedIds\":[\"string\"],\"workflowBlockedIds\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlisting](https://crossly.net/docs/ref-createlisting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
