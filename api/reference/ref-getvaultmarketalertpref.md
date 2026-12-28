<!-- Synced from https://crossly.net/docs/ref-getvaultmarketalertpref.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your vault alert settings: every kind (price, fill, margin_call, adl, p2p_loan, auction, market_open, receipt_token, set_goal, follow, account), every channel (push, telegram, terminal, email, webhook) with whether it is set up, the full on/off grid, the locked switches (a critical kind always pushes) and quiet hours.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketalertpref](https://crossly.net/docs/ref-getvaultmarketalertpref)**, the always-current version.

## Your vault alert settings: every kind (price, fill, margin_call, adl, p2p_loan, auction, market_open, receipt_token, set_goal, follow, account), every channel (push, telegram, terminal, email, webhook) with whether it is set up, the full on/off grid, the locked switches (a critical kind always pushes) and quiet hours.

**`GET https://crossly.net/api/v1/vault-markets/alert-prefs`** — Your vault alert settings: every kind (price, fill, margin_call, adl, p2p_loan, auction, market_open, receipt_token, set_goal, follow, account), every channel (push, telegram, terminal, email, webhook) with whether it is set up, the full on/off grid, the locked switches (a critical kind always pushes) and quiet hours.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `kinds` | GetVaultMarketAlertPrefResponseKinds[] | yes |  |
| `kinds.key` | string | yes | One of: `fill` \| `account` \| `price` \| `follow` \| `auction` \| `prediction` \| `option_expiry` \| `margin_call` \| `adl` \| `p2p_loan` \| `market_open` \| `receipt_token` \| `set_goal` \| `share_offering` \| `share_vote` \| `option_settlement` \| `prediction_odds`. |
| `kinds.label` | string | yes |  |
| `kinds.hint` | string | yes |  |
| `kinds.critical` | boolean | yes |  |
| `kinds.nudge` | boolean | yes |  |
| `channels` | GetVaultMarketAlertPrefResponseChannels[] | yes |  |
| `channels.key` | string | yes | One of: `email` \| `push` \| `webhook` \| `telegram` \| `terminal`. |
| `channels.label` | string | yes |  |
| `channels.hint` | string | yes |  |
| `channels.ready` | boolean | yes |  |
| `channels.note` | string | no |  |
| `matrix` | object | yes |  |
| `matrix.fill` | object | yes |  |
| `matrix.fill.email` | boolean | yes |  |
| `matrix.fill.push` | boolean | yes |  |
| `matrix.fill.webhook` | boolean | yes |  |
| `matrix.fill.telegram` | boolean | yes |  |
| `matrix.fill.terminal` | boolean | yes |  |
| `matrix.account` | object | yes |  |
| `matrix.account.email` | boolean | yes |  |
| `matrix.account.push` | boolean | yes |  |
| `matrix.account.webhook` | boolean | yes |  |
| `matrix.account.telegram` | boolean | yes |  |
| `matrix.account.terminal` | boolean | yes |  |
| `matrix.price` | object | yes |  |
| `matrix.price.email` | boolean | yes |  |
| `matrix.price.push` | boolean | yes |  |
| `matrix.price.webhook` | boolean | yes |  |
| `matrix.price.telegram` | boolean | yes |  |
| `matrix.price.terminal` | boolean | yes |  |
| `matrix.follow` | object | yes |  |
| `matrix.follow.email` | boolean | yes |  |
| `matrix.follow.push` | boolean | yes |  |
| `matrix.follow.webhook` | boolean | yes |  |
| `matrix.follow.telegram` | boolean | yes |  |
| `matrix.follow.terminal` | boolean | yes |  |
| `matrix.auction` | object | yes |  |
| `matrix.auction.email` | boolean | yes |  |
| `matrix.auction.push` | boolean | yes |  |
| `matrix.auction.webhook` | boolean | yes |  |
| `matrix.auction.telegram` | boolean | yes |  |
| `matrix.auction.terminal` | boolean | yes |  |
| `matrix.prediction` | object | yes |  |
| `matrix.prediction.email` | boolean | yes |  |
| `matrix.prediction.push` | boolean | yes |  |
| `matrix.prediction.webhook` | boolean | yes |  |
| `matrix.prediction.telegram` | boolean | yes |  |
| `matrix.prediction.terminal` | boolean | yes |  |
| `matrix.option_expiry` | object | yes |  |
| `matrix.option_expiry.email` | boolean | yes |  |
| `matrix.option_expiry.push` | boolean | yes |  |
| `matrix.option_expiry.webhook` | boolean | yes |  |
| `matrix.option_expiry.telegram` | boolean | yes |  |
| `matrix.option_expiry.terminal` | boolean | yes |  |
| `matrix.margin_call` | object | yes |  |
| `matrix.margin_call.email` | boolean | yes |  |
| `matrix.margin_call.push` | boolean | yes |  |
| `matrix.margin_call.webhook` | boolean | yes |  |
| `matrix.margin_call.telegram` | boolean | yes |  |
| `matrix.margin_call.terminal` | boolean | yes |  |
| `matrix.adl` | object | yes |  |
| `matrix.adl.email` | boolean | yes |  |
| `matrix.adl.push` | boolean | yes |  |
| `matrix.adl.webhook` | boolean | yes |  |
| `matrix.adl.telegram` | boolean | yes |  |
| `matrix.adl.terminal` | boolean | yes |  |
| `matrix.p2p_loan` | object | yes |  |
| `matrix.p2p_loan.email` | boolean | yes |  |
| `matrix.p2p_loan.push` | boolean | yes |  |
| `matrix.p2p_loan.webhook` | boolean | yes |  |
| `matrix.p2p_loan.telegram` | boolean | yes |  |
| `matrix.p2p_loan.terminal` | boolean | yes |  |
| `matrix.market_open` | object | yes |  |
| `matrix.market_open.email` | boolean | yes |  |
| `matrix.market_open.push` | boolean | yes |  |
| `matrix.market_open.webhook` | boolean | yes |  |
| `matrix.market_open.telegram` | boolean | yes |  |
| `matrix.market_open.terminal` | boolean | yes |  |
| `matrix.receipt_token` | object | yes |  |
| `matrix.receipt_token.email` | boolean | yes |  |
| `matrix.receipt_token.push` | boolean | yes |  |
| `matrix.receipt_token.webhook` | boolean | yes |  |
| `matrix.receipt_token.telegram` | boolean | yes |  |
| `matrix.receipt_token.terminal` | boolean | yes |  |
| `matrix.set_goal` | object | yes |  |
| `matrix.set_goal.email` | boolean | yes |  |
| `matrix.set_goal.push` | boolean | yes |  |
| `matrix.set_goal.webhook` | boolean | yes |  |
| `matrix.set_goal.telegram` | boolean | yes |  |
| `matrix.set_goal.terminal` | boolean | yes |  |
| `matrix.share_offering` | object | yes |  |
| `matrix.share_offering.email` | boolean | yes |  |
| `matrix.share_offering.push` | boolean | yes |  |
| `matrix.share_offering.webhook` | boolean | yes |  |
| `matrix.share_offering.telegram` | boolean | yes |  |
| `matrix.share_offering.terminal` | boolean | yes |  |
| `matrix.share_vote` | object | yes |  |
| `matrix.share_vote.email` | boolean | yes |  |
| `matrix.share_vote.push` | boolean | yes |  |
| `matrix.share_vote.webhook` | boolean | yes |  |
| `matrix.share_vote.telegram` | boolean | yes |  |
| `matrix.share_vote.terminal` | boolean | yes |  |
| `matrix.option_settlement` | object | yes |  |
| `matrix.option_settlement.email` | boolean | yes |  |
| `matrix.option_settlement.push` | boolean | yes |  |
| `matrix.option_settlement.webhook` | boolean | yes |  |
| `matrix.option_settlement.telegram` | boolean | yes |  |
| `matrix.option_settlement.terminal` | boolean | yes |  |
| `matrix.prediction_odds` | object | yes |  |
| `matrix.prediction_odds.email` | boolean | yes |  |
| `matrix.prediction_odds.push` | boolean | yes |  |
| `matrix.prediction_odds.webhook` | boolean | yes |  |
| `matrix.prediction_odds.telegram` | boolean | yes |  |
| `matrix.prediction_odds.terminal` | boolean | yes |  |
| `locked` | GetVaultMarketAlertPrefResponseLocked[] | yes | Switches that cannot be turned off: a critical kind's push. |
| `locked.kind` | string | yes | One of: `fill` \| `account` \| `price` \| `follow` \| `auction` \| `prediction` \| `option_expiry` \| `margin_call` \| `adl` \| `p2p_loan` \| `market_open` \| `receipt_token` \| `set_goal` \| `share_offering` \| `share_vote` \| `option_settlement` \| `prediction_odds`. |
| `locked.channel` | string | yes |  |
| `quietHours` | object | no |  |
| `quietHours.start` | string | yes |  |
| `quietHours.end` | string | yes |  |
| `quietHours.tz` | string | yes |  |
| `quietNow` | boolean | yes |  |
| `telegram` | object | yes |  |
| `telegram.linked` | boolean | yes |  |
| `telegram.on` | boolean | yes |  |
| `pushCapPerDay` | number | yes |  |
| `emailDigestHourUtc` | number | yes |  |
| `webhookEvent` | string | yes |  |

