<!-- Synced from https://crossly.net/docs/ref-listgradingsubmissions.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your cards out for grading (runs and Direct), newest first. active=1 keeps only the ones still in flight.

> Read this page on crossly.net: **[crossly.net/docs/ref-listgradingsubmissions](https://crossly.net/docs/ref-listgradingsubmissions)**, the always-current version.

## Your cards out for grading (runs and Direct), newest first. active=1 keeps only the ones still in flight.

**`GET https://crossly.net/api/v1/grading/submissions`** — Your cards out for grading (runs and Direct), newest first. active=1 keeps only the ones still in flight.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `active` | query | string | no | Only cards that have not finished. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListGradingSubmissionsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.mode` | string | yes | One of: `direct` \| `order` \| `run`. |
| `data.orderId` | string | no | The grading order (submission through Crossly) this card is in. |
| `data.runId` | string | no |  |
| `data.runCutoffAt` | string | no |  |
| `data.runStatus` | string | no |  |
| `data.graderSlug` | string | yes |  |
| `data.graderName` | string | yes |  |
| `data.tierSlug` | string | no |  |
| `data.inventoryItemId` | string | no |  |
| `data.title` | string | yes |  |
| `data.declaredValueCents` | number | yes |  |
| `data.prescreen` | boolean | yes |  |
| `data.status` | string | yes | One of: `graded` \| `refunded` \| `received` \| `released` \| `reserved` \| `charged` \| `shipped_to_hub` \| `prescreen_failed` \| `at_grader` \| `returning` \| `returned` \| `vaulted`. |
| `data.missMode` | string | yes |  |
| `data.returnMode` | string | yes |  |
| `data.chargedCents` | number | yes |  |
| `data.refundedCents` | number | yes |  |
| `data.inboundLabelUrl` | string | no |  |
| `data.inboundTracking` | string | no |  |
| `data.returnTracking` | string | no |  |
| `data.prescreenNote` | string | no |  |
| `data.grading` | object | no |  |
| `data.grading.graderSlug` | string | yes |  |
| `data.grading.grade` | string | yes | As the grader writes it: '10', '9.8', 'MS-65'. |
| `data.grading.qualifier` | string | no |  |
| `data.grading.sealGrade` | string | no | Second axis on a `dual` scale — WATA's seal grade. |
| `data.grading.certNumber` | string | no |  |
| `data.grading.gradeKey` | string | yes | Derived. Never assign by hand — call `gradeKey()`. |
| `data.grading.verifiedAt` | string | no |  |
| `data.certVerified` | boolean | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "id": "string",
      "mode": "direct",
      "orderId": "string",
      "runId": "string",
      "runCutoffAt": "string",
      "runStatus": "string",
      "graderSlug": "string",
      "graderName": "string",
      "tierSlug": "string",
      "inventoryItemId": "string",
      "title": "string",
      "declaredValueCents": 0,
      "prescreen": true,
      "status": "graded",
      "missMode": "string",
      "returnMode": "string",
      "chargedCents": 0,
      "refundedCents": 0,
      "inboundLabelUrl": "string",
      "inboundTracking": "string",
      "returnTracking": "string",
      "prescreenNote": "string",
      "grading": {
        "graderSlug": "string",
        "grade": "string",
        "qualifier": "string",
        "sealGrade": "string",
        "certNumber": "string",
        "gradeKey": "string",
        "verifiedAt": "string"
      },
      "certVerified": true,
      "createdAt": "string",
      "updatedAt": "string"
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/grading/submissions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/grading/submissions', {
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
    "https://crossly.net/api/v1/grading/submissions",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/grading/submissions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/grading/submissions');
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

uri = URI('https://crossly.net/api/v1/grading/submissions')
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
    .uri(URI.create("https://crossly.net/api/v1/grading/submissions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listgradingsubmissions](https://crossly.net/docs/ref-listgradingsubmissions). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
