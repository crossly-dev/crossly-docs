<!-- Synced from https://crossly.net/docs/ref-createvaultmarketshareautoinvest.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Start auto-invest: `amountCents` ($5-$10,000) `every` week or month into `seriesIds` (equal weights) or `targets` (seriesId + weightBps summing to 10,000) or a `basketId` (with `rebalance` to keep your own shares on its weights). Whole shares only; the rest rolls over. Offerings are subscribed at their price; trading books are bought at the best ask up to `maxPremiumBps` over the indicative value. `practice` runs it on paper.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketshareautoinvest](https://crossly.net/docs/ref-createvaultmarketshareautoinvest)**, the always-current version.

## Start auto-invest: `amountCents` ($5-$10,000) `every` week or month into `seriesIds` (equal weights) or `targets` (seriesId + weightBps summing to 10,000) or a `basketId` (with `rebalance` to keep your own shares on its weights). Whole shares only; the rest rolls over. Offerings are subscribed at their price; trading books are bought at the best ask up to `maxPremiumBps` over the indicative value. `practice` runs it on paper.

**`POST https://crossly.net/api/v1/vault-markets/shares/auto-invest`** — Start auto-invest: `amountCents` ($5-$10,000) `every` week or month into `seriesIds` (equal weights) or `targets` (seriesId + weightBps summing to 10,000) or a `basketId` (with `rebalance` to keep your own shares on its weights). Whole shares only; the rest rolls over. Offerings are subscribed at their price; trading books are bought at the best ask up to `maxPremiumBps` over the indicative value. `practice` runs it on paper.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `amountCents` | number | yes |  |
| `every` | string | yes | One of: `weekly` \| `monthly`. |
| `seriesIds` | string[] | no |  |
| `targets` | SeriesIdWeightBps[] | no |  |
| `targets.seriesId` | string | yes |  |
| `targets.weightBps` | number | yes |  |
| `basketId` |  | no |  |
| `maxPremiumBps` | number | no |  |
| `rebalance` | boolean | no |  |
| `practice` | boolean | no |  |
| `startAt` |  | no |  |
| `requestId` |  | no |  |

```json
{
  "amountCents": 0,
  "every": "weekly",
  "seriesIds": [
    "string"
  ],
  "targets": [
    {
      "seriesId": "string",
      "weightBps": 0
    }
  ],
  "basketId": {},
  "maxPremiumBps": 0,
  "rebalance": true,
  "practice": true,
  "startAt": {},
  "requestId": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `venue` | string | yes |  |
| `practice` | boolean | yes |  |
| `targetKind` | string | yes | One of: `series` \| `basket`. |
| `basketId` | string | no |  |
| `targets` | SeriesIdWeightBps[] | yes |  |
| `targets.seriesId` | string | yes |  |
| `targets.weightBps` | number | yes |  |
| `amountCents` | number | yes |  |
| `every` | string | yes | One of: `weekly` \| `monthly`. |
| `carryCents` | number | yes |  |
| `maxPremiumBps` | number | yes |  |
| `rebalance` | boolean | yes |  |
| `status` | string | yes | One of: `active` \| `paused` \| `cancelled`. |
| `nextRunAt` | string | no |  |
| `lastRunAt` | string | no |  |
| `createdAt` | string | yes |  |
| `note` | string | yes |  |

```json
{
  "id": "string",
  "venue": "string",
  "practice": true,
  "targetKind": "series",
  "basketId": "string",
  "targets": [
    {
      "seriesId": "string",
      "weightBps": 0
    }
  ],
  "amountCents": 0,
  "every": "weekly",
  "carryCents": 0,
  "maxPremiumBps": 0,
  "rebalance": true,
  "status": "active",
  "nextRunAt": "string",
  "lastRunAt": "string",
  "createdAt": "string",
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
curl -X POST "https://crossly.net/api/v1/vault-markets/shares/auto-invest" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"amountCents":0,"every":"weekly","seriesIds":["string"],"targets":[{"seriesId":"string","weightBps":0}],"basketId":{},"maxPremiumBps":0,"rebalance":true,"practice":true,"startAt":{},"requestId":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/shares/auto-invest', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"amountCents":0,"every":"weekly","seriesIds":["string"],"targets":[{"seriesId":"string","weightBps":0}],"basketId":{},"maxPremiumBps":0,"rebalance":true,"practice":true,"startAt":{},"requestId":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/shares/auto-invest",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"amountCents": 0, "every": "weekly", "seriesIds": ["string"], "targets": [{"seriesId": "string", "weightBps": 0}], "basketId": {}, "maxPremiumBps": 0, "rebalance": True, "practice": True, "startAt": {}, "requestId": {}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/shares/auto-invest", strings.NewReader(`{"amountCents":0,"every":"weekly","seriesIds":["string"],"targets":[{"seriesId":"string","weightBps":0}],"basketId":{},"maxPremiumBps":0,"rebalance":true,"practice":true,"startAt":{},"requestId":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/shares/auto-invest');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"amountCents":0,"every":"weekly","seriesIds":["string"],"targets":[{"seriesId":"string","weightBps":0}],"basketId":{},"maxPremiumBps":0,"rebalance":true,"practice":true,"startAt":{},"requestId":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/shares/auto-invest')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"amountCents":0,"every":"weekly","seriesIds":["string"],"targets":[{"seriesId":"string","weightBps":0}],"basketId":{},"maxPremiumBps":0,"rebalance":true,"practice":true,"startAt":{},"requestId":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/shares/auto-invest"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"amountCents\":0,\"every\":\"weekly\",\"seriesIds\":[\"string\"],\"targets\":[{\"seriesId\":\"string\",\"weightBps\":0}],\"basketId\":{},\"maxPremiumBps\":0,\"rebalance\":true,\"practice\":true,\"startAt\":{},\"requestId\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketshareautoinvest](https://crossly.net/docs/ref-createvaultmarketshareautoinvest). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
