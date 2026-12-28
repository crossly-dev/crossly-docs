<!-- Synced from https://crossly.net/docs/ref-getvaultmarketshareinvestor.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your investor account at the venue in force: its status, the investor terms you accepted, and your Reg A+ limit for one offering (10% of the greater of income and net worth unless accredited).

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketshareinvestor](https://crossly.net/docs/ref-getvaultmarketshareinvestor)**, the always-current version.

## Your investor account at the venue in force: its status, the investor terms you accepted, and your Reg A+ limit for one offering (10% of the greater of income and net worth unless accredited).

**`GET https://crossly.net/api/v1/vault-markets/shares/investor`** — Your investor account at the venue in force: its status, the investor terms you accepted, and your Reg A+ limit for one offering (10% of the greater of income and net worth unless accredited).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `venue` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `live` | boolean | yes |  |
| `missing` | string[] | yes |  |
| `termsVersion` | string | no |  |
| `investor` | object | no |  |
| `investor.status` | string | yes |  |
| `investor.termsVersion` | string | no |  |
| `investor.termsCurrent` | boolean | yes |  |
| `investor.accredited` | boolean | yes |  |
| `investor.annualIncomeCents` | number | no |  |
| `investor.netWorthCents` | number | no |  |
| `investor.attestedAt` | string | no |  |
| `investor.regALimitCents` | number | no |  |
| `investor.bdLimitCents` | number | no |  |
| `investor.bdLimitAt` | string | no |  |
| `investor.attestationDue` | boolean | yes |  |
| `investor.offerings` | GetVaultMarketShareInvestorResponseInvestorOfferings[] | yes |  |
| `investor.offerings.limitCents` | number | no | Null = no limit (accredited). |
| `investor.offerings.usedCents` | number | yes |  |
| `investor.offerings.headroomCents` | number | no |  |
| `investor.offerings.source` | string | yes | One of: `accredited` \| `broker_dealer` \| `attestation`. |
| `investor.offerings.seriesId` | string | yes |  |
| `investor.offerings.code` | string | yes |  |
| `regANote` | string | yes |  |

```json
{
  "venue": "self",
  "live": true,
  "missing": [
    "string"
  ],
  "termsVersion": "string",
  "investor": {
    "status": "string",
    "termsVersion": "string",
    "termsCurrent": true,
    "accredited": true,
    "annualIncomeCents": 0,
    "netWorthCents": 0,
    "attestedAt": "string",
    "regALimitCents": 0,
    "bdLimitCents": 0,
    "bdLimitAt": "string",
    "attestationDue": true,
    "offerings": [
      {
        "limitCents": 0,
        "usedCents": 0,
        "headroomCents": 0,
        "source": "accredited",
        "seriesId": "string",
        "code": "string"
      }
    ]
  },
  "regANote": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/shares/investor" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/shares/investor', {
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
    "https://crossly.net/api/v1/vault-markets/shares/investor",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/shares/investor", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/shares/investor');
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

uri = URI('https://crossly.net/api/v1/vault-markets/shares/investor')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/shares/investor"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketshareinvestor](https://crossly.net/docs/ref-getvaultmarketshareinvestor). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
