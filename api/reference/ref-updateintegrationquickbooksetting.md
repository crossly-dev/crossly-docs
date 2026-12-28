<!-- Synced from https://crossly.net/docs/ref-updateintegrationquickbooksetting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change the sync settings: summary or per-order mode, start date, time zone, clearing account mode, COGS posting, the account mapping (role → QuickBooks account id) and the tax code.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateintegrationquickbooksetting](https://crossly.net/docs/ref-updateintegrationquickbooksetting)**, the always-current version.

## Change the sync settings: summary or per-order mode, start date, time zone, clearing account mode, COGS posting, the account mapping (role → QuickBooks account id) and the tax code.

**`PATCH https://crossly.net/api/v1/integrations/quickbooks/settings`** — Change the sync settings: summary or per-order mode, start date, time zone, clearing account mode, COGS posting, the account mapping (role → QuickBooks account id) and the tax code.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `mode` | string | no | One of: `summary` \| `per_order`. |
| `startDate` | string | no |  |
| `timezone` | string | no |  |
| `clearing` | string | no | One of: `single` \| `per_marketplace`. |
| `postCogs` | boolean | no |  |
| `accounts` | object | no |  |
| `accounts.sales` | string | no |  |
| `accounts.shippingIncome` | string | no |  |
| `accounts.fees` | string | no |  |
| `accounts.shippingExpense` | string | no |  |
| `accounts.clearing` | string | no |  |
| `accounts.cogs` | string | no |  |
| `accounts.inventoryAsset` | string | no |  |
| `taxCodeId` | string | no |  |

```json
{
  "mode": "summary",
  "startDate": "string",
  "timezone": "string",
  "clearing": "single",
  "postCogs": true,
  "accounts": {
    "sales": "string",
    "shippingIncome": "string",
    "fees": "string",
    "shippingExpense": "string",
    "clearing": "string",
    "cogs": "string",
    "inventoryAsset": "string"
  },
  "taxCodeId": "string"
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/integrations/quickbooks`.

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
curl -X PATCH "https://crossly.net/api/v1/integrations/quickbooks/settings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"mode":"summary","startDate":"string","timezone":"string","clearing":"single","postCogs":true,"accounts":{"sales":"string","shippingIncome":"string","fees":"string","shippingExpense":"string","clearing":"string","cogs":"string","inventoryAsset":"string"},"taxCodeId":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/integrations/quickbooks/settings', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"mode":"summary","startDate":"string","timezone":"string","clearing":"single","postCogs":true,"accounts":{"sales":"string","shippingIncome":"string","fees":"string","shippingExpense":"string","clearing":"string","cogs":"string","inventoryAsset":"string"},"taxCodeId":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/integrations/quickbooks/settings",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"mode": "summary", "startDate": "string", "timezone": "string", "clearing": "single", "postCogs": True, "accounts": {"sales": "string", "shippingIncome": "string", "fees": "string", "shippingExpense": "string", "clearing": "string", "cogs": "string", "inventoryAsset": "string"}, "taxCodeId": "string"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/integrations/quickbooks/settings", strings.NewReader(`{"mode":"summary","startDate":"string","timezone":"string","clearing":"single","postCogs":true,"accounts":{"sales":"string","shippingIncome":"string","fees":"string","shippingExpense":"string","clearing":"string","cogs":"string","inventoryAsset":"string"},"taxCodeId":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/integrations/quickbooks/settings');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"mode":"summary","startDate":"string","timezone":"string","clearing":"single","postCogs":true,"accounts":{"sales":"string","shippingIncome":"string","fees":"string","shippingExpense":"string","clearing":"string","cogs":"string","inventoryAsset":"string"},"taxCodeId":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/integrations/quickbooks/settings')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"mode":"summary","startDate":"string","timezone":"string","clearing":"single","postCogs":true,"accounts":{"sales":"string","shippingIncome":"string","fees":"string","shippingExpense":"string","clearing":"string","cogs":"string","inventoryAsset":"string"},"taxCodeId":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/integrations/quickbooks/settings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"mode\":\"summary\",\"startDate\":\"string\",\"timezone\":\"string\",\"clearing\":\"single\",\"postCogs\":true,\"accounts\":{\"sales\":\"string\",\"shippingIncome\":\"string\",\"fees\":\"string\",\"shippingExpense\":\"string\",\"clearing\":\"string\",\"cogs\":\"string\",\"inventoryAsset\":\"string\"},\"taxCodeId\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateintegrationquickbooksetting](https://crossly.net/docs/ref-updateintegrationquickbooksetting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
