<!-- Synced from https://crossly.net/docs/ref-updatelisting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit a listing and fan out update jobs to existing platform listings.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatelisting](https://crossly.net/docs/ref-updatelisting)**, the always-current version.

## Edit a listing and fan out update jobs to existing platform listings.

**`PATCH https://crossly.net/api/v1/listings/{id}`** — Edit a listing and fan out update jobs to existing platform listings.

The fields to change go in `changes` (a sparse object, e.g. `{ "changes": { "price": 24.99 } }`). `data` is accepted as an alias of `changes` (the name create and bulk create use); sending both is a 400. Omit `platforms` to push the edit everywhere the listing is live. `clientReferenceId` sets (null clears) your own id for the listing; a body with only it needs no `changes`. A `listings:draft` token may edit draft listings only (403 insufficient_scope otherwise), except a clientReferenceId-only body.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `changes` | object | no |  |
| `aiMediaUrls` | string[] | no |  |
| `aiMediaDeclared` | boolean | no |  |
| `platforms` | string[] | no |  |
| `storefrontId` | string | no |  |
| `automationAssignedRuleIds` | string[] | no |  |
| `automationBlockedRuleIds` | string[] | no |  |
| `automationAssignedChainIds` | string[] | no |  |
| `automationBlockedChainIds` | string[] | no |  |
| `workflowAssignedIds` | string[] | no |  |
| `workflowBlockedIds` | string[] | no |  |
| `categoryId` | string | no |  |
| `itemSpecifics` | object | no |  |
| `strictItemSpecifics` | boolean | no |  |
| `condition` | string | no | One of: `new` \| `like_new` \| `good` \| `fair` \| `poor` \| `refurbished`. |
| `brand` | string | no |  |
| `overrides` | object | no |  |
| `policies` | object | no |  |
| `policies.returnPresetId` | string | no |  |
| `policies.shippingPresetId` | string | no |  |
| `policies.paymentPresetId` | string | no |  |
| `packageWeightAndSize` |  | no |  |
| `listingPolicies` |  | no |  |
| `shippingDetails` |  | no |  |
| `dispatchTimeMax` |  | no |  |
| `shippingPackageDetails` |  | no |  |
| `clientReferenceId` | string | no |  |
| `data` | object | no |  |

