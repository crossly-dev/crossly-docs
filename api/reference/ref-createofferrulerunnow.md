<!-- Synced from https://crossly.net/docs/ref-createofferrulerunnow.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Run the offer rules now on the open incoming offers: a preview, or with `confirm: true` the answers.

> Read this page on crossly.net: **[crossly.net/docs/ref-createofferrulerunnow](https://crossly.net/docs/ref-createofferrulerunnow)**, the always-current version.

## Run the offer rules now on the open incoming offers: a preview, or with `confirm: true` the answers.

**`POST https://crossly.net/api/v1/offer-rules/run-now`** — Run the offer rules now on the open incoming offers: a preview, or with `confirm: true` the answers.

Each open offer (a thread with a pending offer; `conversationIds` narrows it, at most 50 per call) is answered by the seller’s active "Answer offers automatically" workflow steps, with the seller’s offer floor and break-even guard. Without `confirm` nothing is sent: `results` says per offer what would happen (`action` accept, counter at `counterCents`, decline, or none with the `reason`). With `confirm: true` the answers go to the marketplaces and `sent` says which went out.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `confirm` | boolean | no |  |
| `conversationIds` | string[] | no | Only these threads' open offers; omitted = every open incoming offer (at most 50 are answered per call). |

```json
{
  "confirm": true,
  "conversationIds": [
    "string"
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.preview` | boolean | yes |  |
| `data.results` | CreateOfferRuleRunNowResponseDataResults[] | yes |  |
| `data.results.conversationId` | string | yes |  |
| `data.results.listingId` | string | no |  |
| `data.results.platform` | string | yes |  |
| `data.results.offerCents` | number | yes |  |
| `data.results.action` | string | yes | One of: `accept` \| `none` \| `decline` \| `counter`. |
| `data.results.counterCents` | number | no | The amount a counter goes out at. |
| `data.results.ruleId` | string | no | The workflow whose "Answer offers automatically" step decided it. |
| `data.results.reason` | string | yes | Plain words: what the rule saw, or why nothing happens. |
| `data.results.sent` | boolean | no | Confirmed run only: true when the answer went to the marketplace. |

```json
{
  "data": {
    "preview": true,
    "results": [
      {
        "conversationId": "string",
        "listingId": "string",
        "platform": "string",
        "offerCents": 0,
        "action": "accept",
        "counterCents": 0,
        "ruleId": "string",
        "reason": "string",
        "sent": true
      }
    ]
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
curl -X POST "https://crossly.net/api/v1/offer-rules/run-now" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"confirm":true,"conversationIds":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/offer-rules/run-now', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"confirm":true,"conversationIds":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/offer-rules/run-now",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"confirm": True, "conversationIds": ["string"]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/offer-rules/run-now", strings.NewReader(`{"confirm":true,"conversationIds":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/offer-rules/run-now');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"confirm":true,"conversationIds":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/offer-rules/run-now')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"confirm":true,"conversationIds":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/offer-rules/run-now"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"confirm\":true,\"conversationIds\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createofferrulerunnow](https://crossly.net/docs/ref-createofferrulerunnow). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
