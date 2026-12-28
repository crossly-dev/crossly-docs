<!-- Synced from https://crossly.net/docs/ref-getvaultmarketindexfeed.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The licensed index feed for one built-in index (needs VAULT_INDEX_DCM + VAULT_INDEX_FEED_SECRET): the level now (intraday from A/B marks, or the last close below 50% constituent coverage), the last close, the frozen 7-day TWAP settlement value and every constituent with its mark source, quality and trade count. Signed: `x-crossly-signature: t=<ms>,v1=<hex HMAC-SHA256(secret, t + "." + body)>`. Every read is logged for the licence. Crossly is the licensor and data feed only.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketindexfeed](https://crossly.net/docs/ref-getvaultmarketindexfeed)**, the always-current version.

## The licensed index feed for one built-in index (needs VAULT_INDEX_DCM + VAULT_INDEX_FEED_SECRET): the level now (intraday from A/B marks, or the last close below 50% constituent coverage), the last close, the frozen 7-day TWAP settlement value and every constituent with its mark source, quality and trade count. Signed: `x-crossly-signature: t=<ms>,v1=<hex HMAC-SHA256(secret, t + "." + body)>`. Every read is logged for the licence. Crossly is the licensor and data feed only.

**`GET https://crossly.net/api/v1/vault-markets/index-feed/{slug}`** — The licensed index feed for one built-in index (needs VAULT_INDEX_DCM + VAULT_INDEX_FEED_SECRET): the level now (intraday from A/B marks, or the last close below 50% constituent coverage), the last close, the frozen 7-day TWAP settlement value and every constituent with its mark source, quality and trade count. Signed: `x-crossly-signature: t=<ms>,v1=<hex HMAC-SHA256(secret, t + "." + body)>`. Every read is logged for the licence. Crossly is the licensor and data feed only.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `feed` | string | yes |  |
| `version` | string | yes |  |
| `licensor` | string | yes |  |
| `dcm` | string | yes |  |
| `asOf` | string | yes |  |
| `index` | object | yes |  |
| `index.slug` | string | yes |  |
| `index.name` | string | yes |  |
| `index.kind` | string | yes | One of: `custom` \| `brand` \| `category` \| `segment` \| `curated` \| `composite`. |
| `index.weighting` | string | yes | One of: `mark` \| `equal` \| `vault_cap` \| `turnover`. |
| `index.baseValue` | number | yes |  |
| `index.inceptionDay` | string | no |  |
| `level` | object | yes |  |
| `level.value` | number | yes |  |
| `level.basis` | string | yes |  |
| `level.coverageBps` | number | yes |  |
| `level.minCoverageBps` | number | yes |  |
| `level.pricedKeys` | number | yes |  |
| `level.keys` | number | yes |  |
| `level.lastClose` | object | no |  |
| `level.lastClose.day` | string | yes |  |
| `level.lastClose.value` | number | yes |  |
| `settlement` | object | yes |  |
| `settlement.twap` | object | no |  |
| `settlement.twap.day` | string | yes |  |
| `settlement.twap.value` | number | no |  |
| `settlement.twap.n` | number | yes |  |
| `settlement.twap.complete` | boolean | yes |  |
| `settlement.twap.windowDays` | number | yes |  |
| `settlement.twap.frozen` | boolean | yes |  |
| `settlement.lastSettlementClose` | object | no |  |
| `settlement.lastSettlementClose.day` | string | yes |  |
| `settlement.lastSettlementClose.value` | number | yes |  |
| `constituents` | GetVaultMarketIndexFeedResponseConstituents[] | yes |  |
| `constituents.bookKey` | string | yes |  |
| `constituents.markCents` | number | no |  |
| `constituents.markDay` | string | no |  |
| `constituents.quality` | string | yes |  |
| `constituents.source` | string | yes |  |
| `constituents.tradeCount` | number | yes |  |
| `constituents.confidenceBps` | number | no |  |
| `constituents.asOf` | string | no |  |
| `constituents.stale` | boolean | yes |  |
| `constituents.pricedToday` | boolean | yes |  |
| `constituents.inRatio` | boolean | yes |  |
| `funding` | object | yes |  |
| `funding.clampBps8h` | number | yes |  |
| `funding.capBpsDay` | number | yes |  |
| `funding.interestBps8h` | number | yes |  |
| `funding.periodsPerDay` | number | yes |  |
| `funding.form` | string | yes |  |
| `note` | string | yes |  |

```json
{
  "feed": "string",
  "version": "string",
  "licensor": "string",
  "dcm": "string",
  "asOf": "string",
  "index": {
    "slug": "string",
    "name": "string",
    "kind": "custom",
    "weighting": "mark",
    "baseValue": 0,
    "inceptionDay": "string"
  },
  "level": {
    "value": 0,
    "basis": "string",
    "coverageBps": 0,
    "minCoverageBps": 0,
    "pricedKeys": 0,
    "keys": 0,
    "lastClose": {
      "day": "string",
      "value": 0
    }
  },
  "settlement": {
    "twap": {
      "day": "string",
      "value": 0,
      "n": 0,
      "complete": true,
      "windowDays": 0,
      "frozen": true
    },
    "lastSettlementClose": {
      "day": "string",
      "value": 0
    }
  },
  "constituents": [
    {
      "bookKey": "string",
      "markCents": 0,
      "markDay": "string",
      "quality": "string",
      "source": "string",
      "tradeCount": 0,
      "confidenceBps": 0,
      "asOf": "string",
      "stale": true,
      "pricedToday": true,
      "inRatio": true
    }
  ],
  "funding": {
    "clampBps8h": 0,
    "capBpsDay": 0,
    "interestBps8h": 0,
    "periodsPerDay": 0,
    "form": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/index-feed/{slug}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/index-feed/{slug}', {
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
    "https://crossly.net/api/v1/vault-markets/index-feed/{slug}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/index-feed/{slug}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/index-feed/{slug}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/index-feed/{slug}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/index-feed/{slug}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketindexfeed](https://crossly.net/docs/ref-getvaultmarketindexfeed). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
