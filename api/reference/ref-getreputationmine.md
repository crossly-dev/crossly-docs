<!-- Synced from https://crossly.net/docs/ref-getreputationmine.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your Crossly World reputation: four tracks (trader, collector, seller, host) with points, level, what each level has unlocked and the next unlock, and how the points were earned (recency-weighted; a lost dispute or a failed authentication costs points). Earned from real activity only; nothing buys a level.

> Read this page on crossly.net: **[crossly.net/docs/ref-getreputationmine](https://crossly.net/docs/ref-getreputationmine)**, the always-current version.

## Your Crossly World reputation: four tracks (trader, collector, seller, host) with points, level, what each level has unlocked and the next unlock, and how the points were earned (recency-weighted; a lost dispute or a failed authentication costs points). Earned from real activity only; nothing buys a level.

**`GET https://crossly.net/api/v1/reputation/mine`** — Your Crossly World reputation: four tracks (trader, collector, seller, host) with points, level, what each level has unlocked and the next unlock, and how the points were earned (recency-weighted; a lost dispute or a failed authentication costs points). Earned from real activity only; nothing buys a level.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `computedAt` | string | no |  |
| `unlocks` | object | yes | Per track: what its level has unlocked, and the next unlock. |
| `unlocks.host` | object | yes |  |
| `unlocks.host.have` | object[] | yes |  |
| `unlocks.host.next` | object | no |  |
| `unlocks.seller` | object | yes |  |
| `unlocks.seller.have` | object[] | yes |  |
| `unlocks.seller.next` | object | no |  |
| `unlocks.trader` | object | yes |  |
| `unlocks.trader.have` | object[] | yes |  |
| `unlocks.trader.next` | object | no |  |
| `unlocks.collector` | object | yes |  |
| `unlocks.collector.have` | object[] | yes |  |
| `unlocks.collector.next` | object | no |  |
| `tracks` | object | yes |  |
| `tracks.host` | object | yes |  |
| `tracks.host.track` | string | yes | One of: `host` \| `seller` \| `trader` \| `collector`. |
| `tracks.host.label` | string | yes |  |
| `tracks.host.points` | number | yes |  |
| `tracks.host.level` | number | yes |  |
| `tracks.host.nextAt` | number | no | Points for the next level, or null at the top. |
| `tracks.host.lines` | object[] | yes | How the points were earned, biggest first; penalties included. |
| `tracks.seller` | object | yes |  |
| `tracks.seller.track` | string | yes | One of: `host` \| `seller` \| `trader` \| `collector`. |
| `tracks.seller.label` | string | yes |  |
| `tracks.seller.points` | number | yes |  |
| `tracks.seller.level` | number | yes |  |
| `tracks.seller.nextAt` | number | no | Points for the next level, or null at the top. |
| `tracks.seller.lines` | object[] | yes | How the points were earned, biggest first; penalties included. |
| `tracks.trader` | object | yes |  |
| `tracks.trader.track` | string | yes | One of: `host` \| `seller` \| `trader` \| `collector`. |
| `tracks.trader.label` | string | yes |  |
| `tracks.trader.points` | number | yes |  |
| `tracks.trader.level` | number | yes |  |
| `tracks.trader.nextAt` | number | no | Points for the next level, or null at the top. |
| `tracks.trader.lines` | object[] | yes | How the points were earned, biggest first; penalties included. |
| `tracks.collector` | object | yes |  |
| `tracks.collector.track` | string | yes | One of: `host` \| `seller` \| `trader` \| `collector`. |
| `tracks.collector.label` | string | yes |  |
| `tracks.collector.points` | number | yes |  |
| `tracks.collector.level` | number | yes |  |
| `tracks.collector.nextAt` | number | no | Points for the next level, or null at the top. |
| `tracks.collector.lines` | object[] | yes | How the points were earned, biggest first; penalties included. |
| `top` | object | no | The highest level, for the nameplate; null below level 1 everywhere. |
| `top.track` | string | yes | One of: `host` \| `seller` \| `trader` \| `collector`. |
| `top.level` | number | yes |  |

```json
{
  "computedAt": "string",
  "unlocks": {
    "host": {
      "have": [
        {}
      ],
      "next": {
        "track": "host",
        "level": 0,
        "key": "string",
        "label": "string"
      }
    },
    "seller": {
      "have": [
        {}
      ],
      "next": {
        "track": "host",
        "level": 0,
        "key": "string",
        "label": "string"
      }
    },
    "trader": {
      "have": [
        {}
      ],
      "next": {
        "track": "host",
        "level": 0,
        "key": "string",
        "label": "string"
      }
    },
    "collector": {
      "have": [
        {}
      ],
      "next": {
        "track": "host",
        "level": 0,
        "key": "string",
        "label": "string"
      }
    }
  },
  "tracks": {
    "host": {
      "track": "host",
      "label": "string",
      "points": 0,
      "level": 0,
      "nextAt": 0,
      "lines": [
        {}
      ]
    },
    "seller": {
      "track": "host",
      "label": "string",
      "points": 0,
      "level": 0,
      "nextAt": 0,
      "lines": [
        {}
      ]
    },
    "trader": {
      "track": "host",
      "label": "string",
      "points": 0,
      "level": 0,
      "nextAt": 0,
      "lines": [
        {}
      ]
    },
    "collector": {
      "track": "host",
      "label": "string",
      "points": 0,
      "level": 0,
      "nextAt": 0,
      "lines": [
        {}
      ]
    }
  },
  "top": {
    "track": "host",
    "level": 0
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
curl -X GET "https://crossly.net/api/v1/reputation/mine" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/reputation/mine', {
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
    "https://crossly.net/api/v1/reputation/mine",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/reputation/mine", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/reputation/mine');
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

uri = URI('https://crossly.net/api/v1/reputation/mine')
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
    .uri(URI.create("https://crossly.net/api/v1/reputation/mine"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getreputationmine](https://crossly.net/docs/ref-getreputationmine). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
