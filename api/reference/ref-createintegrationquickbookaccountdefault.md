<!-- Synced from https://crossly.net/docs/ref-createintegrationquickbookaccountdefault.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create the default accounts and items the company is missing (Marketplace Sales, Marketplace Fees, …) and map them.

> Read this page on crossly.net: **[crossly.net/docs/ref-createintegrationquickbookaccountdefault](https://crossly.net/docs/ref-createintegrationquickbookaccountdefault)**, the always-current version.

## Create the default accounts and items the company is missing (Marketplace Sales, Marketplace Fees, …) and map them.

**`POST https://crossly.net/api/v1/integrations/quickbooks/accounts/defaults`** — Create the default accounts and items the company is missing (Marketplace Sales, Marketplace Fees, …) and map them.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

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
        "sales": {},
        "fees": {},
        "cogs": {},
        "shippingIncome": {},
        "shippingExpense": {},
        "clearing": {},
        "inventoryAsset": {}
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
curl -X POST "https://crossly.net/api/v1/integrations/quickbooks/accounts/defaults" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/integrations/quickbooks/accounts/defaults', {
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
    "https://crossly.net/api/v1/integrations/quickbooks/accounts/defaults",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/integrations/quickbooks/accounts/defaults", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/integrations/quickbooks/accounts/defaults');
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

uri = URI('https://crossly.net/api/v1/integrations/quickbooks/accounts/defaults')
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
    .uri(URI.create("https://crossly.net/api/v1/integrations/quickbooks/accounts/defaults"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createintegrationquickbookaccountdefault](https://crossly.net/docs/ref-createintegrationquickbookaccountdefault). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
