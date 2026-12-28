<!-- Synced from https://crossly.net/docs/ref-createcustomersendcoupon.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Make a single-use coupon for a customer (a quick % off, or a copy of one of your codes) and send it in the buyer's thread.

> Read this page on crossly.net: **[crossly.net/docs/ref-createcustomersendcoupon](https://crossly.net/docs/ref-createcustomersendcoupon)**, the always-current version.

## Make a single-use coupon for a customer (a quick % off, or a copy of one of your codes) and send it in the buyer's thread.

**`POST https://crossly.net/api/v1/customers/{handle}/send-coupon`** — Make a single-use coupon for a customer (a quick % off, or a copy of one of your codes) and send it in the buyer's thread.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `handle` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `conversationId` | string | no | The buyer's thread; omitted = the code is made, not sent. |
| `discountCodeId` | string | no | A single-use copy of this code of yours. |
| `quick` | object | no |  |
| `quick.pct` | integer | yes |  |
| `quick.expiresDays` | integer | no | Default: `30`. |
| `expiresDays` | integer | no | With discountCodeId: end sooner. |
| `message` | string | no | `{code}` and `{expires}` are filled in. |

```json
{
  "conversationId": "string",
  "discountCodeId": "string",
  "quick": {
    "pct": 0,
    "expiresDays": 30
  },
  "expiresDays": 0,
  "message": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `coupon` | object | yes |  |
| `coupon.codeId` | string | yes |  |
| `coupon.code` | string | yes |  |
| `coupon.percentOff` | number | no | Percent off (1-90) for a percent code; null for other kinds. |
| `coupon.amountOffCents` | number | no | Amount off in cents for a fixed code; null for other kinds. |
| `coupon.expiresAt` | string | no |  |
| `sent` | boolean | yes | True when the reply was written into the thread (it then settles like any reply). |
| `messageId` | string | no |  |
| `conversationId` | string | no |  |
| `body` | string | yes |  |

```json
{
  "coupon": {
    "codeId": "string",
    "code": "string",
    "percentOff": 0,
    "amountOffCents": 0,
    "expiresAt": "string"
  },
  "sent": true,
  "messageId": "string",
  "conversationId": "string",
  "body": "string"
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
curl -X POST "https://crossly.net/api/v1/customers/{handle}/send-coupon" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"conversationId":"string","discountCodeId":"string","quick":{"pct":0,"expiresDays":30},"expiresDays":0,"message":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/customers/{handle}/send-coupon', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"conversationId":"string","discountCodeId":"string","quick":{"pct":0,"expiresDays":30},"expiresDays":0,"message":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/customers/{handle}/send-coupon",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"conversationId": "string", "discountCodeId": "string", "quick": {"pct": 0, "expiresDays": 30}, "expiresDays": 0, "message": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/customers/{handle}/send-coupon", strings.NewReader(`{"conversationId":"string","discountCodeId":"string","quick":{"pct":0,"expiresDays":30},"expiresDays":0,"message":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/customers/{handle}/send-coupon');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"conversationId":"string","discountCodeId":"string","quick":{"pct":0,"expiresDays":30},"expiresDays":0,"message":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/customers/{handle}/send-coupon')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"conversationId":"string","discountCodeId":"string","quick":{"pct":0,"expiresDays":30},"expiresDays":0,"message":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/customers/{handle}/send-coupon"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"conversationId\":\"string\",\"discountCodeId\":\"string\",\"quick\":{\"pct\":0,\"expiresDays\":30},\"expiresDays\":0,\"message\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createcustomersendcoupon](https://crossly.net/docs/ref-createcustomersendcoupon). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
