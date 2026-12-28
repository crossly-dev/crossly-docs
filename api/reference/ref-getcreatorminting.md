<!-- Synced from https://crossly.net/docs/ref-getcreatorminting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Everything you take on chain as collection rows with a six-stage status (designed, eligible, drafted, deploying, live, ended): gettingReady and launched. Game items (source game_item: tradeable game products, NFT declarations for your games) carry href and gameId.

> Read this page on crossly.net: **[crossly.net/docs/ref-getcreatorminting](https://crossly.net/docs/ref-getcreatorminting)**, the always-current version.

## Everything you take on chain as collection rows with a six-stage status (designed, eligible, drafted, deploying, live, ended): gettingReady and launched. Game items (source game_item: tradeable game products, NFT declarations for your games) carry href and gameId.

**`GET https://crossly.net/api/v1/creator/minting`** — Everything you take on chain as collection rows with a six-stage status (designed, eligible, drafted, deploying, live, ended): gettingReady and launched. Game items (source game_item: tradeable game products, NFT declarations for your games) carry href and gameId.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.gettingReady` | GetCreatorMintingResponseDataGettingReady[] | yes |  |
| `data.gettingReady.source` | string | yes | One of: `card_set` \| `launch` \| `claim` \| `contract` \| `creation` \| `game_item`. |
| `data.gettingReady.name` | string | yes |  |
| `data.gettingReady.imageUrl` | string | no |  |
| `data.gettingReady.chain` | string | no |  |
| `data.gettingReady.contract` | string | no |  |
| `data.gettingReady.stage` | string | yes | One of: `live` \| `eligible` \| `designed` \| `drafted` \| `deploying` \| `ended`. |
| `data.gettingReady.steps` | object[] | yes |  |
| `data.gettingReady.summary` | string | yes | "12 of 500 minted" or the card set's road, as words (never a stat tile). |
| `data.gettingReady.launchId` | string | no |  |
| `data.gettingReady.cardSetId` | string | no |  |
| `data.gettingReady.sourceRef` | string | no | A live creation with no collection: "Start a collection from this" goes to /minting/new/<sourceRef>. |
| `data.gettingReady.href` | string | no | Where the row opens when it is neither a collection nor a creation (a game item: the game's Monetize page). |
| `data.gettingReady.gameId` | string | no | A game item's 3D world (the seller app opens its Monetize screen). |
| `data.launched` | GetCreatorMintingResponseDataGettingReady[] | yes |  |
| `data.launched.source` | string | yes | One of: `card_set` \| `launch` \| `claim` \| `contract` \| `creation` \| `game_item`. |
| `data.launched.name` | string | yes |  |
| `data.launched.imageUrl` | string | no |  |
| `data.launched.chain` | string | no |  |
| `data.launched.contract` | string | no |  |
| `data.launched.stage` | string | yes | One of: `live` \| `eligible` \| `designed` \| `drafted` \| `deploying` \| `ended`. |
| `data.launched.steps` | object[] | yes |  |
| `data.launched.summary` | string | yes | "12 of 500 minted" or the card set's road, as words (never a stat tile). |
| `data.launched.launchId` | string | no |  |
| `data.launched.cardSetId` | string | no |  |
| `data.launched.sourceRef` | string | no | A live creation with no collection: "Start a collection from this" goes to /minting/new/<sourceRef>. |
| `data.launched.href` | string | no | Where the row opens when it is neither a collection nor a creation (a game item: the game's Monetize page). |
| `data.launched.gameId` | string | no | A game item's 3D world (the seller app opens its Monetize screen). |

```json
{
  "data": {
    "gettingReady": [
      {
        "source": "card_set",
        "name": "string",
        "imageUrl": "string",
        "chain": "string",
        "contract": "string",
        "stage": "live",
        "steps": [
          {}
        ],
        "summary": "string",
        "launchId": "string",
        "cardSetId": "string",
        "sourceRef": "string",
        "href": "string",
        "gameId": "string"
      }
    ],
    "launched": [
      {
        "source": "card_set",
        "name": "string",
        "imageUrl": "string",
        "chain": "string",
        "contract": "string",
        "stage": "live",
        "steps": [
          {}
        ],
        "summary": "string",
        "launchId": "string",
        "cardSetId": "string",
        "sourceRef": "string",
        "href": "string",
        "gameId": "string"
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
curl -X GET "https://crossly.net/api/v1/creator/minting" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/minting', {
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
    "https://crossly.net/api/v1/creator/minting",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/creator/minting", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/minting');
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

uri = URI('https://crossly.net/api/v1/creator/minting')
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
    .uri(URI.create("https://crossly.net/api/v1/creator/minting"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getcreatorminting](https://crossly.net/docs/ref-getcreatorminting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