```json
{
  "kinds": [
    {
      "key": "fill",
      "label": "string",
      "hint": "string",
      "critical": true,
      "nudge": true
    }
  ],
  "channels": [
    {
      "key": "email",
      "label": "string",
      "hint": "string",
      "ready": true,
      "note": "string"
    }
  ],
  "matrix": {
    "fill": {
      "email": true,
      "push": true,
      "webhook": true,
      "telegram": true,
      "terminal": true
    },
    "account": {
      "email": true,
      "push": true,
      "webhook": true,
      "telegram": true,
      "terminal": true
    },
    "price": {
      "email": true,
      "push": true,
      "webhook": true,
      "telegram": true,
      "terminal": true
    },
    "follow": {
      "email": true,
      "push": true,
      "webhook": true,
      "telegram": true,
      "terminal": true
    },
    "auction": {
      "email": true,
      "push": true,
      "webhook": true,
      "telegram": true,
      "terminal": true
    },
    "prediction": {
      "email": true,
      "push": true,
      "webhook": true,
      "telegram": true,
      "terminal": true
    },
    "option_expiry": {
      "email": true,
      "push": true,
      "webhook": true,
      "telegram": true,
      "terminal": true
    },
    "margin_call": {
      "email": true,
      "push": true,
      "webhook": true,
      "telegram": true,
      "terminal": true
    },
    "adl": {
      "email": true,
      "push": true,
      "webhook": true,
      "telegram": true,
      "terminal": true
    },
    "p2p_loan": {
      "email": true,
      "push": true,
      "webhook": true,
      "telegram": true,
      "terminal": true
    },
    "market_open": {
      "email": true,
      "push": true,
      "webhook": true,
      "telegram": true,
      "terminal": true
    },
    "receipt_token": {
      "email": true,
      "push": true,
      "webhook": true,
      "telegram": true,
      "terminal": true
    },
    "set_goal": {
      "email": true,
      "push": true,
      "webhook": true,
      "telegram": true,
      "terminal": true
    },
    "share_offering": {
      "email": true,
      "push": true,
      "webhook": true,
      "telegram": true,
      "terminal": true
    },
    "share_vote": {
      "email": true,
      "push": true,
      "webhook": true,
      "telegram": true,
      "terminal": true
    },
    "option_settlement": {
      "email": true,
      "push": true,
      "webhook": true,
      "telegram": true,
      "terminal": true
    },
    "prediction_odds": {
      "email": true,
      "push": true,
      "webhook": true,
      "telegram": true,
      "terminal": true
    }
  },
  "locked": [
    {
      "kind": "fill",
      "channel": "string"
    }
  ],
  "quietHours": {
    "start": "string",
    "end": "string",
    "tz": "string"
  },
  "quietNow": true,
  "telegram": {
    "linked": true,
    "on": true
  },
  "pushCapPerDay": 0,
  "emailDigestHourUtc": 0,
  "webhookEvent": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/alert-prefs" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/alert-prefs', {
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
    "https://crossly.net/api/v1/vault-markets/alert-prefs",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/alert-prefs", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/alert-prefs');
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

uri = URI('https://crossly.net/api/v1/vault-markets/alert-prefs')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/alert-prefs"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketalertpref](https://crossly.net/docs/ref-getvaultmarketalertpref). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
