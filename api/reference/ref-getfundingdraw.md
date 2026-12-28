<!-- Synced from https://crossly.net/docs/ref-getfundingdraw.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One draw: amount, use, supplier, stage and its timeline (requested → approved → disbursed → spent → repaid).

> Read this page on crossly.net: **[crossly.net/docs/ref-getfundingdraw](https://crossly.net/docs/ref-getfundingdraw)**, the always-current version.

## One draw: amount, use, supplier, stage and its timeline (requested → approved → disbursed → spent → repaid).

**`GET https://crossly.net/api/v1/funding/draws/{id}`** — One draw: amount, use, supplier, stage and its timeline (requested → approved → disbursed → spent → repaid).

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
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.purpose` | string | yes |  |
| `data.channel` | string | yes |  |
| `data.amountCents` | number | yes |  |
| `data.aprBps` | number | yes |  |
| `data.estFeeCents` | number | yes |  |
| `data.dueAt` | string | no |  |
| `data.supplierName` | string | no |  |
| `data.invoiceRef` | string | no |  |
| `data.invoiceUrl` | string | no |  |
| `data.invoiceFile` | object | no |  |
| `data.invoiceFile.id` | string | yes |  |
| `data.invoiceFile.fileName` | string | yes |  |
| `data.invoiceFile.contentType` | string | yes |  |
| `data.invoiceFile.sizeBytes` | number | yes |  |
| `data.paymentRef` | string | no |  |
| `data.status` | string | yes |  |
| `data.reversedCents` | number | yes |  |
| `data.stage` | string | yes |  |
| `data.stageLabel` | string | yes |  |
| `data.use` | string | no |  |
| `data.counterpartyUserId` | string | no |  |
| `data.requestedByUserId` | string | no |  |
| `data.forMemberUserId` | string | no |  |
| `data.note` | string | no |  |
| `data.spentCents` | number | yes |  |
| `data.timeline` | ListFundingDrawsItemTimeline[] | yes |  |
| `data.timeline.stage` | string | yes | One of: `requested` \| `approved` \| `rejected` \| `reversed` \| `disbursed` \| `spent` \| `repaid`. |
| `data.timeline.label` | string | yes |  |
| `data.timeline.at` | string | no |  |
| `data.timeline.state` | string | yes | One of: `skipped` \| `upcoming` \| `current` \| `done`. |
| `data.createdAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "purpose": "string",
    "channel": "string",
    "amountCents": 0,
    "aprBps": 0,
    "estFeeCents": 0,
    "dueAt": "string",
    "supplierName": "string",
    "invoiceRef": "string",
    "invoiceUrl": "string",
    "invoiceFile": {
      "id": "string",
      "fileName": "string",
      "contentType": "string",
      "sizeBytes": 0
    },
    "paymentRef": "string",
    "status": "string",
    "reversedCents": 0,
    "stage": "string",
    "stageLabel": "string",
    "use": "string",
    "counterpartyUserId": "string",
    "requestedByUserId": "string",
    "forMemberUserId": "string",
    "note": "string",
    "spentCents": 0,
    "timeline": [
      {
        "stage": "requested",
        "label": "string",
        "at": "string",
        "state": "skipped"
      }
    ],
    "createdAt": "string"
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
curl -X GET "https://crossly.net/api/v1/funding/draws/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/funding/draws/{id}', {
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
    "https://crossly.net/api/v1/funding/draws/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/funding/draws/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/funding/draws/{id}');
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

uri = URI('https://crossly.net/api/v1/funding/draws/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/funding/draws/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getfundingdraw](https://crossly.net/docs/ref-getfundingdraw). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
