<!-- Synced from https://crossly.net/docs/ref-listwebhookevents.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# List every webhook event you can subscribe to: id, group (family), label, description, and whether a workflow can start on it.

> Read this page on crossly.net: **[crossly.net/docs/ref-listwebhookevents](https://crossly.net/docs/ref-listwebhookevents)**, the always-current version.

## List every webhook event you can subscribe to: id, group (family), label, description, and whether a workflow can start on it.

**`GET https://crossly.net/api/v1/webhooks/events`** — List every webhook event you can subscribe to: id, group (family), label, description, and whether a workflow can start on it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWebhookEventsItem[] | yes | The rows. |
| `data.id` | string | yes | One of: `sale.detected` \| `order.created` \| `order.address_available` \| `order.shipped` \| `order.delivered` \| `order.cancelled` \| `refund.issued` \| `order.refunded` \| `return.requested` \| `return.resolved` \| `listing.sold` \| `order.returned` \| `order.disputed` \| `order.dispute_closed` \| `order.ship_by_soon` \| `order.ship_by_overdue` \| `tracking.updated` \| `payout.sent` \| `payout.released` \| `payout.failed` \| `feedback.received` \| `listing.created` \| `listing.price_changed` \| `listing.delisted` \| `listing.linked` \| `listing.unlinked` \| `listing.updated` \| `listing.delist_requested` \| `listing.update_requested` \| `listing.relist_requested` \| `listing.command_expired` \| `order.tracking_requested` \| `order.cancel_requested` \| `order.refund_requested` \| `order.message_requested` \| `command.expired` \| `command.cancelled` \| `listing.published` \| `listing.publish_failed` \| `listing.price_dropped` \| `listing.delisted_externally` \| `listing.drift_detected` \| `listing.found_untracked` \| `listing.liked` \| `listing.commented` \| `listing.watcher_added` \| `listing.app_unlinked` \| `bulk_batch.completed` \| `inventory.created` \| `inventory.quantity_changed`. |
| `data.group` | string | yes | The picker group: the event family in the ONE event catalog (shared/events/catalog.ts). One of: `Listings` \| `Account` \| `Sales` \| `Offers` \| `Messages` \| `Wholesale` \| `Ads` \| `Branding` \| `Market` \| `Inventory` \| `World` \| `Builders` \| `System`. |
| `data.trigger` | boolean | yes | A workflow can start on it too (`on.<id>`): the trigger side of the same catalog row. |
| `data.label` | string | yes |  |
| `data.description` | string | yes |  |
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
      "id": "sale.detected",
      "group": "Listings",
      "trigger": true,
      "label": "string",
      "description": "string"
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
curl -X GET "https://crossly.net/api/v1/webhooks/events" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/webhooks/events', {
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
    "https://crossly.net/api/v1/webhooks/events",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/webhooks/events", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/webhooks/events');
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

uri = URI('https://crossly.net/api/v1/webhooks/events')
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
    .uri(URI.create("https://crossly.net/api/v1/webhooks/events"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listwebhookevents](https://crossly.net/docs/ref-listwebhookevents). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
