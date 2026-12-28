<!-- Synced from https://crossly.net/docs/ref-getvaultmarketvaluationstatementverify.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Check any issued statement by its id, as an insurer would: purpose, date, totals by mark quality and the sha256; intact (the stored record still hashes to it), seal.ok (its audit-chain entry still carries it) and, with ?hash=, whether yours matches. Never the holder or the units.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketvaluationstatementverify](https://crossly.net/docs/ref-getvaultmarketvaluationstatementverify)**, the always-current version.

## Check any issued statement by its id, as an insurer would: purpose, date, totals by mark quality and the sha256; intact (the stored record still hashes to it), seal.ok (its audit-chain entry still carries it) and, with ?hash=, whether yours matches. Never the holder or the units.

**`GET https://crossly.net/api/v1/vault-markets/valuation-statements/{id}/verify`** — Check any issued statement by its id, as an insurer would: purpose, date, totals by mark quality and the sha256; intact (the stored record still hashes to it), seal.ok (its audit-chain entry still carries it) and, with ?hash=, whether yours matches. Never the holder or the units.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `purpose` | string | yes | One of: `appraisal` \| `insurance`. |
| `title` | string | yes |  |
| `asOf` | string | yes |  |
| `issuedAt` | string | yes |  |
| `methodVersion` | string | yes |  |
| `totals` | object | yes |  |
| `totals.units` | number | yes |  |
| `totals.markedUnits` | number | yes |  |
| `totals.unmarkedUnits` | number | yes |  |
| `totals.totalCents` | number | yes |  |
| `totals.byQuality` | object | yes |  |
| `totals.byQuality.none` | object | yes |  |
| `totals.byQuality.C` | object | yes |  |
| `totals.byQuality.A` | object | yes |  |
| `totals.byQuality.B` | object | yes |  |
| `hash` | string | yes |  |
| `hashMatches` | boolean | no |  |
| `intact` | boolean | yes |  |
| `seal` | object | yes |  |
| `seal.auditSeq` | number | no |  |
| `seal.ok` | boolean | yes |  |
| `verdict` | string | yes | One of: `mismatch` \| `altered` \| `valid`. |
| `note` | string | yes |  |

```json
{
  "id": "string",
  "purpose": "appraisal",
  "title": "string",
  "asOf": "string",
  "issuedAt": "string",
  "methodVersion": "string",
  "totals": {
    "units": 0,
    "markedUnits": 0,
    "unmarkedUnits": 0,
    "totalCents": 0,
    "byQuality": {
      "none": {
        "units": 0,
        "cents": 0
      },
      "C": {
        "units": 0,
        "cents": 0
      },
      "A": {
        "units": 0,
        "cents": 0
      },
      "B": {
        "units": 0,
        "cents": 0
      }
    }
  },
  "hash": "string",
  "hashMatches": true,
  "intact": true,
  "seal": {
    "auditSeq": 0,
    "ok": true
  },
  "verdict": "mismatch",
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
curl -X GET "https://crossly.net/api/v1/vault-markets/valuation-statements/{id}/verify" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/valuation-statements/{id}/verify', {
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
    "https://crossly.net/api/v1/vault-markets/valuation-statements/{id}/verify",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/valuation-statements/{id}/verify", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/valuation-statements/{id}/verify');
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

uri = URI('https://crossly.net/api/v1/vault-markets/valuation-statements/{id}/verify')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/valuation-statements/{id}/verify"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketvaluationstatementverify](https://crossly.net/docs/ref-getvaultmarketvaluationstatementverify). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
