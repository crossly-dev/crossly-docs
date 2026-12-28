<!-- Synced from https://crossly.net/docs/ref-getsetupstore.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The store's setup checklist: each step (marketplace connected, ship-from, default policies, plan, extension, detected-events rules, and the optional desktop app, email inbox and teammate) with whether it is done, dismissed, optional, and the page that completes it. Derived from live state; `complete` once every required step is done or dismissed.

> Read this page on crossly.net: **[crossly.net/docs/ref-getsetupstore](https://crossly.net/docs/ref-getsetupstore)**, the always-current version.

## The store's setup checklist: each step (marketplace connected, ship-from, default policies, plan, extension, detected-events rules, and the optional desktop app, email inbox and teammate) with whether it is done, dismissed, optional, and the page that completes it. Derived from live state; `complete` once every required step is done or dismissed.

**`GET https://crossly.net/api/v1/setup/store`** — The store's setup checklist: each step (marketplace connected, ship-from, default policies, plan, extension, detected-events rules, and the optional desktop app, email inbox and teammate) with whether it is done, dismissed, optional, and the page that completes it. Derived from live state; `complete` once every required step is done or dismissed.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.storefrontId` | string | no | The store the checklist describes; null for an account with no store yet. |
| `data.steps` | GetSetupStoreResponseDataSteps[] | yes |  |
| `data.steps.id` | string | yes | One of: `marketplace` \| `email` \| `desktop` \| `plan` \| `extension` \| `policies` \| `detected-events` \| `ship-from` \| `teammate`. |
| `data.steps.label` | string | yes |  |
| `data.steps.hint` | string | yes |  |
| `data.steps.href` | string | yes |  |
| `data.steps.optional` | boolean | yes |  |
| `data.steps.done` | boolean | yes | What the store's live state says. |
| `data.steps.dismissed` | boolean | yes | The seller hid it (store_setup_dismissals). A dismissed step counts as handled. |
| `data.requiredDone` | number | yes | Required steps done or dismissed, of `requiredTotal`: the "3 of 6 done" line. |
| `data.requiredTotal` | number | yes |  |
| `data.complete` | boolean | yes | Every required step is done or dismissed: the block is not drawn. |
| `data.hidden` | boolean | no | The seller hid the checklist for this store (it can be shown again). Absent from an older api = false. |

```json
{
  "data": {
    "storefrontId": "string",
    "steps": [
      {
        "id": "marketplace",
        "label": "string",
        "hint": "string",
        "href": "string",
        "optional": true,
        "done": true,
        "dismissed": true
      }
    ],
    "requiredDone": 0,
    "requiredTotal": 0,
    "complete": true,
    "hidden": true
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
curl -X GET "https://crossly.net/api/v1/setup/store" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/setup/store', {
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
    "https://crossly.net/api/v1/setup/store",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/setup/store", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/setup/store');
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

uri = URI('https://crossly.net/api/v1/setup/store')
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
    .uri(URI.create("https://crossly.net/api/v1/setup/store"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getsetupstore](https://crossly.net/docs/ref-getsetupstore). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
