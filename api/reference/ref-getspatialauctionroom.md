<!-- Synced from https://crossly.net/docs/ref-getspatialauctionroom.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What the rostrum says in this room, right now.

> Read this page on crossly.net: **[crossly.net/docs/ref-getspatialauctionroom](https://crossly.net/docs/ref-getspatialauctionroom)**, the always-current version.

## What the rostrum says in this room, right now.

**`GET https://crossly.net/api/v1/spatial/auction/rooms/{sceneId}`** — What the rostrum says in this room, right now.

Serves whoever may ENTER the room, not only its owner — a saleroom restricted to the host would leave every visitor polling a 404 while standing in it. `hosting: false` with a null `auction` is a described empty answer, not an error. READ `currentLot.minimumNextBidCents`, never `currentBidCents + bidIncrementCents`: the first bid on a lot is floored at the START price rather than start + step, so deriving it locally raises the entry price on any lot with a real increment. All amounts are CENTS. `reserveMet` says whether the seller's floor has been cleared; the floor ITSELF is never published, because a crowd that can read it bids to it and stops. `serverTime` is this server's clock, handed over so you can age the session without trusting your own — there is no per-lot deadline to report, because a lot closes when a human drops the hammer and not when a timer expires. A room you may not enter answers 404, the same as one that does not exist.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `sceneId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.sceneId` | string | yes |  |
| `data.hosting` | boolean | yes |  |
| `data.auction` | object | no |  |
| `data.auction.sceneId` | string | yes |  |
| `data.auction.sessionId` | string | yes |  |
| `data.auction.title` | string | yes |  |
| `data.auction.status` | string | yes |  |
| `data.auction.scheduledAt` | string | yes |  |
| `data.auction.startedAt` | string | no |  |
| `data.auction.endedAt` | string | no |  |
| `data.auction.lotCount` | number | yes |  |
| `data.auction.remainingLots` | number | yes |  |
| `data.auction.currentLot` | object | no |  |
| `data.auction.serverTime` | string | yes | The server's clock at the moment this was read. There is no per-lot deadline to report and this deliberately does not invent one: the session is AUCTIONEER-driven — a lot closes when a human hits hammer, not when a timer expires. A countdown rendered from a fabricated deadline would be a lie the room tells confidently, and the honest alternative is to hand the client the server's own clock so it can age "started 4 minutes ago" without trusting the visitor's wall clock. |
| `data.auction.topics` | object | yes |  |

```json
{
  "data": {
    "sceneId": "string",
    "hosting": true,
    "auction": {
      "sceneId": "string",
      "sessionId": "string",
      "title": "string",
      "status": "string",
      "scheduledAt": "2024-01-01T00:00:00Z",
      "startedAt": "2024-01-01T00:00:00Z",
      "endedAt": "2024-01-01T00:00:00Z",
      "lotCount": 0,
      "remainingLots": 0,
      "currentLot": {
        "id": "string",
        "lotNumber": 0,
        "title": "string",
        "startingCents": 0,
        "currentBidCents": 0,
        "bidIncrementCents": 0,
        "minimumNextBidCents": 0,
        "reserveMet": true,
        "hammerAt": "2024-01-01T00:00:00Z",
        "skipped": true,
        "isDigital": true
      },
      "serverTime": "2024-01-01T00:00:00Z",
      "topics": {
        "auction": "string",
        "room": "string"
      }
    }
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
curl -X GET "https://crossly.net/api/v1/spatial/auction/rooms/{sceneId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/spatial/auction/rooms/{sceneId}', {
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
    "https://crossly.net/api/v1/spatial/auction/rooms/{sceneId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/spatial/auction/rooms/{sceneId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/spatial/auction/rooms/{sceneId}');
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

uri = URI('https://crossly.net/api/v1/spatial/auction/rooms/{sceneId}')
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
    .uri(URI.create("https://crossly.net/api/v1/spatial/auction/rooms/{sceneId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getspatialauctionroom](https://crossly.net/docs/ref-getspatialauctionroom). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
