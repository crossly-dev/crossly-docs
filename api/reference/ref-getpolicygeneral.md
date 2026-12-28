<!-- Synced from https://crossly.net/docs/ref-getpolicygeneral.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Settings that fit no policy kind: vacation mode (schedule, scope, message, auto-actions).

> Read this page on crossly.net: **[crossly.net/docs/ref-getpolicygeneral](https://crossly.net/docs/ref-getpolicygeneral)**, the always-current version.

## Settings that fit no policy kind: vacation mode (schedule, scope, message, auto-actions).

**`GET https://crossly.net/api/v1/policies/general`** — Settings that fit no policy kind: vacation mode (schedule, scope, message, auto-actions).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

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
curl -X GET "https://crossly.net/api/v1/policies/general" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/policies/general', {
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
    "https://crossly.net/api/v1/policies/general",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/policies/general", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/policies/general');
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

uri = URI('https://crossly.net/api/v1/policies/general')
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
    .uri(URI.create("https://crossly.net/api/v1/policies/general"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getpolicygeneral](https://crossly.net/docs/ref-getpolicygeneral). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
