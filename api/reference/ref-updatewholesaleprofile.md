<!-- Synced from https://crossly.net/docs/ref-updatewholesaleprofile.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Save a store's trade profile. Omitted fields are unchanged; null clears. shipsFrom is checked by the shipping validator (400 invalid_ships_from). The profile is the bottom of the trade-terms cascade: catalogs and items that leave a term empty inherit it — saving never rewrites catalogs. Preset ids must be your own presets of that kind.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatewholesaleprofile](https://crossly.net/docs/ref-updatewholesaleprofile)**, the always-current version.

## Save a store's trade profile. Omitted fields are unchanged; null clears. shipsFrom is checked by the shipping validator (400 invalid_ships_from). The profile is the bottom of the trade-terms cascade: catalogs and items that leave a term empty inherit it — saving never rewrites catalogs. Preset ids must be your own presets of that kind.

**`PUT https://crossly.net/api/v1/wholesale/profile`** — Save a store's trade profile. Omitted fields are unchanged; null clears. shipsFrom is checked by the shipping validator (400 invalid_ships_from). The profile is the bottom of the trade-terms cascade: catalogs and items that leave a term empty inherit it — saving never rewrites catalogs. Preset ids must be your own presets of that kind.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `companyName` | string | no |  |
| `tagline` | string | no |  |
| `logoUrl` | string | no |  |
| `bannerUrl` | string | no |  |
| `contactEmail` | string | no |  |
| `yearFounded` | number | no |  |
| `brandsCarried` | string[] | no |  |
| `shipsFrom` | object | no |  |
| `shipsFrom.city` | string | no |  |
| `shipsFrom.region` | string | no |  |
| `shipsFrom.country` | string | yes |  |
| `shipsFrom.postalCode` | string | yes |  |
| `shipsFromRegion` | string | no | Deprecated: derived from shipsFrom. Still accepted from old clients when no shipsFrom is sent. |
| `leadTimeDays` | number | no |  |
| `minOrderCents` | number | no |  |
| `minFirstOrderCents` | number | no |  |
| `minReorderCents` | number | no |  |
| `tradeRewardsBps` | number | no | 1123 — CBX rewards on trade orders, basis points of the order total (0–2000); null = no trade rewards. |
| `minOrderQuantity` | number | no |  |
| `casePack` | number | no |  |
| `maxPerOrder` | number | no |  |
| `backorder` | string | no | One of: `allow` \| `no` \| `preorder`. |
| `priceVisibility` | string | no | One of: `approved` \| `everyone`. |
| `returnPresetId` | string | no |  |
| `paymentPresetId` | string | no |  |
| `shippingPresetId` | string | no |  |
| `paymentTermsOffered` | UpdateWholesaleProfileRequestPaymentTermsOfferedItem[] | no | Deprecated: superseded by the payment preset. |
| `returnPolicy` | string | no | Deprecated: saved into this store's "Wholesale returns" return preset. |
| `invoicingEnabled` | boolean | no |  |
| `invoiceSettings` | object | no |  |
| `invoiceSettings.prefix` | string | no |  |
| `invoiceSettings.nextNumber` | number | no |  |
| `invoiceSettings.autoSend` | boolean | no |  |
| `invoiceSettings.reminderDays` | number[] | no |  |
| `invoiceSettings.lateFeeBps` | number | no |  |
| `invoiceSettings.statementDay` | number | no |  |
| `invoiceSettings.defaultNetDays` | number | no |  |
| `invoiceSettings.ccEmails` | string[] | no |  |
| `invoiceSettings.earlyPayDiscountBps` | number | no |  |
| `invoiceSettings.earlyPayDays` | number | no |  |
| `directoryListed` | boolean | no |  |
| `directoryCategories` | string[] | no |  |
| `directoryBlurb` | string | no |  |
| `requiresBusinessVerification` | boolean | no |  |
| `buyerRequirements` | object | no |  |
| `buyerRequirements.requireResaleCert` | boolean | no |  |
| `buyerRequirements.certStates` | string[] | no |  |
| `buyerRequirements.requireTaxId` | boolean | no |  |
| `buyerRequirements.questions` | UpdateWholesaleProfileRequestBuyerRequirementsQuestions[] | no |  |
| `buyerRequirements.questions.id` | string | yes |  |
| `buyerRequirements.questions.label` | string | yes |  |
| `buyerRequirements.questions.type` | string | yes | One of: `number` \| `select` \| `text`. |
| `buyerRequirements.questions.options` | string[] | no |  |
| `buyerRequirements.questions.required` | boolean | no |  |
| `acceptsFunding` | boolean | no | 1131: accept Crossly Funding — buyers can pay with their funding line (docs/FUNDING.md §4.A3). |

