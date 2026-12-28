<!-- Synced from https://crossly.net/docs/ref-updatepolicygeneral.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Save vacation mode: on now or scheduled, everywhere or chosen accounts, message, auto-actions.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatepolicygeneral](https://crossly.net/docs/ref-updatepolicygeneral)**, the always-current version.

## Save vacation mode: on now or scheduled, everywhere or chosen accounts, message, auto-actions.

**`PUT https://crossly.net/api/v1/policies/general`** — Save vacation mode: on now or scheduled, everywhere or chosen accounts, message, auto-actions.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `vacation` | object | yes |  |
| `vacation.enabled` | boolean | yes |  |
| `vacation.message` | string | no |  |
| `vacation.startsAt` | string | no |  |
| `vacation.endsAt` | string | no |  |
| `vacation.scope` | string | no | One of: `all` \| `accounts`. |
| `vacation.accounts` | GetPolicyGeneralResponseVacationAccounts[] | no |  |
| `vacation.accounts.platform` | string | yes |  |
| `vacation.accounts.accountSlot` | number | yes |  |
| `vacation.actions` | object | no |  |
| `vacation.actions.closeShop` | boolean | no |  |
| `vacation.actions.pauseAutomations` | boolean | no |  |
| `vacation.actions.autoReply` | boolean | no |  |
| `vacation.actions.pushToMarketplaces` | boolean | no |  |

```json
{
  "vacation": {
    "enabled": true,
    "message": "string",
    "startsAt": "string",
    "endsAt": "string",
    "scope": "all",
    "accounts": [
      {
        "platform": "string",
        "accountSlot": 0
      }
    ],
    "actions": {
      "closeShop": true,
      "pauseAutomations": true,
      "autoReply": true,
      "pushToMarketplaces": true
    }
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `vacation` | object | yes |  |
| `vacation.enabled` | boolean | yes |  |
| `vacation.message` | string | no |  |
| `vacation.startsAt` | string | no | Scheduled start; null = from when it was turned on. |
| `vacation.endsAt` | string | no |  |
| `vacation.startedAt` | string | no |  |
| `vacation.scope` | string | yes | One of: `all` \| `accounts`. |
| `vacation.accounts` | GetPolicyGeneralResponseVacationAccounts[] | yes | scope 'accounts': the accounts vacation reaches. |
| `vacation.accounts.platform` | string | yes |  |
| `vacation.accounts.accountSlot` | number | yes |  |
| `vacation.actions` | object | yes |  |
| `vacation.actions.closeShop` | boolean | yes | Close the Crossly shop: checkout refuses new orders and the store shows the message. |
| `vacation.actions.pauseAutomations` | boolean | yes | Pause scheduled automations while away. |
| `vacation.actions.autoReply` | boolean | yes | Reply to new buyer messages with the vacation message. |
| `vacation.actions.pushToMarketplaces` | boolean | yes | Turn on each marketplace's own vacation / away mode. |
| `vacation.scheduled` | boolean | yes |  |
| `platforms` | object | yes |  |

```json
{
  "vacation": {
    "enabled": true,
    "message": "string",
    "startsAt": "string",
    "endsAt": "string",
    "startedAt": "string",
    "scope": "all",
    "accounts": [
      {
        "platform": "string",
        "accountSlot": 0
      }
    ],
    "actions": {
      "closeShop": true,
      "pauseAutomations": true,
      "autoReply": true,
      "pushToMarketplaces": true
    },
    "scheduled": true
  },
  "platforms": {}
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
curl -X PUT "https://crossly.net/api/v1/policies/general" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"vacation":{"enabled":true,"message":"string","startsAt":"string","endsAt":"string","scope":"all","accounts":[{"platform":"string","accountSlot":0}],"actions":{"closeShop":true,"pauseAutomations":true,"autoReply":true,"pushToMarketplaces":true}}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/policies/general', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"vacation":{"enabled":true,"message":"string","startsAt":"string","endsAt":"string","scope":"all","accounts":[{"platform":"string","accountSlot":0}],"actions":{"closeShop":true,"pauseAutomations":true,"autoReply":true,"pushToMarketplaces":true}}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/policies/general",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"vacation": {"enabled": True, "message": "string", "startsAt": "string", "endsAt": "string", "scope": "all", "accounts": [{"platform": "string", "accountSlot": 0}], "actions": {"closeShop": True, "pauseAutomations": True, "autoReply": True, "pushToMarketplaces": True}}},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/policies/general", strings.NewReader(`{"vacation":{"enabled":true,"message":"string","startsAt":"string","endsAt":"string","scope":"all","accounts":[{"platform":"string","accountSlot":0}],"actions":{"closeShop":true,"pauseAutomations":true,"autoReply":true,"pushToMarketplaces":true}}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/policies/general');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"vacation":{"enabled":true,"message":"string","startsAt":"string","endsAt":"string","scope":"all","accounts":[{"platform":"string","accountSlot":0}],"actions":{"closeShop":true,"pauseAutomations":true,"autoReply":true,"pushToMarketplaces":true}}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/policies/general')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"vacation":{"enabled":true,"message":"string","startsAt":"string","endsAt":"string","scope":"all","accounts":[{"platform":"string","accountSlot":0}],"actions":{"closeShop":true,"pauseAutomations":true,"autoReply":true,"pushToMarketplaces":true}}}'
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
    .uri(URI.create("https://crossly.net/api/v1/policies/general"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"vacation\":{\"enabled\":true,\"message\":\"string\",\"startsAt\":\"string\",\"endsAt\":\"string\",\"scope\":\"all\",\"accounts\":[{\"platform\":\"string\",\"accountSlot\":0}],\"actions\":{\"closeShop\":true,\"pauseAutomations\":true,\"autoReply\":true,\"pushToMarketplaces\":true}}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatepolicygeneral](https://crossly.net/docs/ref-updatepolicygeneral). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
