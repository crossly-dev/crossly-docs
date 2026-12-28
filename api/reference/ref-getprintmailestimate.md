<!-- Synced from https://crossly.net/docs/ref-getprintmailestimate.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Estimate a printed lookbook send: pieces × the seller's own per-piece price, per format the account's provider prints.

> Read this page on crossly.net: **[crossly.net/docs/ref-getprintmailestimate](https://crossly.net/docs/ref-getprintmailestimate)**, the always-current version.

## Estimate a printed lookbook send: pieces × the seller's own per-piece price, per format the account's provider prints.

**`GET https://crossly.net/api/v1/print-mail/estimate`** — Estimate a printed lookbook send: pieces × the seller's own per-piece price, per format the account's provider prints.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `lookbookId` | query | string | yes |  |
| `count` | query | number | yes |  |
| `credentialId` | query | string | no |  |
| `format` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.lookbookId` | string | yes |  |
| `data.pieces` | number | yes |  |
| `data.credential` | object | no |  |
| `data.credential.id` | string | yes |  |
| `data.credential.mode` | string | yes |  |
| `data.credential.label` | string | yes |  |
| `data.credential.provider` | string | yes |  |
| `data.credential.providerLabel` | string | yes |  |
| `data.estimates` | GetPrintMailEstimateResponseDataEstimates[] | yes | One per format the account's provider prints (or the one asked for). |
| `data.estimates.pieces` | number | yes |  |
| `data.estimates.perPieceCents` | number | no |  |
| `data.estimates.totalCents` | number | no |  |
| `data.estimates.basis` | string | yes |  |
| `data.estimates.providerQuote` | boolean | yes |  |
| `data.estimates.formatId` | string | yes |  |
| `data.estimates.formatLabel` | string | yes |  |
| `data.basis` | string | yes | Why the numbers are estimates, in one line. |

```json
{
  "data": {
    "lookbookId": "string",
    "pieces": 0,
    "credential": {
      "id": "string",
      "mode": "string",
      "label": "string",
      "provider": "string",
      "providerLabel": "string"
    },
    "estimates": [
      {
        "pieces": 0,
        "perPieceCents": 0,
        "totalCents": 0,
        "basis": "string",
        "providerQuote": true,
        "formatId": "string",
        "formatLabel": "string"
      }
    ],
    "basis": "string"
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
curl -X GET "https://crossly.net/api/v1/print-mail/estimate?lookbookId=<lookbookId>&count=<count>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/print-mail/estimate?lookbookId=<lookbookId>&count=<count>', {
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
    "https://crossly.net/api/v1/print-mail/estimate?lookbookId=<lookbookId>&count=<count>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/print-mail/estimate?lookbookId=<lookbookId>&count=<count>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/print-mail/estimate?lookbookId=<lookbookId>&count=<count>');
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

uri = URI('https://crossly.net/api/v1/print-mail/estimate?lookbookId=<lookbookId>&count=<count>')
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
    .uri(URI.create("https://crossly.net/api/v1/print-mail/estimate?lookbookId=<lookbookId>&count=<count>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getprintmailestimate](https://crossly.net/docs/ref-getprintmailestimate). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
