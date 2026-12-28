<!-- Synced from https://crossly.net/docs/ref-listworldrecent.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Continue playing: what you played in the last 90 days that is still open, newest first (from what the servers recorded).

> Read this page on crossly.net: **[crossly.net/docs/ref-listworldrecent](https://crossly.net/docs/ref-listworldrecent)**, the always-current version.

## Continue playing: what you played in the last 90 days that is still open, newest first (from what the servers recorded).

**`GET https://crossly.net/api/v1/worlds/recent`** — Continue playing: what you played in the last 90 days that is still open, newest first (from what the servers recorded).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWorldRecentItem[] | yes | The rows. |
| `data.genre` | string | yes | One of: `shopping` \| `other` \| `social` \| `strategy` \| `hangout` \| `simulation` \| `obby` \| `adventure` \| `roleplay` \| `sports` \| `arcade` \| `card_games`. |
| `data.devices` | string[] | yes |  |
| `data.maxPlayers` | number | no | Most players one server holds (null: unknown). |
| `data.up` | number | yes |  |
| `data.down` | number | yes |  |
| `data.thumbsUp` | number | no | Whole-number thumbs-up percentage (null: no votes yet). |
| `data.favorites` | number | yes |  |
| `data.sponsored` | boolean | yes | Paid placement (06 section 9): `label` is then always "Sponsored". |
| `data.label` | string | no |  |
| `data.campaignId` | string | no |  |
| `data.shop` | object | no | The seller behind a Worlds experience, linking back to their shop (buyer-led discovery). |
| `data.shop.username` | string | yes |  |
| `data.shop.href` | string | yes |  |
| `data.icon` | string | no | A Carnival game's square icon (1176 media role "icon", approved; falls back to the thumbnail). `thumbnail` is then the creator's thumbnail role, else the first approved screenshot, else the experience icon. Absent elsewhere. |
| `data.key` | string | yes |  |
| `data.kind` | string | yes | One of: `worlds` \| `classic` \| `first_party` \| `tcg_table`. |
| `data.row` | string | yes | One of: `new` \| `top` \| `friends` \| `more`. |
| `data.slot` | number | yes | Position in the layout: 0..11 the portal ring, then the rest. |
| `data.title` | string | yes |  |
| `data.subtitle` | string | yes | ASCII, short: the creator, or what it is. |
| `data.thumbnail` | string | no |  |
| `data.rating` | string | yes | One of: `everyone` \| `teen` \| `mature`. |
| `data.descriptors` | string[] | no | Content descriptors from the rating questionnaire (IARC style), shown with the badge on every surface. |
| `data.stars` | object | no |  |
| `data.stars.average` | number | no |  |
| `data.stars.count` | number | yes |  |
| `data.ccu` | number | yes | Players in it now (every api container, refreshed every few seconds). |
| `data.friends` | UserIdName[] | yes | Your friends in it now (mutual follows), at most five named; `friendsCount` is all of them. |
| `data.friends.userId` | string | yes |  |
| `data.friends.name` | string | yes |  |
| `data.friendsCount` | number | yes |  |
| `data.firstParty` | boolean | yes |  |
| `data.newAndRising` | boolean | yes | In its guaranteed test impressions ("New & rising"). |
| `data.score` | number | yes | The ranking composite over the last 28 days (discoveryScore). |
| `data.play` | object | yes |  |
| `data.play.href` | string | yes |  |
| `data.play.place` | string | no |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "genre": "shopping",
      "devices": [
        "string"
      ],
      "maxPlayers": 0,
      "up": 0,
      "down": 0,
      "thumbsUp": 0,
      "favorites": 0,
      "sponsored": true,
      "label": "string",
      "campaignId": "string",
      "shop": {
        "username": "string",
        "href": "string"
      },
      "icon": "string",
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
        {
          "userId": "string",
          "name": "string"
        }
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
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/worlds/recent" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/recent', {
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
    "https://crossly.net/api/v1/worlds/recent",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/recent", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/recent');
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

uri = URI('https://crossly.net/api/v1/worlds/recent')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/recent"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listworldrecent](https://crossly.net/docs/ref-listworldrecent). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
