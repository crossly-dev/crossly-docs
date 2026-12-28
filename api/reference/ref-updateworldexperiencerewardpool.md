<!-- Synced from https://crossly.net/docs/ref-updateworldexperiencerewardpool.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Set the pool's daily caps: total value per day, value and grant count per player per day.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateworldexperiencerewardpool](https://crossly.net/docs/ref-updateworldexperiencerewardpool)**, the always-current version.

## Set the pool's daily caps: total value per day, value and grant count per player per day.

**`PATCH https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/pool`** — Set the pool's daily caps: total value per day, value and grant count per player per day.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `dailyCapCents` | number | no |  |
| `playerDailyCents` | number | no |  |
| `playerDailyGrants` | number | no |  |

```json
{
  "dailyCapCents": 0,
  "playerDailyCents": 0,
  "playerDailyGrants": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.experienceId` | string | yes |  |
| `data.status` | string | yes | One of: `active` \| `closed`. |
| `data.balanceCents` | number | yes |  |
| `data.owedCents` | number | yes |  |
| `data.depositedCents` | number | yes |  |
| `data.grantedCents` | number | yes |  |
| `data.refundedCents` | number | yes |  |
| `data.dailyCapCents` | number | yes |  |
| `data.playerDailyCents` | number | yes |  |
| `data.playerDailyGrants` | number | yes |  |
| `data.closedAt` | string | no |  |

```json
{
  "data": {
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
curl -X PATCH "https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/pool" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"dailyCapCents":0,"playerDailyCents":0,"playerDailyGrants":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/pool', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"dailyCapCents":0,"playerDailyCents":0,"playerDailyGrants":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/pool",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"dailyCapCents": 0, "playerDailyCents": 0, "playerDailyGrants": 0},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/pool", strings.NewReader(`{"dailyCapCents":0,"playerDailyCents":0,"playerDailyGrants":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/pool');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"dailyCapCents":0,"playerDailyCents":0,"playerDailyGrants":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/pool')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"dailyCapCents":0,"playerDailyCents":0,"playerDailyGrants":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards/pool"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"dailyCapCents\":0,\"playerDailyCents\":0,\"playerDailyGrants\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateworldexperiencerewardpool](https://crossly.net/docs/ref-updateworldexperiencerewardpool). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
