<!-- Synced from https://crossly.net/docs/ref-getanalyticautomation.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Automation impact: runs, touches, attributed orders and net profit, offers accepted and cost per workflow.

> Read this page on crossly.net: **[crossly.net/docs/ref-getanalyticautomation](https://crossly.net/docs/ref-getanalyticautomation)**, the always-current version.

## Automation impact: runs, touches, attributed orders and net profit, offers accepted and cost per workflow.

**`GET https://crossly.net/api/v1/analytics/automation`** — Automation impact: runs, touches, attributed orders and net profit, offers accepted and cost per workflow.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `window` | object | yes |  |
| `window.from` | string | yes | ISO instants. |
| `window.to` | string | yes |  |
| `window.attributionWindowDays` | number | yes |  |
| `workflows` | GetAnalyticAutomationByWorkflowIdResponseWorkflow[] | yes | Every workflow with activity in the window, plus every non-archived workflow; best earners first. |
| `workflows.workflowId` | string | yes |  |
| `workflows.name` | string | yes |  |
| `workflows.active` | boolean | yes |  |
| `workflows.templateId` | string | no | The template the workflow was made from, when it was. |
| `workflows.archived` | boolean | yes |  |
| `workflows.runs` | number | yes | Live runs started in the window. |
| `workflows.touches` | number | yes | Side effects on listings in the window. |
| `workflows.touchesByAction` | object | yes |  |
| `workflows.touchesByAction.share` | number | no |  |
| `workflows.touchesByAction.relist` | number | no |  |
| `workflows.touchesByAction.bump` | number | no |  |
| `workflows.touchesByAction.price_change` | number | no |  |
| `workflows.touchesByAction.offer_sent` | number | no |  |
| `workflows.touchesByAction.offer_accepted` | number | no |  |
| `workflows.touchesByAction.offer_countered` | number | no |  |
| `workflows.touchesByAction.crosspost` | number | no |  |
| `workflows.touchesByAction.boost` | number | no |  |
| `workflows.attributedOrders` | number | yes | Completed sales credited to this workflow. |
| `workflows.directOrders` | number | yes | Of those, the ones whose winning touch was an accepted offer. |
| `workflows.attributedRevenueCents` | number | yes |  |
| `workflows.attributedNetProfitCents` | number | yes |  |
| `workflows.offersAccepted` | number | yes | Offers this workflow accepted in the window. |
| `workflows.cost` | object | yes |  |
| `workflows.cost.adSpendCents` | number | yes | Boost fees on the attributed sales of listings this workflow boosted (rate × sale price), cents. |
| `workflows.cost.credits` | number | no | Crossly credits the workflow spent. Null: workflow runs are not metered in credits today. |
| `totals` | object | yes |  |
| `totals.runs` | number | yes | Live runs started in the window. |
| `totals.touches` | number | yes | Side effects on listings in the window. |
| `totals.touchesByAction` | object | yes |  |
| `totals.touchesByAction.share` | number | no |  |
| `totals.touchesByAction.relist` | number | no |  |
| `totals.touchesByAction.bump` | number | no |  |
| `totals.touchesByAction.price_change` | number | no |  |
| `totals.touchesByAction.offer_sent` | number | no |  |
| `totals.touchesByAction.offer_accepted` | number | no |  |
| `totals.touchesByAction.offer_countered` | number | no |  |
| `totals.touchesByAction.crosspost` | number | no |  |
| `totals.touchesByAction.boost` | number | no |  |
| `totals.attributedOrders` | number | yes | Completed sales credited to this workflow. |
| `totals.directOrders` | number | yes | Of those, the ones whose winning touch was an accepted offer. |
| `totals.attributedRevenueCents` | number | yes |  |
| `totals.attributedNetProfitCents` | number | yes |  |
| `totals.offersAccepted` | number | yes | Offers this workflow accepted in the window. |
| `totals.cost` | object | yes |  |
| `totals.cost.adSpendCents` | number | yes | Boost fees on the attributed sales of listings this workflow boosted (rate × sale price), cents. |
| `totals.cost.credits` | number | no | Crossly credits the workflow spent. Null: workflow runs are not metered in credits today. |

```json
{
  "window": {
    "from": "string",
    "to": "string",
    "attributionWindowDays": 0
  },
  "workflows": [
    {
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
    }
  ],
  "totals": {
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
curl -X GET "https://crossly.net/api/v1/analytics/automation" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/automation', {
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
    "https://crossly.net/api/v1/analytics/automation",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/automation", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/automation');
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

uri = URI('https://crossly.net/api/v1/analytics/automation')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/automation"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getanalyticautomation](https://crossly.net/docs/ref-getanalyticautomation). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
