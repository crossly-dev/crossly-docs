<!-- Synced from https://crossly.net/docs/ref-createdetectedeventsimulate.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Run one event through the rules without acting: the winning rule, rules it shadowed, the trace, the guards that held actions back and the plan per target with how it would run (direct / relay / ask / skip). event needs only kind; every axis left out takes its default. rules = an unsaved draft list.

> Read this page on crossly.net: **[crossly.net/docs/ref-createdetectedeventsimulate](https://crossly.net/docs/ref-createdetectedeventsimulate)**, the always-current version.

## Run one event through the rules without acting: the winning rule, rules it shadowed, the trace, the guards that held actions back and the plan per target with how it would run (direct / relay / ask / skip). event needs only kind; every axis left out takes its default. rules = an unsaved draft list.

**`POST https://crossly.net/api/v1/detected-events/simulate`** — Run one event through the rules without acting: the winning rule, rules it shadowed, the trace, the guards that held actions back and the plan per target with how it would run (direct / relay / ask / skip). event needs only kind; every axis left out takes its default. rules = an unsaved draft list.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `event` | object | yes |  |
| `rules` | object[] | no |  |

```json
{
  "event": {},
  "rules": [
    {}
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.resolution` | object | yes |  |
| `data.resolution.matched` | CreateDetectedEventSimulateResponseDataResolutionMatched[] | yes |  |
| `data.resolution.winnerId` | string | no |  |
| `data.resolution.shadowed` | CreateDetectedEventSimulateResponseDataResolutionShadowed[] | yes |  |
| `data.resolution.trace` | CreateDetectedEventSimulateResponseDataResolutionTrace[] | yes |  |
| `data.guards` | object | yes |  |
| `data.guards.actions` | object[] | yes |  |
| `data.guards.notes` | ListDetectedEventEventsItemGuards[] | yes |  |
| `data.plan` | ListDetectedEventEventsItemPlan[] | yes |  |
| `data.plan.action` | string | yes | One of: `ignore` \| `share` \| `relist` \| `cancel_order` \| `notify` \| `ask` \| `record_sale` \| `void_sale` \| `record_event` \| `link_to_item` \| `unlink_item` \| `import_as_item` \| `create_stub` \| `attach_history_only` \| `decrement_stock` \| `restore_stock` \| `set_stock` \| `oversell_alert` \| `sync_sibling_qty` \| `delist_siblings` \| `end_siblings` \| `relist_siblings` \| `update_siblings` \| `end_this_listing` \| `apply_remote_change` \| `revert_remote_change` \| `mark_ended` \| `record_platform_change` \| `apply_order_event` \| `accept_cancel_request` \| `decline_cancel_request` \| `mark_shipped` \| `mark_delivered` \| `record_refund` \| `restock_on_return` \| `track_with_crossly` \| `accept_offer` \| `decline_offer` \| `counter_offer` \| `send_offer_to_likers` \| `reply` \| `auto_reply_vacation` \| `leave_feedback` \| `await_confirmation` \| `fire_automation` \| `outbound_webhook` \| `confirm_job` \| `log_only`. |
| `data.plan.target` | string | yes |  |
| `data.plan.targetLabel` | string | yes |  |
| `data.plan.verb` | string | no | One of: `relist` \| `delist` \| `update` \| `ask` \| `end` \| `sync_qty` \| `leave`. |
| `data.plan.mode` | string | no | One of: `direct` \| `ask` \| `relay` \| `skip`. |
| `data.plan.subRuleIndex` | number | no |  |

```json
{
  "data": {
    "resolution": {
      "matched": [
        {
          "ruleId": "string",
          "branch": "then",
          "actions": [
            {}
          ]
        }
      ],
      "winnerId": "string",
      "shadowed": [
        {
          "ruleId": "string",
          "by": "string"
        }
      ],
      "trace": [
        {
          "ruleId": "string",
          "outcome": "then"
        }
      ]
    },
    "guards": {
      "actions": [
        {}
      ],
      "notes": [
        {
          "guard": "backfill",
          "message": "string",
          "held": [
            "ignore"
          ],
          "loosen": "allowWeakEvidence"
        }
      ]
    },
    "plan": [
      {
        "action": "ignore",
        "target": "string",
        "targetLabel": "string",
        "verb": "relist",
        "mode": "direct",
        "subRuleIndex": 0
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
curl -X POST "https://crossly.net/api/v1/detected-events/simulate" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"event":{},"rules":[{}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/simulate', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"event":{},"rules":[{}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/detected-events/simulate",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"event": {}, "rules": [{}]},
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
	"strings"
)

func main() {
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/detected-events/simulate", strings.NewReader(`{"event":{},"rules":[{}]}`))
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
	req.Header.Set("Content-Type", "application/json")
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/simulate');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"event":{},"rules":[{}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/detected-events/simulate')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"event":{},"rules":[{}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/simulate"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"event\":{},\"rules\":[{}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createdetectedeventsimulate](https://crossly.net/docs/ref-createdetectedeventsimulate). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
