<!-- Synced from https://crossly.net/docs/ref-getwholesaleprofile.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A store's trade profile (X-Storefront-Id; default store when omitted): company, tagline, logo and banner, contact, ships-from origin, lead time, order minimums (opening, first order, reorder), the default MOQ / case pack / max per order / backorder / price visibility, return, payment and shipping preset ids, invoicing and its settings, buyer requirements and the directory defaults.

> Read this page on crossly.net: **[crossly.net/docs/ref-getwholesaleprofile](https://crossly.net/docs/ref-getwholesaleprofile)**, the always-current version.

## A store's trade profile (X-Storefront-Id; default store when omitted): company, tagline, logo and banner, contact, ships-from origin, lead time, order minimums (opening, first order, reorder), the default MOQ / case pack / max per order / backorder / price visibility, return, payment and shipping preset ids, invoicing and its settings, buyer requirements and the directory defaults.

**`GET https://crossly.net/api/v1/wholesale/profile`** — A store's trade profile (X-Storefront-Id; default store when omitted): company, tagline, logo and banner, contact, ships-from origin, lead time, order minimums (opening, first order, reorder), the default MOQ / case pack / max per order / backorder / price visibility, return, payment and shipping preset ids, invoicing and its settings, buyer requirements and the directory defaults.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.storefrontId` | string | no |  |
| `data.minOrderQuantity` | number | no |  |
| `data.sellerUserId` | string | yes |  |
| `data.minOrderCents` | number | no |  |
| `data.contactEmail` | string | no |  |
| `data.tagline` | string | no |  |
| `data.logoUrl` | string | no |  |
| `data.bannerUrl` | string | no |  |
| `data.returnPolicy` | string | no |  |
| `data.shippingPresetId` | string | no |  |
| `data.returnPresetId` | string | no |  |
| `data.paymentPresetId` | string | no |  |
| `data.requiresBusinessVerification` | boolean | yes |  |
| `data.directoryCategories` | string[] | yes |  |
| `data.shipsFromRegion` | string | no |  |
| `data.directoryBlurb` | string | no |  |
| `data.casePack` | number | no |  |
| `data.leadTimeDays` | number | no |  |
| `data.priceVisibility` | string | no |  |
| `data.maxPerOrder` | number | no |  |
| `data.backorder` | string | no |  |
| `data.companyName` | string | no |  |
| `data.shipsFrom` | object | no |  |
| `data.shipsFrom.postalCode` | string | yes |  |
| `data.shipsFrom.country` | string | yes |  |
| `data.shipsFrom.city` | string | no |  |
| `data.shipsFrom.region` | string | no |  |
| `data.shipsFrom.validatedAt` | string | no |  |
| `data.paymentTermsOffered` | string[] | yes |  |
| `data.directoryListed` | boolean | yes |  |
| `data.invoicingEnabled` | boolean | yes |  |
| `data.invoiceSettings` | object | no |  |
| `data.invoiceSettings.prefix` | string | yes |  |
| `data.invoiceSettings.nextNumber` | number | yes |  |
| `data.invoiceSettings.autoSend` | boolean | yes |  |
| `data.invoiceSettings.reminderDays` | number[] | yes |  |
| `data.invoiceSettings.lateFeeBps` | number | no |  |
| `data.invoiceSettings.statementDay` | number | no | Day of month statements go out (1–28); null = no statements. |
| `data.invoiceSettings.defaultNetDays` | number | yes |  |
| `data.invoiceSettings.ccEmails` | string[] | yes |  |
| `data.invoiceSettings.earlyPayDiscountBps` | number | no | W5: off (bps) for paying the whole invoice within `earlyPayDays` of issue; null = none. |
| `data.invoiceSettings.earlyPayDays` | number | no |  |
| `data.brandsCarried` | string[] | yes |  |
| `data.yearFounded` | number | no |  |
| `data.minFirstOrderCents` | number | no |  |
| `data.minReorderCents` | number | no |  |
| `data.buyerRequirements` | object | no |  |
| `data.buyerRequirements.requireResaleCert` | boolean | yes |  |
| `data.buyerRequirements.certStates` | string[] | no |  |
| `data.buyerRequirements.requireTaxId` | boolean | yes |  |
| `data.buyerRequirements.questions` | GetWholesaleProfileResponseDataBuyerRequirementsQuestions[] | yes |  |
| `data.tradeRewardsBps` | number | no |  |
| `data.acceptsFunding` | boolean | yes |  |
| `data.saved` | boolean | yes |  |
| `data.legacyStoreless` | boolean | yes |  |
| `data.invoiceSettingsResolved` | object | yes |  |
| `data.invoiceSettingsResolved.prefix` | string | yes |  |
| `data.invoiceSettingsResolved.nextNumber` | number | yes |  |
| `data.invoiceSettingsResolved.autoSend` | boolean | yes |  |
| `data.invoiceSettingsResolved.reminderDays` | number[] | yes |  |
| `data.invoiceSettingsResolved.lateFeeBps` | number | no |  |
| `data.invoiceSettingsResolved.statementDay` | number | no | Day of month statements go out (1–28); null = no statements. |
| `data.invoiceSettingsResolved.defaultNetDays` | number | yes |  |
| `data.invoiceSettingsResolved.ccEmails` | string[] | yes |  |
| `data.invoiceSettingsResolved.earlyPayDiscountBps` | number | no | W5: off (bps) for paying the whole invoice within `earlyPayDays` of issue; null = none. |
| `data.invoiceSettingsResolved.earlyPayDays` | number | no |  |

```json
{
  "data": {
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
        {
          "id": "string",
          "label": "string",
          "type": "number",
          "options": [
            "string"
          ],
          "required": true
        }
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
curl -X GET "https://crossly.net/api/v1/wholesale/profile" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/profile', {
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
    "https://crossly.net/api/v1/wholesale/profile",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/wholesale/profile", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/profile');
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

uri = URI('https://crossly.net/api/v1/wholesale/profile')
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
    .uri(URI.create("https://crossly.net/api/v1/wholesale/profile"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getwholesaleprofile](https://crossly.net/docs/ref-getwholesaleprofile). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
