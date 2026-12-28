<!-- Synced from https://crossly.net/docs/ref-getrentalpolicy.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The return and payment policies a rental inherits from Settings › Policies, resolved for the store (or for one listing with ?listingId): preset ids and names, the level each came from, the return line, protections, arrival photos, the deposit claim window in days, a required deposit in basis points, accepted methods, and editPath.

> Read this page on crossly.net: **[crossly.net/docs/ref-getrentalpolicy](https://crossly.net/docs/ref-getrentalpolicy)**, the always-current version.

## The return and payment policies a rental inherits from Settings › Policies, resolved for the store (or for one listing with ?listingId): preset ids and names, the level each came from, the return line, protections, arrival photos, the deposit claim window in days, a required deposit in basis points, accepted methods, and editPath.

**`GET https://crossly.net/api/v1/rentals/policy`** — The return and payment policies a rental inherits from Settings › Policies, resolved for the store (or for one listing with ?listingId): preset ids and names, the level each came from, the return line, protections, arrival photos, the deposit claim window in days, a required deposit in basis points, accepted methods, and editPath.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `listingId` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | no |  |
| `data.return` | object | yes |  |
| `data.return.presetId` | string | no | The preset id, or null when nothing is set (the built-in default). |
| `data.return.presetName` | string | no |  |
| `data.return.level` | string | yes | Where in the cascade it came from (listing, store, seller default, …). One of: `store` \| `default` \| `override` \| `legacy` \| `listing` \| `seller_default`. |
| `data.return.summary` | string | no | One line a renter reads ("30 days · seller pays"). |
| `data.return.editPath` | string | yes | The seller's editor for this policy (Settings › Policies), or the list to create one when none is set. |
| `data.return.protections` | string[] | yes |  |
| `data.return.arrivalPhotos` | object | yes |  |
| `data.return.claimWindowDays` | number | no | Days after the return the seller may claim on the deposit; null = the rentals default. |
| `data.payment` | object | yes |  |
| `data.payment.presetId` | string | no | The preset id, or null when nothing is set (the built-in default). |
| `data.payment.presetName` | string | no |  |
| `data.payment.level` | string | yes | Where in the cascade it came from (listing, store, seller default, …). One of: `store` \| `default` \| `override` \| `legacy` \| `listing` \| `seller_default`. |
| `data.payment.summary` | string | no | One line a renter reads ("30 days · seller pays"). |
| `data.payment.editPath` | string | yes | The seller's editor for this policy (Settings › Policies), or the list to create one when none is set. |
| `data.payment.acceptedMethods` | string[] | yes |  |
| `data.payment.depositRequiredBps` | number | no | A deposit the payment policy requires, as basis points of the item's price; null = none. |
| `data.returnPolicyOverride` | string | no | The offer's own return text, when the seller wrote one: it overrides the policy's return line. |
| `data.returnPolicyText` | string | no | What the renter reads as the return policy: the override, else the policy's line. |

```json
{
  "data": {
    "return": {
      "presetId": "string",
      "presetName": "string",
      "level": "store",
      "summary": "string",
      "editPath": "string",
      "protections": [
        "string"
      ],
      "arrivalPhotos": {
        "required": true,
        "windowHours": 0
      },
      "claimWindowDays": 0
    },
    "payment": {
      "presetId": "string",
      "presetName": "string",
      "level": "store",
      "summary": "string",
      "editPath": "string",
      "acceptedMethods": [
        "string"
      ],
      "depositRequiredBps": 0
    },
    "returnPolicyOverride": "string",
    "returnPolicyText": "string"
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
curl -X GET "https://crossly.net/api/v1/rentals/policy" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/rentals/policy', {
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
    "https://crossly.net/api/v1/rentals/policy",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/rentals/policy", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/rentals/policy');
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

uri = URI('https://crossly.net/api/v1/rentals/policy')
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
    .uri(URI.create("https://crossly.net/api/v1/rentals/policy"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getrentalpolicy](https://crossly.net/docs/ref-getrentalpolicy). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
