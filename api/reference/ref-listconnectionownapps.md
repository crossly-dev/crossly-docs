<!-- Synced from https://crossly.net/docs/ref-listconnectionownapps.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# List the marketplaces you can connect with your own developer app, and what you've saved.

> Read this page on crossly.net: **[crossly.net/docs/ref-listconnectionownapps](https://crossly.net/docs/ref-listconnectionownapps)**, the always-current version.

## List the marketplaces you can connect with your own developer app, and what you've saved.

**`GET https://crossly.net/api/v1/connections/own-apps`** — List the marketplaces you can connect with your own developer app, and what you've saved.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListConnectionOwnAppsItem[] | yes | The rows. |
| `data.platform` | string | yes |  |
| `data.label` | string | yes |  |
| `data.availability` | string | yes | The card state: an own-app marketplace needs this app to connect; a connect one only may use it. One of: `connect` \| `own_app` \| `coming_soon`. |
| `data.secretRequired` | boolean | yes |  |
| `data.where` | string | yes |  |
| `data.note` | string | yes |  |
| `data.redirectUri` | string | no | The redirect URI to register on the app; null when the provider takes it per request (Trade Me, eBid). |
| `data.params` | ListConnectionOwnAppsItemParams[] | yes |  |
| `data.params.key` | string | yes |  |
| `data.params.label` | string | yes |  |
| `data.params.hint` | string | yes |  |
| `data.params.saved` | string | no |  |
| `data.secretParams` | ListConnectionOwnAppsItemSecretParams[] | yes | Secret parameters: whether one is stored, never its value. |
| `data.secretParams.key` | string | yes |  |
| `data.secretParams.label` | string | yes |  |
| `data.secretParams.hint` | string | yes |  |
| `data.secretParams.saved` | boolean | yes |  |
| `data.savedClientId` | string | no |  |
| `data.verifiedAt` | string | no |  |
| `data.updatedAt` | string | no |  |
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
      "platform": "string",
      "label": "string",
      "availability": "connect",
      "secretRequired": true,
      "where": "string",
      "note": "string",
      "redirectUri": "string",
      "params": [
        {
          "key": "string",
          "label": "string",
          "hint": "string",
          "saved": "string"
        }
      ],
      "secretParams": [
        {
          "key": "string",
          "label": "string",
          "hint": "string",
          "saved": true
        }
      ],
      "savedClientId": "string",
      "verifiedAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z"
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
curl -X GET "https://crossly.net/api/v1/connections/own-apps" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/connections/own-apps', {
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
    "https://crossly.net/api/v1/connections/own-apps",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/connections/own-apps", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/connections/own-apps');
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

uri = URI('https://crossly.net/api/v1/connections/own-apps')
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
    .uri(URI.create("https://crossly.net/api/v1/connections/own-apps"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listconnectionownapps](https://crossly.net/docs/ref-listconnectionownapps). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
