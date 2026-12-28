<!-- Synced from https://crossly.net/docs/ref-createlistingplatformtakeover.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Take over an app-managed item: Crossly acts on the marketplace itself (needs your own connection).

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingplatformtakeover](https://crossly.net/docs/ref-createlistingplatformtakeover)**, the always-current version.

## Take over an app-managed item: Crossly acts on the marketplace itself (needs your own connection).

**`POST https://crossly.net/api/v1/listings/{id}/platforms/{platform}/take-over`** — Take over an app-managed item: Crossly acts on the marketplace itself (needs your own connection).

Verifies the item is on your connected account first. mode 'direct' (default) keeps the app as manager; 'full' also unlinks it (listing.unlinked reason 'taken_over'; its Crossly Shop fee stops). An app command already acknowledged answers 409 app_command_in_flight until you send confirm: true.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |
| `platform` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `mode` | string | no | One of: `full` \| `direct`. |
| `confirm` | boolean | no |  |
| `returnTo` | string | no |  |

```json
{
  "mode": "full",
  "confirm": true,
  "returnTo": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `listingId` | string | yes |  |
| `platform` | string | yes |  |
| `externalId` | string | yes |  |
| `mode` | string | yes | One of: `full` \| `direct`. |
| `outcome` | string | yes |  |
| `cancelledCommands` | number | yes | Open commands withdrawn from the app (command.cancelled). |
| `inFlightCommands` | CreateListingPlatformTakeOverResponseInFlightCommands[] | yes | Of those, the ones the app had already acked (the seller confirmed over them). |
| `inFlightCommands.commandId` | string | yes |  |
| `inFlightCommands.type` | string | yes | One of: `relist` \| `delist` \| `update`. |
| `inFlightCommands.ackedAt` | string | no |  |
| `reissued` | number | yes | Withdrawn commands Crossly re-issued itself (e.g. a pending delist now runs directly). |
| `ebayModel` | string | no | eBay only: the item's listing model as Crossly classified it. One of: `unknown` \| `trading` \| `inventory_own` \| `inventory_foreign`. |
| `ordersSwitched` | number | yes | Orders on this row now handled directly (address fetches queued). |

```json
{
  "listingId": "string",
  "platform": "string",
  "externalId": "string",
  "mode": "full",
  "outcome": "string",
  "cancelledCommands": 0,
  "inFlightCommands": [
    {
      "commandId": "string",
      "type": "relist",
      "ackedAt": "string"
    }
  ],
  "reissued": 0,
  "ebayModel": "unknown",
  "ordersSwitched": 0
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
curl -X POST "https://crossly.net/api/v1/listings/{id}/platforms/{platform}/take-over" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"mode":"full","confirm":true,"returnTo":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/{id}/platforms/{platform}/take-over', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"mode":"full","confirm":true,"returnTo":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/{id}/platforms/{platform}/take-over",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"mode": "full", "confirm": True, "returnTo": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/{id}/platforms/{platform}/take-over", strings.NewReader(`{"mode":"full","confirm":true,"returnTo":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/{id}/platforms/{platform}/take-over');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"mode":"full","confirm":true,"returnTo":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/{id}/platforms/{platform}/take-over')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"mode":"full","confirm":true,"returnTo":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/{id}/platforms/{platform}/take-over"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"mode\":\"full\",\"confirm\":true,\"returnTo\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingplatformtakeover](https://crossly.net/docs/ref-createlistingplatformtakeover). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