```json
{
  "changes": {},
  "aiMediaUrls": [
    "string"
  ],
  "aiMediaDeclared": true,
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
  ],
  "categoryId": "string",
  "itemSpecifics": {},
  "strictItemSpecifics": true,
  "condition": "new",
  "brand": "string",
  "overrides": {},
  "policies": {
    "returnPresetId": "string",
    "shippingPresetId": "string",
    "paymentPresetId": "string"
  },
  "packageWeightAndSize": {},
  "listingPolicies": {},
  "shippingDetails": {},
  "dispatchTimeMax": {},
  "shippingPackageDetails": {},
  "clientReferenceId": "string",
  "data": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `jobs` | object[] | yes |  |
| `clientReferenceId` | string | no |  |

```json
{
  "jobs": [
    {}
  ],
  "clientReferenceId": "string"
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
curl -X PATCH "https://crossly.net/api/v1/listings/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"changes":{},"aiMediaUrls":["string"],"aiMediaDeclared":true,"platforms":["string"],"storefrontId":"string","automationAssignedRuleIds":["string"],"automationBlockedRuleIds":["string"],"automationAssignedChainIds":["string"],"automationBlockedChainIds":["string"],"workflowAssignedIds":["string"],"workflowBlockedIds":["string"],"categoryId":"string","itemSpecifics":{},"strictItemSpecifics":true,"condition":"new","brand":"string","overrides":{},"policies":{"returnPresetId":"string","shippingPresetId":"string","paymentPresetId":"string"},"packageWeightAndSize":{},"listingPolicies":{},"shippingDetails":{},"dispatchTimeMax":{},"shippingPackageDetails":{},"clientReferenceId":"string","data":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"changes":{},"aiMediaUrls":["string"],"aiMediaDeclared":true,"platforms":["string"],"storefrontId":"string","automationAssignedRuleIds":["string"],"automationBlockedRuleIds":["string"],"automationAssignedChainIds":["string"],"automationBlockedChainIds":["string"],"workflowAssignedIds":["string"],"workflowBlockedIds":["string"],"categoryId":"string","itemSpecifics":{},"strictItemSpecifics":true,"condition":"new","brand":"string","overrides":{},"policies":{"returnPresetId":"string","shippingPresetId":"string","paymentPresetId":"string"},"packageWeightAndSize":{},"listingPolicies":{},"shippingDetails":{},"dispatchTimeMax":{},"shippingPackageDetails":{},"clientReferenceId":"string","data":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/listings/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"changes": {}, "aiMediaUrls": ["string"], "aiMediaDeclared": True, "platforms": ["string"], "storefrontId": "string", "automationAssignedRuleIds": ["string"], "automationBlockedRuleIds": ["string"], "automationAssignedChainIds": ["string"], "automationBlockedChainIds": ["string"], "workflowAssignedIds": ["string"], "workflowBlockedIds": ["string"], "categoryId": "string", "itemSpecifics": {}, "strictItemSpecifics": True, "condition": "new", "brand": "string", "overrides": {}, "policies": {"returnPresetId": "string", "shippingPresetId": "string", "paymentPresetId": "string"}, "packageWeightAndSize": {}, "listingPolicies": {}, "shippingDetails": {}, "dispatchTimeMax": {}, "shippingPackageDetails": {}, "clientReferenceId": "string", "data": {}},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/listings/{id}", strings.NewReader(`{"changes":{},"aiMediaUrls":["string"],"aiMediaDeclared":true,"platforms":["string"],"storefrontId":"string","automationAssignedRuleIds":["string"],"automationBlockedRuleIds":["string"],"automationAssignedChainIds":["string"],"automationBlockedChainIds":["string"],"workflowAssignedIds":["string"],"workflowBlockedIds":["string"],"categoryId":"string","itemSpecifics":{},"strictItemSpecifics":true,"condition":"new","brand":"string","overrides":{},"policies":{"returnPresetId":"string","shippingPresetId":"string","paymentPresetId":"string"},"packageWeightAndSize":{},"listingPolicies":{},"shippingDetails":{},"dispatchTimeMax":{},"shippingPackageDetails":{},"clientReferenceId":"string","data":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"changes":{},"aiMediaUrls":["string"],"aiMediaDeclared":true,"platforms":["string"],"storefrontId":"string","automationAssignedRuleIds":["string"],"automationBlockedRuleIds":["string"],"automationAssignedChainIds":["string"],"automationBlockedChainIds":["string"],"workflowAssignedIds":["string"],"workflowBlockedIds":["string"],"categoryId":"string","itemSpecifics":{},"strictItemSpecifics":true,"condition":"new","brand":"string","overrides":{},"policies":{"returnPresetId":"string","shippingPresetId":"string","paymentPresetId":"string"},"packageWeightAndSize":{},"listingPolicies":{},"shippingDetails":{},"dispatchTimeMax":{},"shippingPackageDetails":{},"clientReferenceId":"string","data":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"changes":{},"aiMediaUrls":["string"],"aiMediaDeclared":true,"platforms":["string"],"storefrontId":"string","automationAssignedRuleIds":["string"],"automationBlockedRuleIds":["string"],"automationAssignedChainIds":["string"],"automationBlockedChainIds":["string"],"workflowAssignedIds":["string"],"workflowBlockedIds":["string"],"categoryId":"string","itemSpecifics":{},"strictItemSpecifics":true,"condition":"new","brand":"string","overrides":{},"policies":{"returnPresetId":"string","shippingPresetId":"string","paymentPresetId":"string"},"packageWeightAndSize":{},"listingPolicies":{},"shippingDetails":{},"dispatchTimeMax":{},"shippingPackageDetails":{},"clientReferenceId":"string","data":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"changes\":{},\"aiMediaUrls\":[\"string\"],\"aiMediaDeclared\":true,\"platforms\":[\"string\"],\"storefrontId\":\"string\",\"automationAssignedRuleIds\":[\"string\"],\"automationBlockedRuleIds\":[\"string\"],\"automationAssignedChainIds\":[\"string\"],\"automationBlockedChainIds\":[\"string\"],\"workflowAssignedIds\":[\"string\"],\"workflowBlockedIds\":[\"string\"],\"categoryId\":\"string\",\"itemSpecifics\":{},\"strictItemSpecifics\":true,\"condition\":\"new\",\"brand\":\"string\",\"overrides\":{},\"policies\":{\"returnPresetId\":\"string\",\"shippingPresetId\":\"string\",\"paymentPresetId\":\"string\"},\"packageWeightAndSize\":{},\"listingPolicies\":{},\"shippingDetails\":{},\"dispatchTimeMax\":{},\"shippingPackageDetails\":{},\"clientReferenceId\":\"string\",\"data\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatelisting](https://crossly.net/docs/ref-updatelisting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
