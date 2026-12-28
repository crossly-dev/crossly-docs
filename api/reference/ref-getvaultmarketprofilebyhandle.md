<!-- Synced from https://crossly.net/docs/ref-getvaultmarketprofilebyhandle.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Someone's public vault: each market's weight (bps of the marked value), followers, whether you follow, their recent buys (no prices).

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketprofilebyhandle](https://crossly.net/docs/ref-getvaultmarketprofilebyhandle)**, the always-current version.

## Someone's public vault: each market's weight (bps of the marked value), followers, whether you follow, their recent buys (no prices).

**`GET https://crossly.net/api/v1/vault-markets/profiles/{handle}`** — Someone's public vault: each market's weight (bps of the marked value), followers, whether you follow, their recent buys (no prices).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `handle` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `handle` | string | yes |  |
| `moved` | boolean | yes |  |
| `publicSince` | string | no |  |
| `markets` | number | yes |  |
| `holdings` | GetVaultMarketProfileByHandleResponseOneOfHoldings[] | yes |  |
| `holdings.bookKey` | string | yes |  |
| `holdings.name` | string | no |  |
| `holdings.label` | string | no |  |
| `holdings.imageUrl` | string | no |  |
| `holdings.weightBps` | number | no |  |
| `holdings.quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `followers` | number | yes |  |
| `following` | boolean | yes |  |
| `isMe` | boolean | yes |  |
| `recentBuys` | GetVaultMarketProfileByHandleResponseOneOfRecentBuys[] | yes |  |
| `recentBuys.id` | string | yes |  |
| `recentBuys.at` | string | yes |  |
| `recentBuys.bookKey` | string | yes |  |
| `recentBuys.name` | string | no |  |
| `recentBuys.label` | string | no |  |
| `recentBuys.imageUrl` | string | no |  |
| `recentBuys.mark` | object | yes |  |
| `recentBuys.mark.cents` | number | no |  |
| `recentBuys.mark.quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `recentBuys.mark.asOf` | string | no |  |
| `recentBuys.buyHref` | string | yes |  |
| `displayName` | string | yes |  |
| `avatarUrl` |  | no |  |
| `profileUrl` |  | yes |  |

```json
{
  "handle": "string",
  "moved": true,
  "publicSince": "string",
  "markets": 0,
  "holdings": [
    {
      "bookKey": "string",
      "name": "string",
      "label": "string",
      "imageUrl": "string",
      "weightBps": 0,
      "quality": "none"
    }
  ],
  "followers": 0,
  "following": true,
  "isMe": true,
  "recentBuys": [
    {
      "id": "string",
      "at": "string",
      "bookKey": "string",
      "name": "string",
      "label": "string",
      "imageUrl": "string",
      "mark": {
        "cents": 0,
        "quality": "none",
        "asOf": "string"
      },
      "buyHref": "string"
    }
  ],
  "displayName": "string",
  "avatarUrl": {},
  "profileUrl": {}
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
curl -X GET "https://crossly.net/api/v1/vault-markets/profiles/{handle}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/profiles/{handle}', {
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
    "https://crossly.net/api/v1/vault-markets/profiles/{handle}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/profiles/{handle}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/profiles/{handle}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/profiles/{handle}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/profiles/{handle}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketprofilebyhandle](https://crossly.net/docs/ref-getvaultmarketprofilebyhandle). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
