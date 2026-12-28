<!-- Synced from https://crossly.net/docs/ref-getvaultmarketgradingsignal.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# For a raw book key: the marks of the same item's graded keys, the spread over raw, grading cost per grader, the margin tier grading lifts it to, your raw vault units it pays to grade, and where to act.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketgradingsignal](https://crossly.net/docs/ref-getvaultmarketgradingsignal)**, the always-current version.

## For a raw book key: the marks of the same item's graded keys, the spread over raw, grading cost per grader, the margin tier grading lifts it to, your raw vault units it pays to grade, and where to act.

**`GET https://crossly.net/api/v1/vault-markets/grading-signal`** — For a raw book key: the marks of the same item's graded keys, the spread over raw, grading cost per grader, the margin tier grading lifts it to, your raw vault units it pays to grade, and where to act.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bookKey` | string | yes |  |
| `rawMarkCents` | number | no |  |
| `rawMarkQuality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `graded` | GetVaultMarketGradingSignalResponseGraded[] | yes |  |
| `graded.bookKey` | string | yes |  |
| `graders` | GetVaultMarketGradingSignalResponseGraders[] | yes |  |
| `graders.graderSlug` | string | yes |  |
| `graders.graderName` | string | yes |  |
| `graders.costCents` | number | no |  |
| `graders.via` | string | no | One of: `single` \| `run`. |
| `graders.runId` | string | no |  |
| `graders.breakEvenGradeKey` | string | no |  |
| `graders.worthIt` | boolean | no |  |
| `worthIt` | boolean | yes |  |
| `rawTier` | string | yes | One of: `thin` \| `closed` \| `standard` \| `deep`. |
| `myUnits` | string[] | yes | Units of yours it pays to grade (none when no grade pays). |
| `myRawUnits` | number | yes |  |
| `cta` | object | no |  |
| `cta.action` | string | yes |  |
| `cta.label` | string | yes |  |
| `cta.href` | string | yes |  |
| `cta.graderSlug` | string | yes |  |
| `cta.runId` | string | no |  |

```json
{
  "bookKey": "string",
  "rawMarkCents": 0,
  "rawMarkQuality": "none",
  "graded": [
    {
      "bookKey": "string"
    }
  ],
  "graders": [
    {
      "graderSlug": "string",
      "graderName": "string",
      "costCents": 0,
      "via": "single",
      "runId": "string",
      "breakEvenGradeKey": "string",
      "worthIt": true
    }
  ],
  "worthIt": true,
  "rawTier": "thin",
  "myUnits": [
    "string"
  ],
  "myRawUnits": 0,
  "cta": {
    "action": "string",
    "label": "string",
    "href": "string",
    "graderSlug": "string",
    "runId": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/grading-signal" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/grading-signal', {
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
    "https://crossly.net/api/v1/vault-markets/grading-signal",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/grading-signal", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/grading-signal');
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

uri = URI('https://crossly.net/api/v1/vault-markets/grading-signal')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/grading-signal"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketgradingsignal](https://crossly.net/docs/ref-getvaultmarketgradingsignal). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
