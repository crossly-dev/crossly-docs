<!-- Synced from https://crossly.net/docs/ref-updatebooktaxprofile.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Update your tax profile: time zone, filing status, state, set-aside and rate assumptions (basis points), accounting method, business name, EIN and address. Fields left out are unchanged.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatebooktaxprofile](https://crossly.net/docs/ref-updatebooktaxprofile)**, the always-current version.

## Update your tax profile: time zone, filing status, state, set-aside and rate assumptions (basis points), accounting method, business name, EIN and address. Fields left out are unchanged.

**`PUT https://crossly.net/api/v1/books/tax-profile`** — Update your tax profile: time zone, filing status, state, set-aside and rate assumptions (basis points), accounting method, business name, EIN and address. Fields left out are unchanged.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `timezone` | string | no |  |
| `filingStatus` | string | no | One of: `single` \| `married_joint` \| `married_separate` \| `head_of_household`. |
| `state` | string | no |  |
| `setAsideRateBps` | integer | no |  |
| `federalRateBps` | integer | no |  |
| `stateRateBps` | integer | no |  |
| `accountingMethod` | string | no | One of: `cash` \| `accrual`. |
| `businessName` | string | no |  |
| `ein` | string | no |  |
| `address` | string | no |  |

```json
{
  "timezone": "string",
  "filingStatus": "single",
  "state": "string",
  "setAsideRateBps": 0,
  "federalRateBps": 0,
  "stateRateBps": 0,
  "accountingMethod": "cash",
  "businessName": "string",
  "ein": "string",
  "address": "string"
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/books/tax-profile`.

```json
{
  "data": {
    "exists": true,
    "timezone": "string",
    "filingStatus": "string",
    "state": "string",
    "setAsideRateBps": 0,
    "federalRateBps": 0,
    "stateRateBps": 0,
    "accountingMethod": "string",
    "businessName": "string",
    "ein": "string",
    "address": "string",
    "updatedAt": "string"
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
curl -X PUT "https://crossly.net/api/v1/books/tax-profile" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"timezone":"string","filingStatus":"single","state":"string","setAsideRateBps":0,"federalRateBps":0,"stateRateBps":0,"accountingMethod":"cash","businessName":"string","ein":"string","address":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/books/tax-profile', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"timezone":"string","filingStatus":"single","state":"string","setAsideRateBps":0,"federalRateBps":0,"stateRateBps":0,"accountingMethod":"cash","businessName":"string","ein":"string","address":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/books/tax-profile",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"timezone": "string", "filingStatus": "single", "state": "string", "setAsideRateBps": 0, "federalRateBps": 0, "stateRateBps": 0, "accountingMethod": "cash", "businessName": "string", "ein": "string", "address": "string"},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/books/tax-profile", strings.NewReader(`{"timezone":"string","filingStatus":"single","state":"string","setAsideRateBps":0,"federalRateBps":0,"stateRateBps":0,"accountingMethod":"cash","businessName":"string","ein":"string","address":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/books/tax-profile');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"timezone":"string","filingStatus":"single","state":"string","setAsideRateBps":0,"federalRateBps":0,"stateRateBps":0,"accountingMethod":"cash","businessName":"string","ein":"string","address":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/books/tax-profile')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"timezone":"string","filingStatus":"single","state":"string","setAsideRateBps":0,"federalRateBps":0,"stateRateBps":0,"accountingMethod":"cash","businessName":"string","ein":"string","address":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/books/tax-profile"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"timezone\":\"string\",\"filingStatus\":\"single\",\"state\":\"string\",\"setAsideRateBps\":0,\"federalRateBps\":0,\"stateRateBps\":0,\"accountingMethod\":\"cash\",\"businessName\":\"string\",\"ein\":\"string\",\"address\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatebooktaxprofile](https://crossly.net/docs/ref-updatebooktaxprofile). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
