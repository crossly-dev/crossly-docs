<!-- Synced from https://crossly.net/docs/ref-getintegrationquickbook.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The store's QuickBooks Online connection: company, settings, last sync, failed and out-of-sync documents, the last error.

> Read this page on crossly.net: **[crossly.net/docs/ref-getintegrationquickbook](https://crossly.net/docs/ref-getintegrationquickbook)**, the always-current version.

## The store's QuickBooks Online connection: company, settings, last sync, failed and out-of-sync documents, the last error.

**`GET https://crossly.net/api/v1/integrations/quickbooks`** — The store's QuickBooks Online connection: company, settings, last sync, failed and out-of-sync documents, the last error.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.configured` | boolean | yes | False when this Crossly has no Intuit app configured: the page says so, Connect is off. |
| `data.environment` | string | yes | 'sandbox' \| 'production': which Intuit environment this Crossly talks to. One of: `sandbox` \| `production`. |
| `data.status` | string | yes | One of: `active` \| `revoked` \| `not_connected` \| `setup`. |
| `data.storefrontId` | string | no |  |
| `data.company` | object | no |  |
| `data.company.realmId` | string | yes |  |
| `data.company.name` | string | no |  |
| `data.company.country` | string | no | ISO country of the company ("US", "CA", "GB", "AU"). |
| `data.company.homeCurrency` | string | no |  |
| `data.company.multiCurrency` | boolean | yes |  |
| `data.settings` | object | no |  |
| `data.settings.mode` | string | yes | One of: `summary` \| `per_order`. |
| `data.settings.startDate` | string | yes | YYYY-MM-DD in `timezone`: sales detected before it are never posted. |
| `data.settings.timezone` | string | yes | IANA zone the daily summaries are cut in. |
| `data.settings.clearing` | string | yes | One of: `single` \| `per_marketplace`. |
| `data.settings.postCogs` | boolean | yes | Post a COGS journal entry from the item cost Crossly recorded at sale time. |
| `data.settings.accounts` | object | yes | Role → account. Null = not chosen yet (the role's default is made or found on connect). |
| `data.settings.taxCodeId` | string | no | Companies outside the US: the tax code every line carries (an exempt / out-of-scope code). Null in the US. |
| `data.connectedAt` | string | no |  |
| `data.refreshExpiresAt` | string | no | When the refresh token runs out if nothing syncs before then (Intuit: 100 days, renewed on every refresh). |
| `data.lastSyncAt` | string | no |  |
| `data.lastSyncCounts` | object | no |  |
| `data.lastSyncCounts.posted` | number | yes |  |
| `data.lastSyncCounts.updated` | number | yes |  |
| `data.lastSyncCounts.failed` | number | yes |  |
| `data.lastSyncCounts.salesAssigned` | number | yes | Sales newly assigned to a document in this run. |
| `data.lastError` | string | no | One sanitized line, never upstream text. |
| `data.lastErrorAt` | string | no |  |
| `data.failedCount` | number | yes | Documents that failed to post (they retry on the next sync). |
| `data.outOfSyncCount` | number | yes | Documents deleted or voided in QuickBooks after Crossly posted them (out of sync until posted again). |

```json
{
  "data": {
    "configured": true,
    "environment": "sandbox",
    "status": "active",
    "storefrontId": "string",
    "company": {
      "realmId": "string",
      "name": "string",
      "country": "string",
      "homeCurrency": "string",
      "multiCurrency": true
    },
    "settings": {
      "mode": "summary",
      "startDate": "string",
      "timezone": "string",
      "clearing": "single",
      "postCogs": true,
      "accounts": {
        "sales": {
          "id": "string",
          "name": "string"
        },
        "fees": {
          "id": "string",
          "name": "string"
        },
        "cogs": {
          "id": "string",
          "name": "string"
        },
        "shippingIncome": {
          "id": "string",
          "name": "string"
        },
        "shippingExpense": {
          "id": "string",
          "name": "string"
        },
        "clearing": {
          "id": "string",
          "name": "string"
        },
        "inventoryAsset": {
          "id": "string",
          "name": "string"
        }
      },
      "taxCodeId": "string"
    },
    "connectedAt": "string",
    "refreshExpiresAt": "string",
    "lastSyncAt": "string",
    "lastSyncCounts": {
      "posted": 0,
      "updated": 0,
      "failed": 0,
      "salesAssigned": 0
    },
    "lastError": "string",
    "lastErrorAt": "string",
    "failedCount": 0,
    "outOfSyncCount": 0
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
curl -X GET "https://crossly.net/api/v1/integrations/quickbooks" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/integrations/quickbooks', {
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
    "https://crossly.net/api/v1/integrations/quickbooks",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/integrations/quickbooks", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/integrations/quickbooks');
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

uri = URI('https://crossly.net/api/v1/integrations/quickbooks')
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
    .uri(URI.create("https://crossly.net/api/v1/integrations/quickbooks"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getintegrationquickbook](https://crossly.net/docs/ref-getintegrationquickbook). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
