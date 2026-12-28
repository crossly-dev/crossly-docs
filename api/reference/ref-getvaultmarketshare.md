<!-- Synced from https://crossly.net/docs/ref-getvaultmarketshare.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Vault Shares at a glance: the venue mode in force (self, partner or paper) and the env it still needs, the rules (about $5 a share, 100 to 100,000 shares, originator keeps 0-50%, 3% origination, maker 0 / taker 100 bps, 90-day lockup, buyouts at the mark x 1.10 with a two-thirds vote) and the disclosure.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketshare](https://crossly.net/docs/ref-getvaultmarketshare)**, the always-current version.

## Vault Shares at a glance: the venue mode in force (self, partner or paper) and the env it still needs, the rules (about $5 a share, 100 to 100,000 shares, originator keeps 0-50%, 3% origination, maker 0 / taker 100 bps, 90-day lockup, buyouts at the mark x 1.10 with a two-thirds vote) and the disclosure.

**`GET https://crossly.net/api/v1/vault-markets/shares`** — Vault Shares at a glance: the venue mode in force (self, partner or paper) and the env it still needs, the rules (about $5 a share, 100 to 100,000 shares, originator keeps 0-50%, 3% origination, maker 0 / taker 100 bps, 90-day lockup, buyouts at the mark x 1.10 with a two-thirds vote) and the disclosure.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `venue` | object | yes |  |
| `venue.mode` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `venue.live` | boolean | yes |  |
| `venue.missing` | string[] | yes |  |
| `venue.issuer` | string | no |  |
| `venue.termsVersion` | string | no |  |
| `venue.operator` | string | yes |  |
| `venue.moneyHeldBy` | string | yes |  |
| `rules` | object | yes |  |
| `rules.targetSharePriceCents` | number | yes | One share is about this much at the mark. |
| `rules.minShares` | number | yes |  |
| `rules.maxShares` | number | yes |  |
| `rules.minMarkCents` | number | yes | The unit's mark must be at least this ($1,000). |
| `rules.maxRetainedBps` | number | yes | The originator may keep 0% to 50% of the shares. |
| `rules.originationFeeBps` | number | yes | The originator pays this share of the gross raise at closing. |
| `rules.makerFeeBps` | number | yes | Share book fees, per side: maker 0, taker 100 bps, plus the broker-dealer's pass-through. |
| `rules.takerFeeBps` | number | yes |  |
| `rules.feeFloorBps` | number | yes | Crossly keeps at least this share of a fill's notional before referral and creator shares (the headroom rule). |
| `rules.lockupDays` | number | yes | No secondary trading for this long after the offering closes. |
| `rules.buyoutPremiumBps` | number | yes | A buyout bid is at least the mark x 1.10. |
| `rules.buyoutVoteDays` | number | yes | A buyout vote runs this long; with no majority against by then it is accepted. |
| `rules.reserveFundingHours` | number | yes | A reserve-sale bidder has this long to fund the whole-unit price through the broker-dealer. |
| `rules.reserveMinBps` | number | yes | The reserve set at offering: at least the offering valuation x 1.10, by default x 1.25. |
| `rules.reserveDefaultBps` | number | yes |  |
| `rules.offeringMinDays` | number | yes | Offering window. |
| `rules.offeringMaxDays` | number | yes |  |
| `rules.offeringDefaultDays` | number | yes |  |
| `rules.maxOrderShares` | number | yes | Orders. |
| `rules.maxLimitCents` | number | yes |  |
| `rules.gtdMaxDays` | number | yes |  |
| `rules.marketBandBps` | number | yes | A market order is an IOC limited to this band around the reference price. |
| `rules.minDollarBuyCents` | number | yes | The smallest dollar-amount buy. |
| `rules.insuranceBpsYearDefault` | number | yes | Insurance accrues at this rate a year on the insured value unless VAULT_SHARES_INSURANCE_BPS_YEAR says otherwise. |
| `rules.paperStartingCents` | number | yes | Practice accounts start with this much play money. |
| `rights` | object | yes |  |
| `rights.collateral` | boolean | yes |  |
| `rights.lendable` | boolean | yes |  |
| `rights.shortable` | boolean | yes |  |
| `note` | string | yes |  |

```json
{
  "venue": {
    "mode": "self",
    "live": true,
    "missing": [
      "string"
    ],
    "issuer": "string",
    "termsVersion": "string",
    "operator": "string",
    "moneyHeldBy": "string"
  },
  "rules": {
    "targetSharePriceCents": 0,
    "minShares": 0,
    "maxShares": 0,
    "minMarkCents": 0,
    "maxRetainedBps": 0,
    "originationFeeBps": 0,
    "makerFeeBps": 0,
    "takerFeeBps": 0,
    "feeFloorBps": 0,
    "lockupDays": 0,
    "buyoutPremiumBps": 0,
    "buyoutVoteDays": 0,
    "reserveFundingHours": 0,
    "reserveMinBps": 0,
    "reserveDefaultBps": 0,
    "offeringMinDays": 0,
    "offeringMaxDays": 0,
    "offeringDefaultDays": 0,
    "maxOrderShares": 0,
    "maxLimitCents": 0,
    "gtdMaxDays": 0,
    "marketBandBps": 0,
    "minDollarBuyCents": 0,
    "insuranceBpsYearDefault": 0,
    "paperStartingCents": 0
  },
  "rights": {
    "collateral": true,
    "lendable": true,
    "shortable": true
  },
  "note": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/shares" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/shares', {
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
    "https://crossly.net/api/v1/vault-markets/shares",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/shares", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/shares');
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

uri = URI('https://crossly.net/api/v1/vault-markets/shares')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/shares"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketshare](https://crossly.net/docs/ref-getvaultmarketshare). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
