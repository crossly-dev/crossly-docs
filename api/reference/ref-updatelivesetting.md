<!-- Synced from https://crossly.net/docs/ref-updatelivesetting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change the store’s live-show defaults (any subset): auctionSeconds (15, 30, 60, 120 or 300), chatBannedKeywords (replaces the list; copied onto shows scheduled after this), giveaway { entryMethod, entryKeyword (comment only), winnersCount 1–50 }.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatelivesetting](https://crossly.net/docs/ref-updatelivesetting)**, the always-current version.

## Change the store’s live-show defaults (any subset): auctionSeconds (15, 30, 60, 120 or 300), chatBannedKeywords (replaces the list; copied onto shows scheduled after this), giveaway { entryMethod, entryKeyword (comment only), winnersCount 1–50 }.

**`PUT https://crossly.net/api/v1/live-settings`** — Change the store’s live-show defaults (any subset): auctionSeconds (15, 30, 60, 120 or 300), chatBannedKeywords (replaces the list; copied onto shows scheduled after this), giveaway { entryMethod, entryKeyword (comment only), winnersCount 1–50 }.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `auctionSeconds` | number | no |  |
| `chatBannedKeywords` | string[] | no |  |
| `giveaway` | object | no |  |
| `giveaway.entryMethod` | string | no | One of: `follow` \| `comment` \| `tip`. |
| `giveaway.entryKeyword` | string | no |  |
| `giveaway.winnersCount` | number | no |  |

```json
{
  "auctionSeconds": 0,
  "chatBannedKeywords": [
    "string"
  ],
  "giveaway": {
    "entryMethod": "follow",
    "entryKeyword": "string",
    "winnersCount": 0
  }
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/live-settings`.

```json
{
  "data": {
    "storefrontId": "string",
    "settings": {
      "chatBannedKeywords": [
        "string"
      ],
      "giveaway": {
        "entryMethod": "follow",
        "entryKeyword": "string",
        "winnersCount": 0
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
curl -X PUT "https://crossly.net/api/v1/live-settings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"auctionSeconds":0,"chatBannedKeywords":["string"],"giveaway":{"entryMethod":"follow","entryKeyword":"string","winnersCount":0}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/live-settings', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"auctionSeconds":0,"chatBannedKeywords":["string"],"giveaway":{"entryMethod":"follow","entryKeyword":"string","winnersCount":0}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/live-settings",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"auctionSeconds": 0, "chatBannedKeywords": ["string"], "giveaway": {"entryMethod": "follow", "entryKeyword": "string", "winnersCount": 0}},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/live-settings", strings.NewReader(`{"auctionSeconds":0,"chatBannedKeywords":["string"],"giveaway":{"entryMethod":"follow","entryKeyword":"string","winnersCount":0}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/live-settings');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"auctionSeconds":0,"chatBannedKeywords":["string"],"giveaway":{"entryMethod":"follow","entryKeyword":"string","winnersCount":0}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/live-settings')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"auctionSeconds":0,"chatBannedKeywords":["string"],"giveaway":{"entryMethod":"follow","entryKeyword":"string","winnersCount":0}}'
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
    .uri(URI.create("https://crossly.net/api/v1/live-settings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"auctionSeconds\":0,\"chatBannedKeywords\":[\"string\"],\"giveaway\":{\"entryMethod\":\"follow\",\"entryKeyword\":\"string\",\"winnersCount\":0}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatelivesetting](https://crossly.net/docs/ref-updatelivesetting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
