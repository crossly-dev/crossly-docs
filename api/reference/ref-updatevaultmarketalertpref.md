<!-- Synced from https://crossly.net/docs/ref-updatevaultmarketalertpref.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change vault alert settings: `matrix` ({ kind: { channel: true|false } }, merged onto what is set), `quietHours` ({ start: "HH:MM", end: "HH:MM", tz } or null to clear) and `telegram` (the Telegram master switch). Locked switches are ignored. Returns the new settings.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatevaultmarketalertpref](https://crossly.net/docs/ref-updatevaultmarketalertpref)**, the always-current version.

## Change vault alert settings: `matrix` ({ kind: { channel: true|false } }, merged onto what is set), `quietHours` ({ start: "HH:MM", end: "HH:MM", tz } or null to clear) and `telegram` (the Telegram master switch). Locked switches are ignored. Returns the new settings.

**`PUT https://crossly.net/api/v1/vault-markets/alert-prefs`** — Change vault alert settings: `matrix` ({ kind: { channel: true|false } }, merged onto what is set), `quietHours` ({ start: "HH:MM", end: "HH:MM", tz } or null to clear) and `telegram` (the Telegram master switch). Locked switches are ignored. Returns the new settings.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/vault-markets/alert-prefs`.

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
curl -X PUT "https://crossly.net/api/v1/vault-markets/alert-prefs" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/alert-prefs', {
  method: 'PUT',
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
    "PUT",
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/vault-markets/alert-prefs", nil)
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
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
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
req = Net::HTTP::Put.new(uri)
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
    .method("PUT", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatevaultmarketalertpref](https://crossly.net/docs/ref-updatevaultmarketalertpref). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
