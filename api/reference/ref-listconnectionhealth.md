<!-- Synced from https://crossly.net/docs/ref-listconnectionhealth.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Each marketplace account with its expiry forecast and what depends on it (automations, detection rules, listings at risk).

> Read this page on crossly.net: **[crossly.net/docs/ref-listconnectionhealth](https://crossly.net/docs/ref-listconnectionhealth)**, the always-current version.

## Each marketplace account with its expiry forecast and what depends on it (automations, detection rules, listings at risk).

**`GET https://crossly.net/api/v1/connections/health`** — Each marketplace account with its expiry forecast and what depends on it (automations, detection rules, listings at risk).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListConnectionHealthItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.track` | string | yes | One of: `cookie` \| `oauth`. |
| `data.platform` | string | yes |  |
| `data.slot` | number | no |  |
| `data.handle` | string | no |  |
| `data.authKind` | string | yes | How the account is signed in: an OAuth / API key grant, or a browser session (cookies). One of: `oauth` \| `browser_session`. |
| `data.status` | string | yes | One of: `active` \| `dead`. |
| `data.lastVerifiedAt` | string | no | The last time Crossly saw the account work (a successful call or health check). ISO. |
| `data.forecast` | object | yes |  |
| `data.forecast.expiresAt` | string | no | ISO; null = nothing known ends this connection on a date. |
| `data.forecast.source` | string | no | One of: `token` \| `typical`. |
| `data.forecast.daysLeft` | number | no | Whole days left, rounded up (0 = today or already past); null with no expiry. |
| `data.forecast.expiringSoon` | boolean | yes | Alive and inside EXPIRING_SOON_DAYS. A dead connection is never "expiring": it already ended. |
| `data.forecast.lifetimeDays` | number | no | The platform's typical lifetime, when it has one (CONNECTION_LIFETIMES). |
| `data.lifetimeNote` | string | no | Why it ends (CONNECTION_LIFETIMES note), when the platform has a typical lifetime. |
| `data.workflows` | ListConnectionHealthItemWorkflows[] | yes |  |
| `data.workflows.id` | string | yes |  |
| `data.workflows.name` | string | yes |  |
| `data.workflows.active` | boolean | yes |  |
| `data.workflows.pausedReason` | string | no | CONNECTION_EXPIRED_PAUSE when Crossly paused it for this outage; null otherwise. |
| `data.rules` | ListIntegrationQuickbookTaxCodesItem[] | yes |  |
| `data.rules.id` | string | yes |  |
| `data.rules.name` | string | yes |  |
| `data.listingsAtRisk` | number | yes | Live listings here whose item is also live elsewhere: a sale elsewhere needs this account to delist them. |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "id": "string",
      "track": "cookie",
      "platform": "string",
      "slot": 0,
      "handle": "string",
      "authKind": "oauth",
      "status": "active",
      "lastVerifiedAt": "string",
      "forecast": {
        "expiresAt": "string",
        "source": "token",
        "daysLeft": 0,
        "expiringSoon": true,
        "lifetimeDays": 0
      },
      "lifetimeNote": "string",
      "workflows": [
        {
          "id": "string",
          "name": "string",
          "active": true,
          "pausedReason": "string"
        }
      ],
      "rules": [
        {
          "id": "string",
          "name": "string"
        }
      ],
      "listingsAtRisk": 0
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/connections/health" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/connections/health', {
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
    "https://crossly.net/api/v1/connections/health",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/connections/health", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/connections/health');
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

uri = URI('https://crossly.net/api/v1/connections/health')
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
    .uri(URI.create("https://crossly.net/api/v1/connections/health"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listconnectionhealth](https://crossly.net/docs/ref-listconnectionhealth). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
