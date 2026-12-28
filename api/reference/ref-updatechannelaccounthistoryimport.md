<!-- Synced from https://crossly.net/docs/ref-updatechannelaccounthistoryimport.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Set one platform account's order-history import window (how far back its past sales and active listings import). Runs the one-time backfill now when the account has not had it yet.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatechannelaccounthistoryimport](https://crossly.net/docs/ref-updatechannelaccounthistoryimport)**, the always-current version.

## Set one platform account's order-history import window (how far back its past sales and active listings import). Runs the one-time backfill now when the account has not had it yet.

**`PUT https://crossly.net/api/v1/channel-accounts/{accountId}/history-import`** — Set one platform account's order-history import window (how far back its past sales and active listings import). Runs the one-time backfill now when the account has not had it yet.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `accountId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `days` | integer | yes | null = All time (no limit); 0 = None; a positive integer = days. |

```json
{
  "days": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `backfill` | object | no |  |
| `backfill.pendingAccounts` | number | yes |  |
| `backfill.ledgerFired` | boolean | yes |  |
| `backfill.listingsFired` | boolean | yes |  |
| `backfill.messagesFired` | boolean | no |  |
| `accountId` | string | yes |  |
| `track` | string | yes | One of: `cookie` \| `api`. |
| `platform` | string | yes |  |
| `accountSlot` | number | yes |  |
| `label` | string | no |  |
| `days` | number | no | The effective window: null = All time (or never chosen, see `chosen`), 0 = None, N = the last N days. |
| `chosen` | boolean | yes | false = never chosen for this account (and no legacy global value): nothing imports until the seller picks. |
| `source` | string | yes | One of: `account` \| `user_default` \| `inherited` \| `unset`. |
| `setAt` | string | no | When the account's own choice was saved; null = it has none (source is the fallback or unset). |
| `backfillPending` | boolean | yes | True while this account's one-time backfill has not run: saving a window now runs it. |

```json
{
  "backfill": {
    "pendingAccounts": 0,
    "ledgerFired": true,
    "listingsFired": true,
    "messagesFired": true
  },
  "accountId": "string",
  "track": "cookie",
  "platform": "string",
  "accountSlot": 0,
  "label": "string",
  "days": 0,
  "chosen": true,
  "source": "account",
  "setAt": "string",
  "backfillPending": true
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
curl -X PUT "https://crossly.net/api/v1/channel-accounts/{accountId}/history-import" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"days":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/channel-accounts/{accountId}/history-import', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"days":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/channel-accounts/{accountId}/history-import",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"days": 0},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/channel-accounts/{accountId}/history-import", strings.NewReader(`{"days":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/channel-accounts/{accountId}/history-import');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"days":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/channel-accounts/{accountId}/history-import')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"days":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/channel-accounts/{accountId}/history-import"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"days\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatechannelaccounthistoryimport](https://crossly.net/docs/ref-updatechannelaccounthistoryimport). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
