<!-- Synced from https://crossly.net/docs/ref-getworldlauncher.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The Carnival Plaza launcher: portals for Classic games, Crossly's own card games and the Commons card tables, each with players right now, your friends inside, its ranking score (published weights, retention-weighted, first-play bounce negative) and where Play goes. Twelve ring slots: friends' pick, new & rising (guaranteed test impressions), then the top, first-party capped at 25%.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldlauncher](https://crossly.net/docs/ref-getworldlauncher)**, the always-current version.

## The Carnival Plaza launcher: portals for Classic games, Crossly's own card games and the Commons card tables, each with players right now, your friends inside, its ranking score (published weights, retention-weighted, first-play bounce negative) and where Play goes. Twelve ring slots: friends' pick, new & rising (guaranteed test impressions), then the top, first-party capped at 25%.

**`GET https://crossly.net/api/v1/worlds/launcher`** — The Carnival Plaza launcher: portals for Classic games, Crossly's own card games and the Commons card tables, each with players right now, your friends inside, its ranking score (published weights, retention-weighted, first-play bounce negative) and where Play goes. Twelve ring slots: friends' pick, new & rising (guaranteed test impressions), then the top, first-party capped at 25%.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.weights` | string | yes | The published weights the scores came from. |
| `data.generatedAt` | string | yes |  |
| `data.firstPartyShare` | number | yes | First-party share of the portal ring (capped at FIRST_PARTY_PRIME_SHARE). |
| `data.portals` | GetWorldLauncherResponseDataPortals[] | yes |  |
| `data.portals.key` | string | yes |  |
| `data.portals.kind` | string | yes | One of: `worlds` \| `classic` \| `first_party` \| `tcg_table`. |
| `data.portals.row` | string | yes | One of: `new` \| `top` \| `friends` \| `more`. |
| `data.portals.slot` | number | yes | Position in the layout: 0..11 the portal ring, then the rest. |
| `data.portals.title` | string | yes |  |
| `data.portals.subtitle` | string | yes | ASCII, short: the creator, or what it is. |
| `data.portals.thumbnail` | string | no |  |
| `data.portals.rating` | string | yes | One of: `everyone` \| `teen` \| `mature`. |
| `data.portals.descriptors` | string[] | no | Content descriptors from the rating questionnaire (IARC style), shown with the badge on every surface. |
| `data.portals.stars` | object | no |  |
| `data.portals.ccu` | number | yes | Players in it now (every api container, refreshed every few seconds). |
| `data.portals.friends` | object[] | yes | Your friends in it now (mutual follows), at most five named; `friendsCount` is all of them. |
| `data.portals.friendsCount` | number | yes |  |
| `data.portals.firstParty` | boolean | yes |  |
| `data.portals.newAndRising` | boolean | yes | In its guaranteed test impressions ("New & rising"). |
| `data.portals.score` | number | yes | The ranking composite over the last 28 days (discoveryScore). |
| `data.portals.play` | object | yes |  |

```json
{
  "data": {
    "weights": "string",
    "generatedAt": "string",
    "firstPartyShare": 0,
    "portals": [
      {
        "key": "string",
        "kind": "worlds",
        "row": "new",
        "slot": 0,
        "title": "string",
        "subtitle": "string",
        "thumbnail": "string",
        "rating": "everyone",
        "descriptors": [
          "string"
        ],
        "stars": {
          "average": 0,
          "count": 0
        },
        "ccu": 0,
        "friends": [
          {}
        ],
        "friendsCount": 0,
        "firstParty": true,
        "newAndRising": true,
        "score": 0,
        "play": {
          "href": "string",
          "place": "string"
        }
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
curl -X GET "https://crossly.net/api/v1/worlds/launcher" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/launcher', {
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
    "https://crossly.net/api/v1/worlds/launcher",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/launcher", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/launcher');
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

uri = URI('https://crossly.net/api/v1/worlds/launcher')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/launcher"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldlauncher](https://crossly.net/docs/ref-getworldlauncher). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
