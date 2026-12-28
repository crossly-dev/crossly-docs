<!-- Synced from https://crossly.net/docs/ref-getstoresettingexport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Export one of your stores’ settings (policies, shipping, listing defaults, product feeds, …) as a JSON file.

> Read this page on crossly.net: **[crossly.net/docs/ref-getstoresettingexport](https://crossly.net/docs/ref-getstoresettingexport)**, the always-current version.

## Export one of your stores’ settings (policies, shipping, listing defaults, product feeds, …) as a JSON file.

**`GET https://crossly.net/api/v1/store-settings/export`** — Export one of your stores’ settings (policies, shipping, listing defaults, product feeds, …) as a JSON file.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `storefrontId` | query | string | yes |  |
| `families` | query | string | no | Comma-separated groups, or 'all' (default). |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `format` | string | yes |  |
| `version` | number | yes |  |
| `exportedAt` | string | yes | ISO time the file was made. |
| `store` | object | yes |  |
| `store.name` | string | yes |  |
| `families` | object | yes |  |
| `families.currency` | object | no |  |
| `families.currency.body` | object | no |  |
| `families.currency.shared` | boolean | no |  |
| `families.shipping` | object | no |  |
| `families.shipping.body` | object | no |  |
| `families.shipping.shared` | boolean | no |  |
| `families.automation` | object | no |  |
| `families.automation.body` | object | no |  |
| `families.automation.shared` | boolean | no |  |
| `families.restock` | object | no |  |
| `families.restock.body` | object | no |  |
| `families.restock.shared` | boolean | no |  |
| `families.vacation` | object | no |  |
| `families.vacation.body` | object | no |  |
| `families.vacation.shared` | boolean | no |  |
| `families.listing-defaults` | object | no |  |
| `families.listing-defaults.body` | object | no |  |
| `families.listing-defaults.shared` | boolean | no |  |
| `families.packing-slip` | object | no |  |
| `families.packing-slip.body` | object | no |  |
| `families.packing-slip.shared` | boolean | no |  |
| `families.shipping-protection` | object | no |  |
| `families.shipping-protection.body` | object | no |  |
| `families.shipping-protection.shared` | boolean | no |  |
| `families.channel-inventory` | object | no |  |
| `families.channel-inventory.body` | object | no |  |
| `families.channel-inventory.shared` | boolean | no |  |
| `families.price-rules` | object | no |  |
| `families.price-rules.body` | object | no |  |
| `families.price-rules.shared` | boolean | no |  |
| `families.field-rules` | object | no |  |
| `families.field-rules.body` | object | no |  |
| `families.field-rules.shared` | boolean | no |  |
| `families.policies` | object | no |  |
| `families.policies.body` | object | no |  |
| `families.policies.shared` | boolean | no |  |
| `families.detected-events` | object | no |  |
| `families.detected-events.body` | object | no |  |
| `families.detected-events.shared` | boolean | no |  |
| `families.ai-config` | object | no |  |
| `families.ai-config.body` | object | no |  |
| `families.ai-config.shared` | boolean | no |  |
| `families.product-feeds` | object | no |  |
| `families.product-feeds.body` | object | no |  |
| `families.product-feeds.shared` | boolean | no |  |
| `families.smart-actions` | object | no |  |
| `families.smart-actions.body` | object | no |  |
| `families.smart-actions.shared` | boolean | no |  |
| `families.external-sales` | object | no |  |
| `families.external-sales.body` | object | no |  |
| `families.external-sales.shared` | boolean | no |  |
| `families.inventory-labels` | object | no |  |
| `families.inventory-labels.body` | object | no |  |
| `families.inventory-labels.shared` | boolean | no |  |

```json
{
  "format": "string",
  "version": 0,
  "exportedAt": "string",
  "store": {
    "name": "string"
  },
  "families": {
    "currency": {
      "body": {},
      "shared": true
    },
    "shipping": {
      "body": {},
      "shared": true
    },
    "automation": {
      "body": {},
      "shared": true
    },
    "restock": {
      "body": {},
      "shared": true
    },
    "vacation": {
      "body": {},
      "shared": true
    },
    "listing-defaults": {
      "body": {},
      "shared": true
    },
    "packing-slip": {
      "body": {},
      "shared": true
    },
    "shipping-protection": {
      "body": {},
      "shared": true
    },
    "channel-inventory": {
      "body": {},
      "shared": true
    },
    "price-rules": {
      "body": {},
      "shared": true
    },
    "field-rules": {
      "body": {},
      "shared": true
    },
    "policies": {
      "body": {},
      "shared": true
    },
    "detected-events": {
      "body": {},
      "shared": true
    },
    "ai-config": {
      "body": {},
      "shared": true
    },
    "product-feeds": {
      "body": {},
      "shared": true
    },
    "smart-actions": {
      "body": {},
      "shared": true
    },
    "external-sales": {
      "body": {},
      "shared": true
    },
    "inventory-labels": {
      "body": {},
      "shared": true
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
curl -X GET "https://crossly.net/api/v1/store-settings/export?storefrontId=<storefrontId>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/store-settings/export?storefrontId=<storefrontId>', {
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
    "https://crossly.net/api/v1/store-settings/export?storefrontId=<storefrontId>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/store-settings/export?storefrontId=<storefrontId>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/store-settings/export?storefrontId=<storefrontId>');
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

uri = URI('https://crossly.net/api/v1/store-settings/export?storefrontId=<storefrontId>')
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
    .uri(URI.create("https://crossly.net/api/v1/store-settings/export?storefrontId=<storefrontId>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getstoresettingexport](https://crossly.net/docs/ref-getstoresettingexport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
