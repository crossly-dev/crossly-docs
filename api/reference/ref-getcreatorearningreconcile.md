<!-- Synced from https://crossly.net/docs/ref-getcreatorearningreconcile.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Reconcile your creator earnings: every source recomputed directly from its own ledger, side by side with the earnings view. ok is true when every source matches.

> Read this page on crossly.net: **[crossly.net/docs/ref-getcreatorearningreconcile](https://crossly.net/docs/ref-getcreatorearningreconcile)**, the always-current version.

## Reconcile your creator earnings: every source recomputed directly from its own ledger, side by side with the earnings view. ok is true when every source matches.

**`GET https://crossly.net/api/v1/creator/earnings/reconcile`** — Reconcile your creator earnings: every source recomputed directly from its own ledger, side by side with the earnings view. ok is true when every source matches.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `ok` | boolean | yes |  |
| `checkedAt` | string | yes |  |
| `rails` | GetCreatorEarningReconcileResponseRails[] | yes |  |
| `rails.rail` | string | yes | One of: `cash` \| `cosm` \| `cbx`. |
| `rails.unit` | string | yes | One of: `cbx_base_units` \| `usd_cents` \| `cosm_base_units`. |
| `rails.available` | string | yes |  |
| `rails.paid` | string | yes |  |
| `rails.reversed` | string | yes |  |
| `rails.net` | string | yes |  |
| `rails.count` | number | yes |  |
| `lines` | GetCreatorEarningReconcileResponseLines[] | yes |  |
| `lines.source` | string | yes | One of: `item_sale` \| `classic_store` \| `vault_creator_code` \| `item_royalty` \| `card_sale` \| `resale_royalty` \| `production_royalty` \| `world_pass` \| `world_product` \| `world_subscription` \| `world_private_server` \| `world_paid_access` \| `world_commerce_affiliate` \| `toolbox_asset` \| `creator_rewards` \| `world_ads`. |
| `lines.rail` | string | yes | One of: `cash` \| `cosm` \| `cbx`. |
| `lines.unit` | string | yes | One of: `cbx_base_units` \| `usd_cents` \| `cosm_base_units`. |
| `lines.ledger` | string | yes |  |
| `lines.viewNet` | string | yes |  |
| `lines.ledgerNet` | string | yes |  |
| `lines.viewCount` | number | yes |  |
| `lines.ledgerCount` | number | yes |  |
| `lines.matches` | boolean | yes |  |

```json
{
  "ok": true,
  "checkedAt": "string",
  "rails": [
    {
      "rail": "cash",
      "unit": "cbx_base_units",
      "available": "string",
      "paid": "string",
      "reversed": "string",
      "net": "string",
      "count": 0
    }
  ],
  "lines": [
    {
      "source": "item_sale",
      "rail": "cash",
      "unit": "cbx_base_units",
      "ledger": "string",
      "viewNet": "string",
      "ledgerNet": "string",
      "viewCount": 0,
      "ledgerCount": 0,
      "matches": true
    }
  ]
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
curl -X GET "https://crossly.net/api/v1/creator/earnings/reconcile" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/earnings/reconcile', {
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
    "https://crossly.net/api/v1/creator/earnings/reconcile",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/creator/earnings/reconcile", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/earnings/reconcile');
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

uri = URI('https://crossly.net/api/v1/creator/earnings/reconcile')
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
    .uri(URI.create("https://crossly.net/api/v1/creator/earnings/reconcile"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getcreatorearningreconcile](https://crossly.net/docs/ref-getcreatorearningreconcile). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
