<!-- Synced from https://crossly.net/docs/ref-getwholesaleoverview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your wholesale store at a glance: the setup checklist, 30-day wholesale revenue, open orders, outstanding invoices, active buyers and pending access requests.

> Read this page on crossly.net: **[crossly.net/docs/ref-getwholesaleoverview](https://crossly.net/docs/ref-getwholesaleoverview)**, the always-current version.

## Your wholesale store at a glance: the setup checklist, 30-day wholesale revenue, open orders, outstanding invoices, active buyers and pending access requests.

**`GET https://crossly.net/api/v1/wholesale/overview`** — Your wholesale store at a glance: the setup checklist, 30-day wholesale revenue, open orders, outstanding invoices, active buyers and pending access requests.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.profile` | object | yes |  |
| `data.profile.id` | string | yes |  |
| `data.profile.createdAt` | string | yes |  |
| `data.profile.updatedAt` | string | yes |  |
| `data.profile.storefrontId` | string | no |  |
| `data.profile.minOrderQuantity` | number | no |  |
| `data.profile.sellerUserId` | string | yes |  |
| `data.profile.minOrderCents` | number | no |  |
| `data.profile.contactEmail` | string | no |  |
| `data.profile.tagline` | string | no |  |
| `data.profile.logoUrl` | string | no |  |
| `data.profile.bannerUrl` | string | no |  |
| `data.profile.returnPolicy` | string | no |  |
| `data.profile.shippingPresetId` | string | no |  |
| `data.profile.returnPresetId` | string | no |  |
| `data.profile.paymentPresetId` | string | no |  |
| `data.profile.requiresBusinessVerification` | boolean | yes |  |
| `data.profile.directoryCategories` | string[] | yes |  |
| `data.profile.shipsFromRegion` | string | no |  |
| `data.profile.directoryBlurb` | string | no |  |
| `data.profile.casePack` | number | no |  |
| `data.profile.leadTimeDays` | number | no |  |
| `data.profile.priceVisibility` | string | no |  |
| `data.profile.maxPerOrder` | number | no |  |
| `data.profile.backorder` | string | no |  |
| `data.profile.companyName` | string | no |  |
| `data.profile.shipsFrom` | object | no |  |
| `data.profile.paymentTermsOffered` | string[] | yes |  |
| `data.profile.directoryListed` | boolean | yes |  |
| `data.profile.invoicingEnabled` | boolean | yes |  |
| `data.profile.invoiceSettings` | object | no |  |
| `data.profile.brandsCarried` | string[] | yes |  |
| `data.profile.yearFounded` | number | no |  |
| `data.profile.minFirstOrderCents` | number | no |  |
| `data.profile.minReorderCents` | number | no |  |
| `data.profile.buyerRequirements` | object | no |  |
| `data.profile.tradeRewardsBps` | number | no |  |
| `data.profile.acceptsFunding` | boolean | yes |  |
| `data.profile.saved` | boolean | yes |  |
| `data.profile.legacyStoreless` | boolean | yes |  |
| `data.profile.invoiceSettingsResolved` | object | yes |  |
| `data.kpis` | object | yes |  |
| `data.kpis.wholesaleRevenue30dCents` | number | yes |  |
| `data.kpis.openOrders` | number | yes |  |
| `data.kpis.outstandingInvoices` | number | yes |  |
| `data.kpis.outstandingCents` | number | yes |  |
| `data.kpis.overdueInvoices` | number | yes |  |
| `data.kpis.activeBuyers` | number | yes |  |
| `data.kpis.buyersOnTerms` | number | yes |  |
| `data.kpis.pendingRequests` | number | yes |  |
| `data.checklist` | ListWholesaleSetupStepsItem[] | yes |  |
| `data.checklist.id` | string | yes | WHOLESALE_SETUP_STEP_IDS (@crosslister/shared/wholesale). One of: `live` \| `visibility` \| `catalog` \| `returns` \| `profile` \| `payment` \| `ships_from`. |
| `data.checklist.label` | string | yes |  |
| `data.checklist.done` | boolean | yes |  |
| `data.checklist.tab` | string | yes | The Hub page that completes it (W2: the trade profile replaced Setup). One of: `invoices` \| `buyers` \| `profile` \| `catalogs`. |
| `data.checklist.href` | string | yes | The exact place: the page plus the profile section (`/hub/wholesale/profile#ships-from`). |
| `data.counts` | object | yes |  |
| `data.counts.catalogs` | number | yes |  |
| `data.counts.listedCatalogs` | number | yes |  |
| `data.counts.items` | number | yes |  |
| `data.counts.pricedItems` | number | yes |  |
| `data.previewPath` | string | no |  |
| `data.sellerUsername` | string | yes |  |

```json
{
  "data": {
    "profile": {
      "id": "string",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z",
      "storefrontId": "string",
      "minOrderQuantity": 0,
      "sellerUserId": "string",
      "minOrderCents": 0,
      "contactEmail": "string",
      "tagline": "string",
      "logoUrl": "string",
      "bannerUrl": "string",
      "returnPolicy": "string",
      "shippingPresetId": "string",
      "returnPresetId": "string",
      "paymentPresetId": "string",
      "requiresBusinessVerification": true,
      "directoryCategories": [
        "string"
      ],
      "shipsFromRegion": "string",
      "directoryBlurb": "string",
      "casePack": 0,
      "leadTimeDays": 0,
      "priceVisibility": "string",
      "maxPerOrder": 0,
      "backorder": "string",
      "companyName": "string",
      "shipsFrom": {
        "postalCode": "string",
        "country": "string",
        "city": "string",
        "region": "string",
        "validatedAt": "string"
      },
      "paymentTermsOffered": [
        "string"
      ],
      "directoryListed": true,
      "invoicingEnabled": true,
      "invoiceSettings": {
        "prefix": "string",
        "nextNumber": 0,
        "autoSend": true,
        "reminderDays": [
          0
        ],
        "lateFeeBps": 0,
        "statementDay": 0,
        "defaultNetDays": 0,
        "ccEmails": [
          "string"
        ],
        "earlyPayDiscountBps": 0,
        "earlyPayDays": 0
      },
      "brandsCarried": [
        "string"
      ],
      "yearFounded": 0,
      "minFirstOrderCents": 0,
      "minReorderCents": 0,
      "buyerRequirements": {
        "requireResaleCert": true,
        "certStates": [
          "string"
        ],
        "requireTaxId": true,
        "questions": [
          {}
        ]
      },
      "tradeRewardsBps": 0,
      "acceptsFunding": true,
      "saved": true,
      "legacyStoreless": true,
      "invoiceSettingsResolved": {
        "prefix": "string",
        "nextNumber": 0,
        "autoSend": true,
        "reminderDays": [
          0
        ],
        "lateFeeBps": 0,
        "statementDay": 0,
        "defaultNetDays": 0,
        "ccEmails": [
          "string"
        ],
        "earlyPayDiscountBps": 0,
        "earlyPayDays": 0
      }
    },
    "kpis": {
      "wholesaleRevenue30dCents": 0,
      "openOrders": 0,
      "outstandingInvoices": 0,
      "outstandingCents": 0,
      "overdueInvoices": 0,
      "activeBuyers": 0,
      "buyersOnTerms": 0,
      "pendingRequests": 0
    },
    "checklist": [
      {
        "id": "live",
        "label": "string",
        "done": true,
        "tab": "invoices",
        "href": "string"
      }
    ],
    "counts": {
      "catalogs": 0,
      "listedCatalogs": 0,
      "items": 0,
      "pricedItems": 0
    },
    "previewPath": "string",
    "sellerUsername": "string"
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
curl -X GET "https://crossly.net/api/v1/wholesale/overview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/overview', {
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
    "https://crossly.net/api/v1/wholesale/overview",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/wholesale/overview", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/overview');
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

uri = URI('https://crossly.net/api/v1/wholesale/overview')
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
    .uri(URI.create("https://crossly.net/api/v1/wholesale/overview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getwholesaleoverview](https://crossly.net/docs/ref-getwholesaleoverview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
