<!-- Synced from https://crossly.net/docs/ref-getvaultmarkettaxoption.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your fractional options tax lots for a calendar year (`year`, default this year): FIFO disposals (closed or settled) with proceeds, cost, gain in cents and holding term, each flagged as a possible Section 1256 contract, the totals with the 60/40 split, and the positions open at year end. Real fills only; practice never appears. Not tax advice.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarkettaxoption](https://crossly.net/docs/ref-getvaultmarkettaxoption)**, the always-current version.

## Your fractional options tax lots for a calendar year (`year`, default this year): FIFO disposals (closed or settled) with proceeds, cost, gain in cents and holding term, each flagged as a possible Section 1256 contract, the totals with the 60/40 split, and the positions open at year end. Real fills only; practice never appears. Not tax advice.

**`GET https://crossly.net/api/v1/vault-markets/tax/options`** — Your fractional options tax lots for a calendar year (`year`, default this year): FIFO disposals (closed or settled) with proceeds, cost, gain in cents and holding term, each flagged as a possible Section 1256 contract, the totals with the 60/40 split, and the positions open at year end. Real fills only; practice never appears. Not tax advice.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `disposals` | GetVaultMarketTaxOptionResponseDisposals[] | yes |  |
| `disposals.symbol` | string | yes |  |
| `disposals.position` | string | yes | One of: `short` \| `long`. |
| `disposals.costCents` | number | yes |  |
| `disposals.qtyMilli` | number | yes |  |
| `disposals.contractId` | string | yes |  |
| `disposals.proceedsCents` | number | yes |  |
| `disposals.how` | string | yes | One of: `closed` \| `settled`. |
| `disposals.term` | string | yes | One of: `short` \| `long`. |
| `disposals.gainCents` | number | yes |  |
| `disposals.section1256` | boolean | yes |  |
| `disposals.openedAt` | string | yes |  |
| `disposals.closedAt` | string | yes |  |
| `totals` | object | yes |  |
| `totals.gainCents` | number | yes |  |
| `totals.shortTermCents` | number | yes |  |
| `totals.longTermCents` | number | yes |  |
| `totals.section1256` | object | yes |  |
| `totals.section1256.longTermCents` | number | yes |  |
| `totals.section1256.shortTermCents` | number | yes |  |
| `openAtYearEnd` | GetVaultMarketTaxOptionResponseOpenAtYearEnd[] | yes |  |
| `openAtYearEnd.symbol` | string | yes |  |
| `openAtYearEnd.position` | string | yes | One of: `short` \| `long`. |
| `openAtYearEnd.qtyMilli` | number | yes |  |
| `openAtYearEnd.openedAt` | string | yes |  |
| `openAtYearEnd.basisCents` | number | yes |  |
| `note` | string | yes |  |
| `year` | number | yes |  |
| `product` | string | yes |  |

```json
{
  "disposals": [
    {
      "symbol": "string",
      "position": "short",
      "costCents": 0,
      "qtyMilli": 0,
      "contractId": "string",
      "proceedsCents": 0,
      "how": "closed",
      "term": "short",
      "gainCents": 0,
      "section1256": true,
      "openedAt": "string",
      "closedAt": "string"
    }
  ],
  "totals": {
    "gainCents": 0,
    "shortTermCents": 0,
    "longTermCents": 0,
    "section1256": {
      "longTermCents": 0,
      "shortTermCents": 0
    }
  },
  "openAtYearEnd": [
    {
      "symbol": "string",
      "position": "short",
      "qtyMilli": 0,
      "openedAt": "string",
      "basisCents": 0
    }
  ],
  "note": "string",
  "year": 0,
  "product": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/tax/options" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/tax/options', {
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
    "https://crossly.net/api/v1/vault-markets/tax/options",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/tax/options", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/tax/options');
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

uri = URI('https://crossly.net/api/v1/vault-markets/tax/options')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/tax/options"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarkettaxoption](https://crossly.net/docs/ref-getvaultmarkettaxoption). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
