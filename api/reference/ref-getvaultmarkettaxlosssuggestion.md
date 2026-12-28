<!-- Synced from https://crossly.net/docs/ref-getvaultmarkettaxlosssuggestion.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Tax-loss suggestions: the units you hold whose mark is below your cost, each with its lot (acquired when and how, cost in cents), short or long term if sold today and the day a short lot turns long, the estimated loss at the mark before selling fees, mark quality, what stops a sale, and a link to the ordinary sell ticket. With totals by term, the gains realised so far this year, and a not-tax-advice disclosure. Never sells.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarkettaxlosssuggestion](https://crossly.net/docs/ref-getvaultmarkettaxlosssuggestion)**, the always-current version.

## Tax-loss suggestions: the units you hold whose mark is below your cost, each with its lot (acquired when and how, cost in cents), short or long term if sold today and the day a short lot turns long, the estimated loss at the mark before selling fees, mark quality, what stops a sale, and a link to the ordinary sell ticket. With totals by term, the gains realised so far this year, and a not-tax-advice disclosure. Never sells.

**`GET https://crossly.net/api/v1/vault-markets/tax/loss-suggestions`** — Tax-loss suggestions: the units you hold whose mark is below your cost, each with its lot (acquired when and how, cost in cents), short or long term if sold today and the day a short lot turns long, the estimated loss at the mark before selling fees, mark quality, what stops a sale, and a link to the ordinary sell ticket. With totals by term, the gains realised so far this year, and a not-tax-advice disclosure. Never sells.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `asOf` | string | yes |  |
| `year` | number | yes |  |
| `daysLeftInYear` | number | yes |  |
| `suggestions` | GetVaultMarketTaxLossSuggestionResponseSuggestions[] | yes |  |
| `suggestions.vaultItemId` | string | yes |  |
| `suggestions.title` | string | no |  |
| `suggestions.imageUrl` | string | no |  |
| `suggestions.bookKey` | string | yes |  |
| `suggestions.lot` | object | yes |  |
| `suggestions.lot.acquiredAt` | string | no |  |
| `suggestions.lot.how` | string | yes |  |
| `suggestions.lot.basisCents` | number | yes |  |
| `suggestions.markCents` | number | yes |  |
| `suggestions.markQuality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `suggestions.markAsOf` | string | no |  |
| `suggestions.estLossCents` | number | yes | Mark minus cost: negative. Before selling fees. |
| `suggestions.lossBps` | number | yes | The loss as a share of the cost, in basis points (negative). |
| `suggestions.term` | string | no | If it were sold today. Null when the acquisition day is not known. One of: `short` \| `long`. |
| `suggestions.longTermOn` | string | no | The first day a short lot counts as long term (YYYY-MM-DD); null when already long or not known. |
| `suggestions.daysToLongTerm` | number | no |  |
| `suggestions.blocker` | string | no | What has to happen before it can be sold (plain words); null when it can be sold now. |
| `suggestions.sellHref` | string | yes | The ordinary order ticket for this market, opened on the sell side. Never sells by itself. |
| `totals` | object | yes |  |
| `totals.count` | number | yes |  |
| `totals.shortTermLossCents` | number | yes |  |
| `totals.longTermLossCents` | number | yes |  |
| `totals.unknownTermLossCents` | number | yes | Lots whose acquisition day is not known (term unknown). |
| `totals.totalLossCents` | number | yes |  |
| `totals.sellableNow` | number | yes | Units held at a loss that are free to sell now. |
| `totals.unknownCostCount` | number | yes | Held units whose cost is not known (sent in from outside): add your own. |
| `totals.noMarkCount` | number | yes | Held units with no mark (no market price yet). |
| `realisedThisYear` | object | yes | Realised so far this calendar year from vault units (the tax centre's figures), for context. |
| `realisedThisYear.shortTermGainCents` | number | yes |  |
| `realisedThisYear.longTermGainCents` | number | yes |  |
| `realisedThisYear.sales` | number | yes |  |
| `disclosure` | string | yes |  |
| `notes` | string[] | yes |  |

```json
{
  "asOf": "string",
  "year": 0,
  "daysLeftInYear": 0,
  "suggestions": [
    {
      "vaultItemId": "string",
      "title": "string",
      "imageUrl": "string",
      "bookKey": "string",
      "lot": {
        "acquiredAt": "string",
        "how": "string",
        "basisCents": 0
      },
      "markCents": 0,
      "markQuality": "none",
      "markAsOf": "string",
      "estLossCents": 0,
      "lossBps": 0,
      "term": "short",
      "longTermOn": "string",
      "daysToLongTerm": 0,
      "blocker": "string",
      "sellHref": "string"
    }
  ],
  "totals": {
    "count": 0,
    "shortTermLossCents": 0,
    "longTermLossCents": 0,
    "unknownTermLossCents": 0,
    "totalLossCents": 0,
    "sellableNow": 0,
    "unknownCostCount": 0,
    "noMarkCount": 0
  },
  "realisedThisYear": {
    "shortTermGainCents": 0,
    "longTermGainCents": 0,
    "sales": 0
  },
  "disclosure": "string",
  "notes": [
    "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/tax/loss-suggestions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/tax/loss-suggestions', {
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
    "https://crossly.net/api/v1/vault-markets/tax/loss-suggestions",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/tax/loss-suggestions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/tax/loss-suggestions');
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

uri = URI('https://crossly.net/api/v1/vault-markets/tax/loss-suggestions')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/tax/loss-suggestions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarkettaxlosssuggestion](https://crossly.net/docs/ref-getvaultmarkettaxlosssuggestion). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
