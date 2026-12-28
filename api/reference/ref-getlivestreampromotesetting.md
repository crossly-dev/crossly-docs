<!-- Synced from https://crossly.net/docs/ref-getlivestreampromotesetting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your store’s live show promo defaults: story, push, email and shareCard toggles, the lookbook the subscriber email features and its postal footer (emailReady says whether email can send).

> Read this page on crossly.net: **[crossly.net/docs/ref-getlivestreampromotesetting](https://crossly.net/docs/ref-getlivestreampromotesetting)**, the always-current version.

## Your store’s live show promo defaults: story, push, email and shareCard toggles, the lookbook the subscriber email features and its postal footer (emailReady says whether email can send).

**`GET https://crossly.net/api/v1/live-streams/promote-settings`** — Your store’s live show promo defaults: story, push, email and shareCard toggles, the lookbook the subscriber email features and its postal footer (emailReady says whether email can send).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.storefrontId` | string | yes |  |
| `data.emailLookbookId` | string | no | The lookbook the subscriber email features; null = email cannot send yet. |
| `data.emailFooterAddress` | string | no |  |
| `data.emailReady` | boolean | yes | Whether a subscriber email can actually go out (a lookbook and a footer are set). |
| `data.updatedAt` | string | no |  |
| `data.autopilot` | object | no | The seller's "Promote my live show" workflow; null = nothing is sent automatically yet. |
| `data.autopilot.workflowId` | string | yes |  |
| `data.autopilot.active` | boolean | yes |  |
| `data.story` | boolean | yes |  |
| `data.push` | boolean | yes |  |
| `data.email` | boolean | yes |  |
| `data.shareCard` | boolean | yes |  |

```json
{
  "data": {
    "storefrontId": "string",
    "emailLookbookId": "string",
    "emailFooterAddress": "string",
    "emailReady": true,
    "updatedAt": "string",
    "autopilot": {
      "workflowId": "string",
      "active": true
    },
    "story": true,
    "push": true,
    "email": true,
    "shareCard": true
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
curl -X GET "https://crossly.net/api/v1/live-streams/promote-settings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/live-streams/promote-settings', {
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
    "https://crossly.net/api/v1/live-streams/promote-settings",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/live-streams/promote-settings", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/live-streams/promote-settings');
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

uri = URI('https://crossly.net/api/v1/live-streams/promote-settings')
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
    .uri(URI.create("https://crossly.net/api/v1/live-streams/promote-settings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getlivestreampromotesetting](https://crossly.net/docs/ref-getlivestreampromotesetting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
