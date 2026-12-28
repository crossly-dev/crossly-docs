<!-- Synced from https://crossly.net/docs/ref-getmainstage.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The Crossly World Main Stage right now: the live show (title, kind, host lineup), the stream on its big screen while a lineup host is on air, how many people are there (it holds 64 per copy and opens copies as it fills) and what is on next.

> Read this page on crossly.net: **[crossly.net/docs/ref-getmainstage](https://crossly.net/docs/ref-getmainstage)**, the always-current version.

## The Crossly World Main Stage right now: the live show (title, kind, host lineup), the stream on its big screen while a lineup host is on air, how many people are there (it holds 64 per copy and opens copies as it fills) and what is on next.

**`GET https://crossly.net/api/v1/main-stage`** — The Crossly World Main Stage right now: the live show (title, kind, host lineup), the stream on its big screen while a lineup host is on air, how many people are there (it holds 64 per copy and opens copies as it fills) and what is on next.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `slug` | string | yes |  |
| `name` | string | yes |  |
| `capacity` | number | yes |  |
| `here` | number | yes | People on the stage right now, across copies. |
| `live` | object | no |  |
| `live.id` | string | yes |  |
| `live.title` | string | yes |  |
| `live.kind` | string | yes | One of: `brand_launch` \| `creator_meetup` \| `festival` \| `talk` \| `live_sale`. |
| `live.about` | string | no |  |
| `live.startsAt` | string | yes |  |
| `live.endsAt` | string | yes |  |
| `live.cancelledAt` | string | no |  |
| `live.lineup` | GetMainStageResponseLiveLineup[] | yes |  |
| `live.lineup.name` | string | yes |  |
| `live.lineup.role` | string | yes |  |
| `live.lineup.profile` | string | no |  |
| `live.festivalId` | string | no | The festival this show is part of, if any. |
| `upcoming` | GetMainStageResponseUpcoming[] | yes |  |
| `upcoming.id` | string | yes |  |
| `upcoming.title` | string | yes |  |
| `upcoming.kind` | string | yes | One of: `brand_launch` \| `creator_meetup` \| `festival` \| `talk` \| `live_sale`. |
| `upcoming.about` | string | no |  |
| `upcoming.startsAt` | string | yes |  |
| `upcoming.endsAt` | string | yes |  |
| `upcoming.cancelledAt` | string | no |  |
| `upcoming.lineup` | object[] | yes |  |
| `upcoming.festivalId` | string | no | The festival this show is part of, if any. |
| `stream` | object | no | The live event's screen: a lineup host's stream while they are on air. |
| `stream.id` | string | yes |  |
| `stream.title` | string | yes |  |
| `stream.playbackUrl` | string | no |  |
| `stream.coverImageUrl` | string | no |  |
| `stream.host` | string | no |  |
| `stream.lot` | object | no |  |
| `stream.lot.id` | string | yes |  |
| `stream.lot.sessionId` | string | yes |  |
| `stream.lot.lotNumber` | number | yes |  |
| `stream.lot.title` | string | yes |  |
| `stream.lot.imageUrl` | string | no |  |
| `stream.lot.currentBidCents` | number | yes | Integer cents; 0 until somebody bids. |
| `stream.lot.minimumNextBidCents` | number | yes | What the bid transaction will demand next -- the api's own figure. |
| `house` | object | yes | The house programme (house-programme.ts): what the stage shows while nobody has booked it, and the blocks after. `now` is null while a booked event is live. |
| `house.now` | object | no |  |
| `house.now.kind` | string | yes | One of: `music_set` \| `replay` \| `drop_watch` \| `contest`. |
| `house.now.house` | boolean | yes | Always true: the stage and boards mark these as the house's, never a booking. |
| `house.now.title` | string | yes |  |
| `house.now.about` | string | yes |  |
| `house.now.startsAt` | string | yes |  |
| `house.now.endsAt` | string | yes |  |
| `house.now.href` | string | no | Where a tap goes (a drop, the arcade's contests), or null. |
| `house.now.playbackUrl` | string | no | A replay's playable URL for the big screen, or null. |
| `house.now.coverImageUrl` | string | no |  |
| `house.next` | GetMainStageResponseHouseNext[] | yes |  |
| `house.next.kind` | string | yes | One of: `music_set` \| `replay` \| `drop_watch` \| `contest`. |
| `house.next.house` | boolean | yes | Always true: the stage and boards mark these as the house's, never a booking. |
| `house.next.title` | string | yes |  |
| `house.next.about` | string | yes |  |
| `house.next.startsAt` | string | yes |  |
| `house.next.endsAt` | string | yes |  |
| `house.next.href` | string | no | Where a tap goes (a drop, the arcade's contests), or null. |
| `house.next.playbackUrl` | string | no | A replay's playable URL for the big screen, or null. |
| `house.next.coverImageUrl` | string | no |  |

```json
{
  "slug": "string",
  "name": "string",
  "capacity": 0,
  "here": 0,
  "live": {
    "id": "string",
    "title": "string",
    "kind": "brand_launch",
    "about": "string",
    "startsAt": "string",
    "endsAt": "string",
    "cancelledAt": "string",
    "lineup": [
      {
        "name": "string",
        "role": "string",
        "profile": "string"
      }
    ],
    "festivalId": "string"
  },
  "upcoming": [
    {
      "id": "string",
      "title": "string",
      "kind": "brand_launch",
      "about": "string",
      "startsAt": "string",
      "endsAt": "string",
      "cancelledAt": "string",
      "lineup": [
        {}
      ],
      "festivalId": "string"
    }
  ],
  "stream": {
    "id": "string",
    "title": "string",
    "playbackUrl": "string",
    "coverImageUrl": "string",
    "host": "string",
    "lot": {
      "id": "string",
      "sessionId": "string",
      "lotNumber": 0,
      "title": "string",
      "imageUrl": "string",
      "currentBidCents": 0,
      "minimumNextBidCents": 0
    }
  },
  "house": {
    "now": {
      "kind": "music_set",
      "house": true,
      "title": "string",
      "about": "string",
      "startsAt": "string",
      "endsAt": "string",
      "href": "string",
      "playbackUrl": "string",
      "coverImageUrl": "string"
    },
    "next": [
      {
        "kind": "music_set",
        "house": true,
        "title": "string",
        "about": "string",
        "startsAt": "string",
        "endsAt": "string",
        "href": "string",
        "playbackUrl": "string",
        "coverImageUrl": "string"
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
curl -X GET "https://crossly.net/api/v1/main-stage" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/main-stage', {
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
    "https://crossly.net/api/v1/main-stage",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/main-stage", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/main-stage');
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

uri = URI('https://crossly.net/api/v1/main-stage')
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
    .uri(URI.create("https://crossly.net/api/v1/main-stage"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getmainstage](https://crossly.net/docs/ref-getmainstage). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
