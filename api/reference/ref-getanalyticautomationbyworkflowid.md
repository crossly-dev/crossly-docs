<!-- Synced from https://crossly.net/docs/ref-getanalyticautomationbyworkflowid.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One workflow's automation impact with a daily series.

> Read this page on crossly.net: **[crossly.net/docs/ref-getanalyticautomationbyworkflowid](https://crossly.net/docs/ref-getanalyticautomationbyworkflowid)**, the always-current version.

## One workflow's automation impact with a daily series.

**`GET https://crossly.net/api/v1/analytics/automation/{workflowId}`** — One workflow's automation impact with a daily series.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `workflowId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `window` | object | yes |  |
| `window.from` | string | yes | ISO instants. |
| `window.to` | string | yes |  |
| `window.attributionWindowDays` | number | yes |  |
| `workflow` | object | yes |  |
| `workflow.workflowId` | string | yes |  |
| `workflow.name` | string | yes |  |
| `workflow.active` | boolean | yes |  |
| `workflow.templateId` | string | no | The template the workflow was made from, when it was. |
| `workflow.archived` | boolean | yes |  |
| `workflow.runs` | number | yes | Live runs started in the window. |
| `workflow.touches` | number | yes | Side effects on listings in the window. |
| `workflow.touchesByAction` | object | yes |  |
| `workflow.touchesByAction.share` | number | no |  |
| `workflow.touchesByAction.relist` | number | no |  |
| `workflow.touchesByAction.bump` | number | no |  |
| `workflow.touchesByAction.price_change` | number | no |  |
| `workflow.touchesByAction.offer_sent` | number | no |  |
| `workflow.touchesByAction.offer_accepted` | number | no |  |
| `workflow.touchesByAction.offer_countered` | number | no |  |
| `workflow.touchesByAction.crosspost` | number | no |  |
| `workflow.touchesByAction.boost` | number | no |  |
| `workflow.attributedOrders` | number | yes | Completed sales credited to this workflow. |
| `workflow.directOrders` | number | yes | Of those, the ones whose winning touch was an accepted offer. |
| `workflow.attributedRevenueCents` | number | yes |  |
| `workflow.attributedNetProfitCents` | number | yes |  |
| `workflow.offersAccepted` | number | yes | Offers this workflow accepted in the window. |
| `workflow.cost` | object | yes |  |
| `workflow.cost.adSpendCents` | number | yes | Boost fees on the attributed sales of listings this workflow boosted (rate × sale price), cents. |
| `workflow.cost.credits` | number | no | Crossly credits the workflow spent. Null: workflow runs are not metered in credits today. |
| `series` | GetAnalyticAutomationByWorkflowIdResponseSeries[] | yes |  |
| `series.date` | string | yes | YYYY-MM-DD (UTC). |
| `series.runs` | number | yes |  |
| `series.touches` | number | yes |  |
| `series.attributedOrders` | number | yes |  |
| `series.attributedRevenueCents` | number | yes |  |
| `series.attributedNetProfitCents` | number | yes |  |
| `series.offersAccepted` | number | yes |  |

```json
{
  "window": {
    "from": "string",
    "to": "string",
    "attributionWindowDays": 0
  },
  "workflow": {
    "workflowId": "string",
    "name": "string",
    "active": true,
    "templateId": "string",
    "archived": true,
    "runs": 0,
    "touches": 0,
    "touchesByAction": {
      "share": 0,
      "relist": 0,
      "bump": 0,
      "price_change": 0,
      "offer_sent": 0,
      "offer_accepted": 0,
      "offer_countered": 0,
      "crosspost": 0,
      "boost": 0
    },
    "attributedOrders": 0,
    "directOrders": 0,
    "attributedRevenueCents": 0,
    "attributedNetProfitCents": 0,
    "offersAccepted": 0,
    "cost": {
      "adSpendCents": 0,
      "credits": 0
    }
  },
  "series": [
    {
      "date": "string",
      "runs": 0,
      "touches": 0,
      "attributedOrders": 0,
      "attributedRevenueCents": 0,
      "attributedNetProfitCents": 0,
      "offersAccepted": 0
    }
  ]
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
curl -X GET "https://crossly.net/api/v1/analytics/automation/{workflowId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/automation/{workflowId}', {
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
    "https://crossly.net/api/v1/analytics/automation/{workflowId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/automation/{workflowId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/automation/{workflowId}');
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

uri = URI('https://crossly.net/api/v1/analytics/automation/{workflowId}')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/automation/{workflowId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getanalyticautomationbyworkflowid](https://crossly.net/docs/ref-getanalyticautomationbyworkflowid). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
