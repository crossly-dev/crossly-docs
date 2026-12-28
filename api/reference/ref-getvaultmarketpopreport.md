<!-- Synced from https://crossly.net/docs/ref-getvaultmarketpopreport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Grading population report for one market (`bookKey`): focus (on a graded market: its grade, pop = copies graded at exactly that grade, higher = copies graded better by the same grader, total, asOf and source), graders (each grader ladder for the card, best grade first, from one report: the newest, the population feed over a hand entry on the same date), provider.connected, and status (ok, not_synced, no_report or no_source) with explain, which says in plain words what is missing. source is provider (the population feed) or ops (entered by Crossly from the grader published report). Counts only, never a price.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketpopreport](https://crossly.net/docs/ref-getvaultmarketpopreport)**, the always-current version.

## Grading population report for one market (`bookKey`): focus (on a graded market: its grade, pop = copies graded at exactly that grade, higher = copies graded better by the same grader, total, asOf and source), graders (each grader ladder for the card, best grade first, from one report: the newest, the population feed over a hand entry on the same date), provider.connected, and status (ok, not_synced, no_report or no_source) with explain, which says in plain words what is missing. source is provider (the population feed) or ops (entered by Crossly from the grader published report). Counts only, never a price.

**`GET https://crossly.net/api/v1/vault-markets/pop-reports`** — Grading population report for one market (`bookKey`): focus (on a graded market: its grade, pop = copies graded at exactly that grade, higher = copies graded better by the same grader, total, asOf and source), graders (each grader ladder for the card, best grade first, from one report: the newest, the population feed over a hand entry on the same date), provider.connected, and status (ok, not_synced, no_report or no_source) with explain, which says in plain words what is missing. source is provider (the population feed) or ops (entered by Crossly from the grader published report). Counts only, never a price.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `bookKey` | query | string | yes | variantId:condition:gradeKey, grade "-" when ungraded. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bookKey` | string | yes |  |
| `variantId` | string | yes |  |
| `gradeKey` | string | no | The page's grade, or null on a raw (ungraded) market. |
| `focus` | object | no |  |
| `focus.graderSlug` | string | yes |  |
| `focus.graderName` | string | yes |  |
| `focus.gradeKey` | string | yes |  |
| `focus.grade` | string | yes |  |
| `focus.pop` | number | yes | Copies at exactly this grade (0 when the report lists none). |
| `focus.higher` | number | yes | Copies at a better grade from the same grader. |
| `focus.total` | number | yes | Every copy the grader has graded of this card. |
| `focus.asOf` | string | yes |  |
| `focus.source` | string | yes | One of: `provider` \| `ops`. |
| `graders` | GetVaultMarketPopReportResponseGraders[] | yes |  |
| `graders.graderSlug` | string | yes |  |
| `graders.graderName` | string | yes |  |
| `graders.source` | string | yes | One of: `provider` \| `ops`. |
| `graders.asOf` | string | yes | The report's own date, YYYY-MM-DD. |
| `graders.updatedAt` | string | no | When Crossly last wrote it (ISO), or null. |
| `graders.total` | number | yes |  |
| `graders.grades` | object[] | yes |  |
| `provider` | object | yes |  |
| `provider.connected` | boolean | yes |  |
| `status` | string | yes | One of: `ok` \| `not_synced` \| `no_report` \| `no_source`. |
| `explain` | string | no | What is missing, in plain words; null when status is ok. |

```json
{
  "bookKey": "string",
  "variantId": "string",
  "gradeKey": "string",
  "focus": {
    "graderSlug": "string",
    "graderName": "string",
    "gradeKey": "string",
    "grade": "string",
    "pop": 0,
    "higher": 0,
    "total": 0,
    "asOf": "string",
    "source": "provider"
  },
  "graders": [
    {
      "graderSlug": "string",
      "graderName": "string",
      "source": "provider",
      "asOf": "string",
      "updatedAt": "string",
      "total": 0,
      "grades": [
        {}
      ]
    }
  ],
  "provider": {
    "connected": true
  },
  "status": "ok",
  "explain": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/pop-reports?bookKey=<bookKey>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/pop-reports?bookKey=<bookKey>', {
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
    "https://crossly.net/api/v1/vault-markets/pop-reports?bookKey=<bookKey>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/pop-reports?bookKey=<bookKey>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/pop-reports?bookKey=<bookKey>');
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

uri = URI('https://crossly.net/api/v1/vault-markets/pop-reports?bookKey=<bookKey>')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/pop-reports?bookKey=<bookKey>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketpopreport](https://crossly.net/docs/ref-getvaultmarketpopreport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
