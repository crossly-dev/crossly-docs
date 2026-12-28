<!-- Synced from https://crossly.net/docs/ref-getworldspace.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One Space: its layout, host, events and your place in it.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldspace](https://crossly.net/docs/ref-getworldspace)**, the always-current version.

## One Space: its layout, host, events and your place in it.

**`GET https://crossly.net/api/v1/world/spaces/{slug}`** — One Space: its layout, host, events and your place in it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.slug` | string | yes |  |
| `data.name` | string | yes |  |
| `data.venue` | string | yes | One of: `stage` \| `gallery` \| `card_club` \| `sneaker_meet` \| `vintage_market` \| `clubhouse`. |
| `data.membership` | string | yes |  |
| `data.about` | string | no |  |
| `data.host` | object | yes |  |
| `data.host.userId` | string | yes |  |
| `data.host.name` | string | yes |  |
| `data.members` | number | yes |  |
| `data.here` | number | yes | People in the Space right now, every copy together. |
| `data.presenceSlug` | string | yes |  |
| `data.layout` | object | yes |  |
| `data.layout.floor` | object | yes |  |
| `data.layout.spawn` | number[] | yes | Where you arrive, and what you look at. |
| `data.layout.target` | number[] | yes |  |
| `data.layout.props` | GetWorldSpaceResponseDataLayoutProps[] | yes |  |
| `data.layout.tableSpots` | number[][] | yes | Where trade tables and card tables stand in this venue. |
| `data.layout.board` | number[] | yes | The events board, by the way in. |
| `data.layout.interactive` | GetWorldSpaceResponseDataLayoutProps[] | yes | The venue's interactive pieces (interactive-objects.ts): live for everybody in the Space, its presence slug the place, the host the owner (who may wipe their state). Drawn and checked from this same list, so the api and both clients agree where each one stands. |
| `data.events` | GetWorldSpaceResponseDataEvents[] | yes |  |
| `data.events.id` | string | yes |  |
| `data.events.title` | string | yes |  |
| `data.events.kind` | string | yes |  |
| `data.events.about` | string | no |  |
| `data.events.startsAt` | string | yes |  |
| `data.events.endsAt` | string | yes |  |
| `data.events.cancelledAt` | string | no |  |
| `data.events.going` | number | yes |  |
| `data.events.youGoing` | boolean | yes |  |
| `data.events.clubOnly` | boolean | yes | For the host's loyalty club members only (Wave 4.10). |
| `data.you` | object | no | Your place in it, when signed in: role and status, or null. |
| `data.you.role` | string | yes |  |
| `data.you.status` | string | yes |  |
| `data.showcase` | GetWorldSpaceResponseDataShowcase[] | yes | The host's items for sale (their public shop), stood on the plinths and shelves. |
| `data.showcase.itemId` | string | yes |  |
| `data.showcase.title` | string | yes |  |
| `data.showcase.imageUrl` | string | no |  |
| `data.showcase.priceCents` | number | yes |  |
| `data.showcase.roomSlug` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "slug": "string",
    "name": "string",
    "venue": "stage",
    "membership": "string",
    "about": "string",
    "host": {
      "userId": "string",
      "name": "string"
    },
    "members": 0,
    "here": 0,
    "presenceSlug": "string",
    "layout": {
      "floor": {
        "minX": 0,
        "maxX": 0,
        "minZ": 0,
        "maxZ": 0
      },
      "spawn": [
        0
      ],
      "target": [
        0
      ],
      "props": [
        {
          "model": "string",
          "position": [
            0
          ],
          "rotationY": 0,
          "scale": 0
        }
      ],
      "tableSpots": [
        [
          0
        ]
      ],
      "board": [
        0
      ],
      "interactive": [
        {
          "model": "string",
          "position": [
            0
          ],
          "rotationY": 0,
          "scale": 0
        }
      ]
    },
    "events": [
      {
        "id": "string",
        "title": "string",
        "kind": "string",
        "about": "string",
        "startsAt": "string",
        "endsAt": "string",
        "cancelledAt": "string",
        "going": 0,
        "youGoing": true,
        "clubOnly": true
      }
    ],
    "you": {
      "role": "string",
      "status": "string"
    },
    "showcase": [
      {
        "itemId": "string",
        "title": "string",
        "imageUrl": "string",
        "priceCents": 0,
        "roomSlug": "string"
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
curl -X GET "https://crossly.net/api/v1/world/spaces/{slug}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/spaces/{slug}', {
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
    "https://crossly.net/api/v1/world/spaces/{slug}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/spaces/{slug}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/spaces/{slug}');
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

uri = URI('https://crossly.net/api/v1/world/spaces/{slug}')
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
    .uri(URI.create("https://crossly.net/api/v1/world/spaces/{slug}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldspace](https://crossly.net/docs/ref-getworldspace). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
