<!-- Synced from https://crossly.net/docs/ref-getlivestreamanalytic.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A show’s analytics: viewers and sales per minute (points), peak and average viewers, watch minutes, gross and net sales (cents), items sold, tips, new followers, chat messages, giveaway entries, a row per pinned / auctioned / sold item (pinned time, auctions, sold, gross, viewers while shown, conversion 0-1) and a timeline of pins, auctions and sales.

> Read this page on crossly.net: **[crossly.net/docs/ref-getlivestreamanalytic](https://crossly.net/docs/ref-getlivestreamanalytic)**, the always-current version.

## A show’s analytics: viewers and sales per minute (points), peak and average viewers, watch minutes, gross and net sales (cents), items sold, tips, new followers, chat messages, giveaway entries, a row per pinned / auctioned / sold item (pinned time, auctions, sold, gross, viewers while shown, conversion 0-1) and a timeline of pins, auctions and sales.

**`GET https://crossly.net/api/v1/live-streams/{id}/analytics`** — A show’s analytics: viewers and sales per minute (points), peak and average viewers, watch minutes, gross and net sales (cents), items sold, tips, new followers, chat messages, giveaway entries, a row per pinned / auctioned / sold item (pinned time, auctions, sold, gross, viewers while shown, conversion 0-1) and a timeline of pins, auctions and sales.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.streamId` | string | yes |  |
| `data.title` | string | yes |  |
| `data.status` | string | yes |  |
| `data.startedAt` | string | no |  |
| `data.endedAt` | string | no |  |
| `data.durationSeconds` | number | yes |  |
| `data.peakViewers` | number | yes |  |
| `data.avgViewers` | number | yes |  |
| `data.watchMinutes` | number | yes | Average viewers × duration: the show's total watch time, minutes. |
| `data.grossCents` | number | yes |  |
| `data.netCents` | number | yes |  |
| `data.itemsSold` | number | yes |  |
| `data.tipsCents` | number | yes |  |
| `data.tipsCount` | number | yes |  |
| `data.newFollowers` | number | yes |  |
| `data.chatMessages` | number | yes |  |
| `data.giveawayEntries` | number | yes |  |
| `data.points` | GetLiveStreamAnalyticResponseDataPoints[] | yes |  |
| `data.points.minute` | number | yes | Minutes since the show started. |
| `data.points.at` | string | yes | ISO instant of the minute's start. |
| `data.points.viewers` | number | no |  |
| `data.points.salesCents` | number | yes |  |
| `data.points.orders` | number | yes |  |
| `data.points.chatMessages` | number | yes |  |
| `data.items` | GetLiveStreamAnalyticResponseDataItems[] | yes |  |
| `data.items.platformListingId` | string | yes |  |
| `data.items.title` | string | no |  |
| `data.items.imageUrl` | string | no |  |
| `data.items.pins` | number | yes |  |
| `data.items.pinnedSeconds` | number | yes | Seconds the item was pinned, all pins together. |
| `data.items.auctions` | number | yes |  |
| `data.items.topBidCents` | number | no | Highest closing bid among its auctions, cents; null without an auction. |
| `data.items.sold` | number | yes |  |
| `data.items.grossCents` | number | yes |  |
| `data.items.viewersWhileShown` | number | no | Average viewers while it was pinned or up for auction; null when no sample covers those windows. |
| `data.items.conversion` | number | no | Units sold per viewer while shown (0..1); null without viewers. |
| `data.timeline` | GetLiveStreamAnalyticResponseDataTimeline[] | yes |  |
| `data.timeline.kind` | string | yes | One of: `sale` \| `auction` \| `pin`. |
| `data.timeline.at` | string | yes |  |
| `data.timeline.offsetSeconds` | number | yes | Seconds since the show started. |
| `data.timeline.platformListingId` | string | no |  |
| `data.timeline.title` | string | no |  |
| `data.timeline.amountCents` | number | no | auction: the closing (or current) bid; sale: what the buyer paid. |
| `data.timeline.durationSeconds` | number | no | pin: seconds pinned; auction: its length. |
| `data.replayUrl` | string | no |  |

```json
{
  "data": {
    "streamId": "string",
    "title": "string",
    "status": "string",
    "startedAt": "string",
    "endedAt": "string",
    "durationSeconds": 0,
    "peakViewers": 0,
    "avgViewers": 0,
    "watchMinutes": 0,
    "grossCents": 0,
    "netCents": 0,
    "itemsSold": 0,
    "tipsCents": 0,
    "tipsCount": 0,
    "newFollowers": 0,
    "chatMessages": 0,
    "giveawayEntries": 0,
    "points": [
      {
        "minute": 0,
        "at": "string",
        "viewers": 0,
        "salesCents": 0,
        "orders": 0,
        "chatMessages": 0
      }
    ],
    "items": [
      {
        "platformListingId": "string",
        "title": "string",
        "imageUrl": "string",
        "pins": 0,
        "pinnedSeconds": 0,
        "auctions": 0,
        "topBidCents": 0,
        "sold": 0,
        "grossCents": 0,
        "viewersWhileShown": 0,
        "conversion": 0
      }
    ],
    "timeline": [
      {
        "kind": "sale",
        "at": "string",
        "offsetSeconds": 0,
        "platformListingId": "string",
        "title": "string",
        "amountCents": 0,
        "durationSeconds": 0
      }
    ],
    "replayUrl": "string"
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
curl -X GET "https://crossly.net/api/v1/live-streams/{id}/analytics" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/live-streams/{id}/analytics', {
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
    "https://crossly.net/api/v1/live-streams/{id}/analytics",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/live-streams/{id}/analytics", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/live-streams/{id}/analytics');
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

uri = URI('https://crossly.net/api/v1/live-streams/{id}/analytics')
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
    .uri(URI.create("https://crossly.net/api/v1/live-streams/{id}/analytics"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getlivestreamanalytic](https://crossly.net/docs/ref-getlivestreamanalytic). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
