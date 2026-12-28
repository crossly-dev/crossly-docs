<!-- Synced from https://crossly.net/docs/ref-listeventpolicydecisions.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The decision log, newest first: for each detected event, what the rule or default asked for, what was done (after capability fallback and the email confidence ceiling), the rule that decided it, and the outcome (done / skipped / failed / review). Cursor-paged; filter by event, ownership, platform or outcome (outcome=review: still waiting for the seller). Kept 90 days.

> Read this page on crossly.net: **[crossly.net/docs/ref-listeventpolicydecisions](https://crossly.net/docs/ref-listeventpolicydecisions)**, the always-current version.

## The decision log, newest first: for each detected event, what the rule or default asked for, what was done (after capability fallback and the email confidence ceiling), the rule that decided it, and the outcome (done / skipped / failed / review). Cursor-paged; filter by event, ownership, platform or outcome (outcome=review: still waiting for the seller). Kept 90 days.

**`GET https://crossly.net/api/v1/event-policies/decisions`** — The decision log, newest first: for each detected event, what the rule or default asked for, what was done (after capability fallback and the email confidence ceiling), the rule that decided it, and the outcome (done / skipped / failed / review). Cursor-paged; filter by event, ownership, platform or outcome (outcome=review: still waiting for the seller). Kept 90 days.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `cursor` | query | string | no |  |
| `limit` | query | integer | no |  |
| `event` | query | string | no |  |
| `ownership` | query | string | no |  |
| `platform` | query | string | no |  |
| `outcome` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListEventPolicyDecisionsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.source` | string | yes | One of: `email` \| `manual` \| `webhook` \| `poller` \| `app_relay`. |
| `data.sourceRef` | string | no |  |
| `data.platform` | string | yes |  |
| `data.externalId` | string | no |  |
| `data.platformListingId` | string | no |  |
| `data.listingId` | string | no |  |
| `data.event` | string | yes | One of: `message` \| `sale` \| `refunded` \| `offer` \| `order_cancelled` \| `return_opened` \| `label_ready` \| `shipped` \| `delivered` \| `payout_sent` \| `listing_ended`. |
| `data.ownership` | string | yes | One of: `imported` \| `crossly` \| `other_tool` \| `app_managed` \| `untracked`. |
| `data.action` | string | yes | One of: `ignore` \| `record` \| `notify` \| `review` \| `mark_ended` \| `import` \| `record_and_delist` \| `import_and_record` \| `mark_ended_and_delist` \| `apply` \| `apply_and_restock`. |
| `data.requestedAction` | string | yes | One of: `ignore` \| `record` \| `notify` \| `review` \| `mark_ended` \| `import` \| `record_and_delist` \| `import_and_record` \| `mark_ended_and_delist` \| `apply` \| `apply_and_restock`. |
| `data.scope` | string | yes | One of: `default` \| `platform` \| `app` \| `global`. |
| `data.ruleId` | string | no |  |
| `data.outcome` | string | yes | One of: `skipped` \| `failed` \| `done` \| `review`. |
| `data.detail` | object | yes |  |
| `data.title` | string | no | The item's name for the feed: its listing's title, else the title the event carried (detail.title), else null. |
| `data.canConfirm` | boolean | yes | A non-email 'review' decision the seller can still confirm (POST /api/event-policies/decisions/:id/confirm). |
| `data.createdAt` | string | yes |  |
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
      "source": "email",
      "sourceRef": "string",
      "platform": "string",
      "externalId": "string",
      "platformListingId": "string",
      "listingId": "string",
      "event": "message",
      "ownership": "imported",
      "action": "ignore",
      "requestedAction": "ignore",
      "scope": "default",
      "ruleId": "string",
      "outcome": "skipped",
      "detail": {},
      "title": "string",
      "canConfirm": true,
      "createdAt": "string"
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
curl -X GET "https://crossly.net/api/v1/event-policies/decisions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/event-policies/decisions', {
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
    "https://crossly.net/api/v1/event-policies/decisions",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/event-policies/decisions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/event-policies/decisions');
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

uri = URI('https://crossly.net/api/v1/event-policies/decisions')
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
    .uri(URI.create("https://crossly.net/api/v1/event-policies/decisions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listeventpolicydecisions](https://crossly.net/docs/ref-listeventpolicydecisions). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
