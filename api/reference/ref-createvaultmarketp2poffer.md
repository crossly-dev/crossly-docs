<!-- Synced from https://crossly.net/docs/ref-createvaultmarketp2poffer.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Offer to lend: `principalCents` per loan at `aprBps` a year against an item (`bookKey`) or one unit (`vaultItemId`), for up to `maxLoans` loans, lasting `expiresInDays` (default 90). Nothing is held: the custodian pays from your own account when a borrower takes it. Needs a verified ID, an active account and the current lending terms.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketp2poffer](https://crossly.net/docs/ref-createvaultmarketp2poffer)**, the always-current version.

## Offer to lend: `principalCents` per loan at `aprBps` a year against an item (`bookKey`) or one unit (`vaultItemId`), for up to `maxLoans` loans, lasting `expiresInDays` (default 90). Nothing is held: the custodian pays from your own account when a borrower takes it. Needs a verified ID, an active account and the current lending terms.

**`POST https://crossly.net/api/v1/vault-markets/p2p/offers`** — Offer to lend: `principalCents` per loan at `aprBps` a year against an item (`bookKey`) or one unit (`vaultItemId`), for up to `maxLoans` loans, lasting `expiresInDays` (default 90). Nothing is held: the custodian pays from your own account when a borrower takes it. Needs a verified ID, an active account and the current lending terms.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `principalCents` | number | yes |  |
| `aprBps` | number | yes |  |
| `bookKey` | string | no | Lend against any unit of this item (book key: variantId:condition:gradeKey)… |
| `vaultItemId` | string | no | …or against this one unit. Exactly one of the two. |
| `maxLoans` | number | no |  |
| `expiresInDays` | number | no |  |
| `note` | string | no |  |

```json
{
  "principalCents": 0,
  "aprBps": 0,
  "bookKey": "string",
  "vaultItemId": "string",
  "maxLoans": 0,
  "expiresInDays": 0,
  "note": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | no |  |
| `label` | string | no |  |
| `imageUrl` | string | no |  |
| `id` | string | yes |  |
| `bookKey` | string | no |  |
| `vaultItemId` | string | no |  |
| `kind` | string | yes | One of: `item` \| `unit`. |
| `principalCents` | number | yes |  |
| `aprBps` | number | yes |  |
| `dailyInterestCents` | number | yes |  |
| `maxLoans` | number | yes |  |
| `loansTaken` | number | yes |  |
| `loansLeft` | number | yes |  |
| `status` | string | yes |  |
| `closeReason` | string | no |  |
| `note` | string | no |  |
| `expiresAt` | string | no |  |
| `createdAt` | string | yes |  |
| `mine` | boolean | yes |  |

```json
{
  "name": "string",
  "label": "string",
  "imageUrl": "string",
  "id": "string",
  "bookKey": "string",
  "vaultItemId": "string",
  "kind": "item",
  "principalCents": 0,
  "aprBps": 0,
  "dailyInterestCents": 0,
  "maxLoans": 0,
  "loansTaken": 0,
  "loansLeft": 0,
  "status": "string",
  "closeReason": "string",
  "note": "string",
  "expiresAt": "string",
  "createdAt": "string",
  "mine": true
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
curl -X POST "https://crossly.net/api/v1/vault-markets/p2p/offers" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"principalCents":0,"aprBps":0,"bookKey":"string","vaultItemId":"string","maxLoans":0,"expiresInDays":0,"note":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/p2p/offers', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"principalCents":0,"aprBps":0,"bookKey":"string","vaultItemId":"string","maxLoans":0,"expiresInDays":0,"note":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/p2p/offers",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"principalCents": 0, "aprBps": 0, "bookKey": "string", "vaultItemId": "string", "maxLoans": 0, "expiresInDays": 0, "note": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/p2p/offers", strings.NewReader(`{"principalCents":0,"aprBps":0,"bookKey":"string","vaultItemId":"string","maxLoans":0,"expiresInDays":0,"note":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/p2p/offers');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"principalCents":0,"aprBps":0,"bookKey":"string","vaultItemId":"string","maxLoans":0,"expiresInDays":0,"note":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/p2p/offers')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"principalCents":0,"aprBps":0,"bookKey":"string","vaultItemId":"string","maxLoans":0,"expiresInDays":0,"note":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/p2p/offers"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"principalCents\":0,\"aprBps\":0,\"bookKey\":\"string\",\"vaultItemId\":\"string\",\"maxLoans\":0,\"expiresInDays\":0,\"note\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketp2poffer](https://crossly.net/docs/ref-createvaultmarketp2poffer). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