```json
{
  "companyName": "string",
  "tagline": "string",
  "logoUrl": "string",
  "bannerUrl": "string",
  "contactEmail": "string",
  "yearFounded": 0,
  "brandsCarried": [
    "string"
  ],
  "shipsFrom": {
    "city": "string",
    "region": "string",
    "country": "string",
    "postalCode": "string"
  },
  "shipsFromRegion": "string",
  "leadTimeDays": 0,
  "minOrderCents": 0,
  "minFirstOrderCents": 0,
  "minReorderCents": 0,
  "tradeRewardsBps": 0,
  "minOrderQuantity": 0,
  "casePack": 0,
  "maxPerOrder": 0,
  "backorder": "allow",
  "priceVisibility": "approved",
  "returnPresetId": "string",
  "paymentPresetId": "string",
  "shippingPresetId": "string",
  "paymentTermsOffered": [
    "card"
  ],
  "returnPolicy": "string",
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
  "directoryListed": true,
  "directoryCategories": [
    "string"
  ],
  "directoryBlurb": "string",
  "requiresBusinessVerification": true,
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
  "acceptsFunding": true
}
```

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
| `data.buyerRequirements.questions` | object[] | yes |  |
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
curl -X PUT "https://crossly.net/api/v1/wholesale/profile" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"companyName":"string","tagline":"string","logoUrl":"string","bannerUrl":"string","contactEmail":"string","yearFounded":0,"brandsCarried":["string"],"shipsFrom":{"city":"string","region":"string","country":"string","postalCode":"string"},"shipsFromRegion":"string","leadTimeDays":0,"minOrderCents":0,"minFirstOrderCents":0,"minReorderCents":0,"tradeRewardsBps":0,"minOrderQuantity":0,"casePack":0,"maxPerOrder":0,"backorder":"allow","priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","paymentTermsOffered":["card"],"returnPolicy":"string","invoicingEnabled":true,"invoiceSettings":{"prefix":"string","nextNumber":0,"autoSend":true,"reminderDays":[0],"lateFeeBps":0,"statementDay":0,"defaultNetDays":0,"ccEmails":["string"],"earlyPayDiscountBps":0,"earlyPayDays":0},"directoryListed":true,"directoryCategories":["string"],"directoryBlurb":"string","requiresBusinessVerification":true,"buyerRequirements":{"requireResaleCert":true,"certStates":["string"],"requireTaxId":true,"questions":[{"id":"string","label":"string","type":"number","options":["string"],"required":true}]},"acceptsFunding":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/profile', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"companyName":"string","tagline":"string","logoUrl":"string","bannerUrl":"string","contactEmail":"string","yearFounded":0,"brandsCarried":["string"],"shipsFrom":{"city":"string","region":"string","country":"string","postalCode":"string"},"shipsFromRegion":"string","leadTimeDays":0,"minOrderCents":0,"minFirstOrderCents":0,"minReorderCents":0,"tradeRewardsBps":0,"minOrderQuantity":0,"casePack":0,"maxPerOrder":0,"backorder":"allow","priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","paymentTermsOffered":["card"],"returnPolicy":"string","invoicingEnabled":true,"invoiceSettings":{"prefix":"string","nextNumber":0,"autoSend":true,"reminderDays":[0],"lateFeeBps":0,"statementDay":0,"defaultNetDays":0,"ccEmails":["string"],"earlyPayDiscountBps":0,"earlyPayDays":0},"directoryListed":true,"directoryCategories":["string"],"directoryBlurb":"string","requiresBusinessVerification":true,"buyerRequirements":{"requireResaleCert":true,"certStates":["string"],"requireTaxId":true,"questions":[{"id":"string","label":"string","type":"number","options":["string"],"required":true}]},"acceptsFunding":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/wholesale/profile",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"companyName": "string", "tagline": "string", "logoUrl": "string", "bannerUrl": "string", "contactEmail": "string", "yearFounded": 0, "brandsCarried": ["string"], "shipsFrom": {"city": "string", "region": "string", "country": "string", "postalCode": "string"}, "shipsFromRegion": "string", "leadTimeDays": 0, "minOrderCents": 0, "minFirstOrderCents": 0, "minReorderCents": 0, "tradeRewardsBps": 0, "minOrderQuantity": 0, "casePack": 0, "maxPerOrder": 0, "backorder": "allow", "priceVisibility": "approved", "returnPresetId": "string", "paymentPresetId": "string", "shippingPresetId": "string", "paymentTermsOffered": ["card"], "returnPolicy": "string", "invoicingEnabled": True, "invoiceSettings": {"prefix": "string", "nextNumber": 0, "autoSend": True, "reminderDays": [0], "lateFeeBps": 0, "statementDay": 0, "defaultNetDays": 0, "ccEmails": ["string"], "earlyPayDiscountBps": 0, "earlyPayDays": 0}, "directoryListed": True, "directoryCategories": ["string"], "directoryBlurb": "string", "requiresBusinessVerification": True, "buyerRequirements": {"requireResaleCert": True, "certStates": ["string"], "requireTaxId": True, "questions": [{"id": "string", "label": "string", "type": "number", "options": ["string"], "required": True}]}, "acceptsFunding": True},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/wholesale/profile", strings.NewReader(`{"companyName":"string","tagline":"string","logoUrl":"string","bannerUrl":"string","contactEmail":"string","yearFounded":0,"brandsCarried":["string"],"shipsFrom":{"city":"string","region":"string","country":"string","postalCode":"string"},"shipsFromRegion":"string","leadTimeDays":0,"minOrderCents":0,"minFirstOrderCents":0,"minReorderCents":0,"tradeRewardsBps":0,"minOrderQuantity":0,"casePack":0,"maxPerOrder":0,"backorder":"allow","priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","paymentTermsOffered":["card"],"returnPolicy":"string","invoicingEnabled":true,"invoiceSettings":{"prefix":"string","nextNumber":0,"autoSend":true,"reminderDays":[0],"lateFeeBps":0,"statementDay":0,"defaultNetDays":0,"ccEmails":["string"],"earlyPayDiscountBps":0,"earlyPayDays":0},"directoryListed":true,"directoryCategories":["string"],"directoryBlurb":"string","requiresBusinessVerification":true,"buyerRequirements":{"requireResaleCert":true,"certStates":["string"],"requireTaxId":true,"questions":[{"id":"string","label":"string","type":"number","options":["string"],"required":true}]},"acceptsFunding":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/profile');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"companyName":"string","tagline":"string","logoUrl":"string","bannerUrl":"string","contactEmail":"string","yearFounded":0,"brandsCarried":["string"],"shipsFrom":{"city":"string","region":"string","country":"string","postalCode":"string"},"shipsFromRegion":"string","leadTimeDays":0,"minOrderCents":0,"minFirstOrderCents":0,"minReorderCents":0,"tradeRewardsBps":0,"minOrderQuantity":0,"casePack":0,"maxPerOrder":0,"backorder":"allow","priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","paymentTermsOffered":["card"],"returnPolicy":"string","invoicingEnabled":true,"invoiceSettings":{"prefix":"string","nextNumber":0,"autoSend":true,"reminderDays":[0],"lateFeeBps":0,"statementDay":0,"defaultNetDays":0,"ccEmails":["string"],"earlyPayDiscountBps":0,"earlyPayDays":0},"directoryListed":true,"directoryCategories":["string"],"directoryBlurb":"string","requiresBusinessVerification":true,"buyerRequirements":{"requireResaleCert":true,"certStates":["string"],"requireTaxId":true,"questions":[{"id":"string","label":"string","type":"number","options":["string"],"required":true}]},"acceptsFunding":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/wholesale/profile')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"companyName":"string","tagline":"string","logoUrl":"string","bannerUrl":"string","contactEmail":"string","yearFounded":0,"brandsCarried":["string"],"shipsFrom":{"city":"string","region":"string","country":"string","postalCode":"string"},"shipsFromRegion":"string","leadTimeDays":0,"minOrderCents":0,"minFirstOrderCents":0,"minReorderCents":0,"tradeRewardsBps":0,"minOrderQuantity":0,"casePack":0,"maxPerOrder":0,"backorder":"allow","priceVisibility":"approved","returnPresetId":"string","paymentPresetId":"string","shippingPresetId":"string","paymentTermsOffered":["card"],"returnPolicy":"string","invoicingEnabled":true,"invoiceSettings":{"prefix":"string","nextNumber":0,"autoSend":true,"reminderDays":[0],"lateFeeBps":0,"statementDay":0,"defaultNetDays":0,"ccEmails":["string"],"earlyPayDiscountBps":0,"earlyPayDays":0},"directoryListed":true,"directoryCategories":["string"],"directoryBlurb":"string","requiresBusinessVerification":true,"buyerRequirements":{"requireResaleCert":true,"certStates":["string"],"requireTaxId":true,"questions":[{"id":"string","label":"string","type":"number","options":["string"],"required":true}]},"acceptsFunding":true}'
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
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"companyName\":\"string\",\"tagline\":\"string\",\"logoUrl\":\"string\",\"bannerUrl\":\"string\",\"contactEmail\":\"string\",\"yearFounded\":0,\"brandsCarried\":[\"string\"],\"shipsFrom\":{\"city\":\"string\",\"region\":\"string\",\"country\":\"string\",\"postalCode\":\"string\"},\"shipsFromRegion\":\"string\",\"leadTimeDays\":0,\"minOrderCents\":0,\"minFirstOrderCents\":0,\"minReorderCents\":0,\"tradeRewardsBps\":0,\"minOrderQuantity\":0,\"casePack\":0,\"maxPerOrder\":0,\"backorder\":\"allow\",\"priceVisibility\":\"approved\",\"returnPresetId\":\"string\",\"paymentPresetId\":\"string\",\"shippingPresetId\":\"string\",\"paymentTermsOffered\":[\"card\"],\"returnPolicy\":\"string\",\"invoicingEnabled\":true,\"invoiceSettings\":{\"prefix\":\"string\",\"nextNumber\":0,\"autoSend\":true,\"reminderDays\":[0],\"lateFeeBps\":0,\"statementDay\":0,\"defaultNetDays\":0,\"ccEmails\":[\"string\"],\"earlyPayDiscountBps\":0,\"earlyPayDays\":0},\"directoryListed\":true,\"directoryCategories\":[\"string\"],\"directoryBlurb\":\"string\",\"requiresBusinessVerification\":true,\"buyerRequirements\":{\"requireResaleCert\":true,\"certStates\":[\"string\"],\"requireTaxId\":true,\"questions\":[{\"id\":\"string\",\"label\":\"string\",\"type\":\"number\",\"options\":[\"string\"],\"required\":true}]},\"acceptsFunding\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatewholesaleprofile](https://crossly.net/docs/ref-updatewholesaleprofile). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
