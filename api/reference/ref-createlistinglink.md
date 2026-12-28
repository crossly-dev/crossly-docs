<!-- Synced from https://crossly.net/docs/ref-createlistinglink.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Link a live marketplace listing your app already manages into Crossly (no re-listing). Idempotent.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistinglink](https://crossly.net/docs/ref-createlistinglink)**, the always-current version.

## Link a live marketplace listing your app already manages into Crossly (no re-listing). Idempotent.

**`POST https://crossly.net/api/v1/listings/link`** — Link a live marketplace listing your app already manages into Crossly (no re-listing). Idempotent.

Direct when Crossly holds the seller's own connection (verified by item id: exists, active, theirs); relayed otherwise, on your attestation plus `snapshot`. The listing shows "Managed by <your app>". Your revenue share is charged only on sales made on Crossly Shop; sales on eBay or any other marketplace never carry an app fee.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `platform` | string | yes |  |
| `externalId` | string | yes |  |
| `crosslyListingId` | string | no |  |
| `snapshot` | object | no |  |
| `snapshot.title` | string | yes |  |
| `snapshot.price` | number | yes |  |
| `snapshot.quantity` | number | yes |  |
| `snapshot.status` | string | yes | One of: `active` \| `sold` \| `ended`. |
| `snapshot.currency` | string | no |  |
| `snapshot.url` | string | no |  |
| `snapshot.images` | string[] | no |  |
| `snapshot.description` | string | no |  |
| `snapshot.sku` | string | no |  |
| `snapshot.identifiers` | object | no |  |
| `snapshot.condition` | string | no |  |
| `snapshot.brand` | string | no |  |
| `snapshot.categoryId` | string | no |  |
| `sequence` | number | no |  |

```json
{
  "platform": "string",
  "externalId": "string",
  "crosslyListingId": "string",
  "snapshot": {
    "title": "string",
    "price": 0,
    "quantity": 0,
    "status": "active",
    "currency": "string",
    "url": "string",
    "images": [
      "string"
    ],
    "description": "string",
    "sku": "string",
    "identifiers": {},
    "condition": "string",
    "brand": "string",
    "categoryId": "string"
  },
  "sequence": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `outcome` | string | yes | One of: `linked` \| `already_linked`. |
| `listingId` | string | yes |  |
| `platformListingId` | string | yes |  |
| `created` | boolean | yes | True when a new Crossly listing was created (false = attached to an existing one). |
| `management` | object | yes |  |
| `management.origin` | string | yes | One of: `linked` \| `created`. |
| `management.managingApp` | object | yes |  |
| `management.managingApp.clientId` | string | yes | The Atlas/OAuth client id the app authenticates with. |
| `management.managingApp.name` | string | yes | The app's display name ("Infinity"). |
| `management.platform` | string | no |  |
| `management.externalId` | string | no |  |
| `management.channel` | string | no | One of: `direct` \| `relayed`. |
| `management.verification` | string | no | One of: `verified` \| `attested` \| `mismatch`. |
| `management.linkedAt` | string | no |  |
| `management.crosslyShopFeeBps` | number | yes | Charged ONLY on sales made on Crossly Shop; sales on eBay or any other marketplace never carry an app fee. The seller's agreed revenue share on this app's install (oauth_grants.agreed_rev_share_bps); 0 = none (free app, revoked grant). |
| `management.openCommands` | number | yes | Commands the app has not completed yet (delist/update/relist). |
| `management.attention` | object | no | Oldest failed/expired command, surfaced to the seller. |
| `management.attention.commandId` | string | yes |  |
| `management.attention.type` | string | yes | One of: `relist` \| `delist` \| `update` \| `submit_tracking` \| `remove_tracking` \| `cancel_order` \| `refund_order` \| `message_buyer`. |
| `management.attention.state` | string | yes | One of: `expired` \| `pending` \| `completed` \| `cancelled` \| `failed` \| `acked`. |
| `management.attention.reason` | string | no |  |

```json
{
  "outcome": "linked",
  "listingId": "string",
  "platformListingId": "string",
  "created": true,
  "management": {
    "origin": "linked",
    "managingApp": {
      "clientId": "string",
      "name": "string"
    },
    "platform": "string",
    "externalId": "string",
    "channel": "direct",
    "verification": "verified",
    "linkedAt": "string",
    "crosslyShopFeeBps": 0,
    "openCommands": 0,
    "attention": {
      "commandId": "string",
      "type": "relist",
      "state": "expired",
      "reason": "string"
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
curl -X POST "https://crossly.net/api/v1/listings/link" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"platform":"string","externalId":"string","crosslyListingId":"string","snapshot":{"title":"string","price":0,"quantity":0,"status":"active","currency":"string","url":"string","images":["string"],"description":"string","sku":"string","identifiers":{},"condition":"string","brand":"string","categoryId":"string"},"sequence":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/link', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"platform":"string","externalId":"string","crosslyListingId":"string","snapshot":{"title":"string","price":0,"quantity":0,"status":"active","currency":"string","url":"string","images":["string"],"description":"string","sku":"string","identifiers":{},"condition":"string","brand":"string","categoryId":"string"},"sequence":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/link",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"platform": "string", "externalId": "string", "crosslyListingId": "string", "snapshot": {"title": "string", "price": 0, "quantity": 0, "status": "active", "currency": "string", "url": "string", "images": ["string"], "description": "string", "sku": "string", "identifiers": {}, "condition": "string", "brand": "string", "categoryId": "string"}, "sequence": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/link", strings.NewReader(`{"platform":"string","externalId":"string","crosslyListingId":"string","snapshot":{"title":"string","price":0,"quantity":0,"status":"active","currency":"string","url":"string","images":["string"],"description":"string","sku":"string","identifiers":{},"condition":"string","brand":"string","categoryId":"string"},"sequence":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/link');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"platform":"string","externalId":"string","crosslyListingId":"string","snapshot":{"title":"string","price":0,"quantity":0,"status":"active","currency":"string","url":"string","images":["string"],"description":"string","sku":"string","identifiers":{},"condition":"string","brand":"string","categoryId":"string"},"sequence":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/link')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"platform":"string","externalId":"string","crosslyListingId":"string","snapshot":{"title":"string","price":0,"quantity":0,"status":"active","currency":"string","url":"string","images":["string"],"description":"string","sku":"string","identifiers":{},"condition":"string","brand":"string","categoryId":"string"},"sequence":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/link"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"platform\":\"string\",\"externalId\":\"string\",\"crosslyListingId\":\"string\",\"snapshot\":{\"title\":\"string\",\"price\":0,\"quantity\":0,\"status\":\"active\",\"currency\":\"string\",\"url\":\"string\",\"images\":[\"string\"],\"description\":\"string\",\"sku\":\"string\",\"identifiers\":{},\"condition\":\"string\",\"brand\":\"string\",\"categoryId\":\"string\"},\"sequence\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistinglink](https://crossly.net/docs/ref-createlistinglink). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
