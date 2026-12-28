<!-- Synced from https://crossly.net/docs/ref-getvaultmarketoracle.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Crossly as an oracle publisher (needs CROSSLY_ORACLE_PUBLISHER_KEY + CROSSLY_ORACLE_NETWORK): the network (pyth or switchboard), the ed25519 key every value is signed with, each published index feed with its latest attempt, and 24 h counts of published, skipped and failed. Only built-in indexes priced from A/B marks are published; Crossly never reads its own feed back.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketoracle](https://crossly.net/docs/ref-getvaultmarketoracle)**, the always-current version.

## Crossly as an oracle publisher (needs CROSSLY_ORACLE_PUBLISHER_KEY + CROSSLY_ORACLE_NETWORK): the network (pyth or switchboard), the ed25519 key every value is signed with, each published index feed with its latest attempt, and 24 h counts of published, skipped and failed. Only built-in indexes priced from A/B marks are published; Crossly never reads its own feed back.

**`GET https://crossly.net/api/v1/vault-markets/oracle`** — Crossly as an oracle publisher (needs CROSSLY_ORACLE_PUBLISHER_KEY + CROSSLY_ORACLE_NETWORK): the network (pyth or switchboard), the ed25519 key every value is signed with, each published index feed with its latest attempt, and 24 h counts of published, skipped and failed. Only built-in indexes priced from A/B marks are published; Crossly never reads its own feed back.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | string | yes |  |
| `notReadBack` | string | yes |  |
| `open` | boolean | yes |  |
| `missing` | string[] | yes |  |
| `problem` | string | no |  |
| `network` | string | no | One of: `pyth` \| `switchboard`. |
| `pythMode` | string | no | One of: `agent` \| `relayer`. |
| `signer` | string | no |  |
| `everySec` | number | yes |  |
| `version` | string | yes |  |
| `rules` | object | yes |  |
| `rules.minCoverageBps` | number | yes |  |
| `rules.minKeys` | number | yes |  |
| `rules.maxStaleSec` | number | yes |  |
| `rules.maxConfBps` | number | yes |  |
| `feeds` | GetVaultMarketOracleResponseFeeds[] | yes |  |
| `feeds.id` | string | yes |  |
| `feeds.indexSlug` | string | yes |  |
| `feeds.network` | string | yes | One of: `pyth` \| `switchboard`. |
| `feeds.feedId` | string | yes |  |
| `feeds.exponent` | number | yes |  |
| `feeds.status` | string | yes | One of: `active` \| `paused`. |
| `feeds.latest` | object | no |  |
| `feeds.latest.status` | string | yes |  |
| `feeds.latest.reason` | string | no |  |
| `feeds.latest.reasonText` | string | no |  |
| `feeds.latest.level` | number | no |  |
| `feeds.latest.confidenceBps` | number | no |  |
| `feeds.latest.stalenessSec` | number | no |  |
| `feeds.latest.at` | string | yes |  |
| `last24h` | object | yes |  |
| `last24h.published` | number | yes |  |
| `last24h.skipped` | number | yes |  |
| `last24h.failed` | number | yes |  |

```json
{
  "label": "string",
  "notReadBack": "string",
  "open": true,
  "missing": [
    "string"
  ],
  "problem": "string",
  "network": "pyth",
  "pythMode": "agent",
  "signer": "string",
  "everySec": 0,
  "version": "string",
  "rules": {
    "minCoverageBps": 0,
    "minKeys": 0,
    "maxStaleSec": 0,
    "maxConfBps": 0
  },
  "feeds": [
    {
      "id": "string",
      "indexSlug": "string",
      "network": "pyth",
      "feedId": "string",
      "exponent": 0,
      "status": "active",
      "latest": {
        "status": "string",
        "reason": "string",
        "reasonText": "string",
        "level": 0,
        "confidenceBps": 0,
        "stalenessSec": 0,
        "at": "string"
      }
    }
  ],
  "last24h": {
    "published": 0,
    "skipped": 0,
    "failed": 0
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
curl -X GET "https://crossly.net/api/v1/vault-markets/oracle" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/oracle', {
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
    "https://crossly.net/api/v1/vault-markets/oracle",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/oracle", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/oracle');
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

uri = URI('https://crossly.net/api/v1/vault-markets/oracle')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/oracle"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketoracle](https://crossly.net/docs/ref-getvaultmarketoracle). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
