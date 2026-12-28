<!-- Synced from https://crossly.net/docs/ref-createeventpolicydecisionconfirm.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Confirm a review decision from a webhook, order poller or app relay (canConfirm true): the event runs again with the seller confirmed, so a review rule runs the strongest allowed non-review action for that cell, once. Returns the decision itself (detail.confirmedAction says what ran; no new decision is written). Prefer POST /api/v1/detected-events/events/{id}/confirm, which takes the same id. 409 when the decision was already confirmed or is not confirmable (email review decisions are confirmed on their review card).

> Read this page on crossly.net: **[crossly.net/docs/ref-createeventpolicydecisionconfirm](https://crossly.net/docs/ref-createeventpolicydecisionconfirm)**, the always-current version.

## Confirm a review decision from a webhook, order poller or app relay (canConfirm true): the event runs again with the seller confirmed, so a review rule runs the strongest allowed non-review action for that cell, once. Returns the decision itself (detail.confirmedAction says what ran; no new decision is written). Prefer POST /api/v1/detected-events/events/{id}/confirm, which takes the same id. 409 when the decision was already confirmed or is not confirmable (email review decisions are confirmed on their review card).

**`POST https://crossly.net/api/v1/event-policies/decisions/{id}/confirm`** — Confirm a review decision from a webhook, order poller or app relay (canConfirm true): the event runs again with the seller confirmed, so a review rule runs the strongest allowed non-review action for that cell, once. Returns the decision itself (detail.confirmedAction says what ran; no new decision is written). Prefer POST /api/v1/detected-events/events/{id}/confirm, which takes the same id. 409 when the decision was already confirmed or is not confirmable (email review decisions are confirmed on their review card).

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
| `data.decision` | object | yes |  |
| `data.decision.id` | string | yes |  |
| `data.decision.source` | string | yes | One of: `email` \| `manual` \| `webhook` \| `poller` \| `app_relay`. |
| `data.decision.sourceRef` | string | no |  |
| `data.decision.platform` | string | yes |  |
| `data.decision.externalId` | string | no |  |
| `data.decision.platformListingId` | string | no |  |
| `data.decision.listingId` | string | no |  |
| `data.decision.event` | string | yes | One of: `message` \| `sale` \| `refunded` \| `offer` \| `order_cancelled` \| `return_opened` \| `label_ready` \| `shipped` \| `delivered` \| `payout_sent` \| `listing_ended`. |
| `data.decision.ownership` | string | yes | One of: `imported` \| `crossly` \| `other_tool` \| `app_managed` \| `untracked`. |
| `data.decision.action` | string | yes | One of: `ignore` \| `record` \| `notify` \| `review` \| `mark_ended` \| `import` \| `record_and_delist` \| `import_and_record` \| `mark_ended_and_delist` \| `apply` \| `apply_and_restock`. |
| `data.decision.requestedAction` | string | yes | One of: `ignore` \| `record` \| `notify` \| `review` \| `mark_ended` \| `import` \| `record_and_delist` \| `import_and_record` \| `mark_ended_and_delist` \| `apply` \| `apply_and_restock`. |
| `data.decision.scope` | string | yes | One of: `default` \| `platform` \| `app` \| `global`. |
| `data.decision.ruleId` | string | no |  |
| `data.decision.outcome` | string | yes | One of: `skipped` \| `failed` \| `done` \| `review`. |
| `data.decision.detail` | object | yes |  |
| `data.decision.title` | string | no | The item's name for the feed: its listing's title, else the title the event carried (detail.title), else null. |
| `data.decision.canConfirm` | boolean | yes | A non-email 'review' decision the seller can still confirm (POST /api/event-policies/decisions/:id/confirm). |
| `data.decision.createdAt` | string | yes |  |

```json
{
  "data": {
    "decision": {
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
curl -X POST "https://crossly.net/api/v1/event-policies/decisions/{id}/confirm" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/event-policies/decisions/{id}/confirm', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/event-policies/decisions/{id}/confirm",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/event-policies/decisions/{id}/confirm", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/event-policies/decisions/{id}/confirm');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/event-policies/decisions/{id}/confirm')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/event-policies/decisions/{id}/confirm"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createeventpolicydecisionconfirm](https://crossly.net/docs/ref-createeventpolicydecisionconfirm). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
