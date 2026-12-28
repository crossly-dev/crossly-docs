<!-- Synced from https://crossly.net/docs/ref-getgradingworth.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Worth grading? Raw value vs what each grade is worth at each grader, against the cost. Never predicts the grade.

> Read this page on crossly.net: **[crossly.net/docs/ref-getgradingworth](https://crossly.net/docs/ref-getgradingworth)**, the always-current version.

## Worth grading? Raw value vs what each grade is worth at each grader, against the cost. Never predicts the grade.

**`GET https://crossly.net/api/v1/grading/worth/{inventoryItemId}`** — Worth grading? Raw value vs what each grade is worth at each grader, against the cost. Never predicts the grade.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `inventoryItemId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `worth` | object | yes |  |
| `worth.inventoryItemId` | string | yes |  |
| `worth.title` | string | yes |  |
| `worth.matched` | boolean | yes | No catalog match = no market values; the seller still sees costs. |
| `worth.graders` | GetGradingWorthResponseWorthGraders[] | yes |  |
| `worth.graders.rawCents` | number | no |  |
| `worth.graders.costCents` | number | yes |  |
| `worth.graders.outcomes` | object[] | yes |  |
| `worth.graders.breakEvenGradeKey` | string | no |  |
| `worth.graders.graderSlug` | string | yes |  |
| `worth.graders.graderName` | string | yes |  |
| `worth.graders.via` | string | yes | One of: `single` \| `run`. |
| `worth.graders.runId` | string | no |  |

```json
{
  "worth": {
    "inventoryItemId": "string",
    "title": "string",
    "matched": true,
    "graders": [
      {
        "rawCents": 0,
        "costCents": 0,
        "outcomes": [
          {}
        ],
        "breakEvenGradeKey": "string",
        "graderSlug": "string",
        "graderName": "string",
        "via": "single",
        "runId": "string"
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/grading/worth/{inventoryItemId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/grading/worth/{inventoryItemId}', {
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
    "https://crossly.net/api/v1/grading/worth/{inventoryItemId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/grading/worth/{inventoryItemId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/grading/worth/{inventoryItemId}');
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

uri = URI('https://crossly.net/api/v1/grading/worth/{inventoryItemId}')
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
    .uri(URI.create("https://crossly.net/api/v1/grading/worth/{inventoryItemId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getgradingworth](https://crossly.net/docs/ref-getgradingworth). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
