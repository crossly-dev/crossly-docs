<!-- Synced from https://crossly.net/docs/ref-updateconnectionpolicymanagement.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Turn Crossly policy management on or off for one eBay or Etsy account.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateconnectionpolicymanagement](https://crossly.net/docs/ref-updateconnectionpolicymanagement)**, the always-current version.

## Turn Crossly policy management on or off for one eBay or Etsy account.

**`PUT https://crossly.net/api/v1/connections/policy-management/{connectionId}`** — Turn Crossly policy management on or off for one eBay or Etsy account.

Body `{ managed: boolean }`. On: Crossly may overwrite that account's own policies with your default presets and queues a sync now (409 for an ineligible account, e.g. non-US eBay). Off: Crossly stops touching them. A connection that is not yours (or not eBay/Etsy) is a 404.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `connectionId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `managed` | boolean | yes |  |

```json
{
  "managed": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `connectionId` | string | yes |  |
| `platform` | string | yes | One of: `ebay` \| `etsy` \| `shopify` \| `google_shopping` \| `allegro` \| `trademe`. |
| `label` | string | yes | The account's name on the marketplace (username / shop), else the platform. |
| `marketplaceId` | string | no | eBay only: EBAY_US, EBAY_GB, … (a NULL column means EBAY_US). |
| `eligible` | boolean | yes | Whether Crossly can manage this account's policies at all. |
| `ineligibleReason` | string | no | Why not, when `eligible` is false. One of: `ebay_non_us` \| `inactive`. |
| `managed` | boolean | yes |  |
| `notes` | ListConnectionPolicyManagementItemNotes[] | yes | Sync notes (adopted Seller Hub edits, skipped destinations), newest last. |
| `notes.message` | string | yes |  |
| `notes.presetId` | string | no |  |
| `notes.state` | string | no | e.g. 'adopted' \| 'diverged' \| 'synced' \| 'error'. |
| `notes.platformPolicyId` | string | no | The marketplace's id of the policy/profile the note is about. |
| `notes.at` | string | no |  |

```json
{
  "connectionId": "string",
  "platform": "ebay",
  "label": "string",
  "marketplaceId": "string",
  "eligible": true,
  "ineligibleReason": "ebay_non_us",
  "managed": true,
  "notes": [
    {
      "message": "string",
      "presetId": "string",
      "state": "string",
      "platformPolicyId": "string",
      "at": "string"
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
curl -X PUT "https://crossly.net/api/v1/connections/policy-management/{connectionId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"managed":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/connections/policy-management/{connectionId}', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"managed":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/connections/policy-management/{connectionId}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"managed": True},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/connections/policy-management/{connectionId}", strings.NewReader(`{"managed":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/connections/policy-management/{connectionId}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"managed":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/connections/policy-management/{connectionId}')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"managed":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/connections/policy-management/{connectionId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"managed\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateconnectionpolicymanagement](https://crossly.net/docs/ref-updateconnectionpolicymanagement). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
