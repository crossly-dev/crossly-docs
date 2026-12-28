<!-- Synced from https://crossly.net/docs/ref-createworldexperiencerewardclose.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Close the pool: the unspent balance returns to your Crossly Carnival earnings. Free rewards keep working.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldexperiencerewardclose](https://crossly.net/docs/ref-createworldexperiencerewardclose)**, the always-current version.

## Close the pool: the unspent balance returns to your Crossly Carnival earnings. Free rewards keep working.

**`POST https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/close`** — Close the pool: the unspent balance returns to your Crossly Carnival earnings. Free rewards keep working.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.refundedCents` | number | yes |  |
| `data.returnedToCardCents` | number | yes |  |
| `data.pool` | object | no |  |
| `data.pool.experienceId` | string | yes |  |
| `data.pool.status` | string | yes | One of: `active` \| `closed`. |
| `data.pool.balanceCents` | number | yes |  |
| `data.pool.owedCents` | number | yes |  |
| `data.pool.depositedCents` | number | yes |  |
| `data.pool.grantedCents` | number | yes |  |
| `data.pool.refundedCents` | number | yes |  |
| `data.pool.dailyCapCents` | number | yes |  |
| `data.pool.playerDailyCents` | number | yes |  |
| `data.pool.playerDailyGrants` | number | yes |  |
| `data.pool.closedAt` | string | no |  |

```json
{
  "data": {
    "refundedCents": 0,
    "returnedToCardCents": 0,
    "pool": {
      "experienceId": "string",
      "status": "active",
      "balanceCents": 0,
      "owedCents": 0,
      "depositedCents": 0,
      "grantedCents": 0,
      "refundedCents": 0,
      "dailyCapCents": 0,
      "playerDailyCents": 0,
      "playerDailyGrants": 0,
      "closedAt": "string"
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
curl -X POST "https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/close" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/close', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/close",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/close", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/close');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/close')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/close"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldexperiencerewardclose](https://crossly.net/docs/ref-createworldexperiencerewardclose). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
