<!-- Synced from https://crossly.net/docs/ref-getworldtrialleaderboard.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A Time Trials course's boards, as the board beside it in the Commons shows them: data.course, week, weekly (this week's ten fastest: rank, name, short, named, ms, at) and allTime (the ten fastest ever, each person once). A name shows only for somebody who chose to be seen by name in the world; everyone else is "A player". 404 for an unknown course; course 1 is commons-loop.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldtrialleaderboard](https://crossly.net/docs/ref-getworldtrialleaderboard)**, the always-current version.

## A Time Trials course's boards, as the board beside it in the Commons shows them: data.course, week, weekly (this week's ten fastest: rank, name, short, named, ms, at) and allTime (the ten fastest ever, each person once). A name shows only for somebody who chose to be seen by name in the world; everyone else is "A player". 404 for an unknown course; course 1 is commons-loop.

**`GET https://crossly.net/api/v1/world/trials/{course}/leaderboard`** — A Time Trials course's boards, as the board beside it in the Commons shows them: data.course, week, weekly (this week's ten fastest: rank, name, short, named, ms, at) and allTime (the ten fastest ever, each person once). A name shows only for somebody who chose to be seen by name in the world; everyone else is "A player". 404 for an unknown course; course 1 is commons-loop.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `course` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.course` | object | yes |  |
| `data.course.id` | string | yes |  |
| `data.course.name` | string | yes |  |
| `data.course.parMs` | number | yes |  |
| `data.course.rings` | number | yes |  |
| `data.course.lengthM` | number | yes |  |
| `data.week` | string | yes | The week shown (its Monday, YYYY-MM-DD). |
| `data.weekly` | GetWorldTrialLeaderboardResponseDataWeekly[] | yes |  |
| `data.weekly.rank` | number | yes |  |
| `data.weekly.name` | string | yes | Their room name, only when they chose to be named (leaderboards.ts ANONYMOUS_PLAYER otherwise). |
| `data.weekly.short` | string | yes | `name` as the board draws it: ASCII, short. |
| `data.weekly.named` | boolean | yes |  |
| `data.weekly.ms` | number | yes |  |
| `data.weekly.at` | string | yes | When it was set (ISO). |
| `data.allTime` | GetWorldTrialLeaderboardResponseDataWeekly[] | yes |  |
| `data.allTime.rank` | number | yes |  |
| `data.allTime.name` | string | yes | Their room name, only when they chose to be named (leaderboards.ts ANONYMOUS_PLAYER otherwise). |
| `data.allTime.short` | string | yes | `name` as the board draws it: ASCII, short. |
| `data.allTime.named` | boolean | yes |  |
| `data.allTime.ms` | number | yes |  |
| `data.allTime.at` | string | yes | When it was set (ISO). |

```json
{
  "data": {
    "course": {
      "id": "string",
      "name": "string",
      "parMs": 0,
      "rings": 0,
      "lengthM": 0
    },
    "week": "string",
    "weekly": [
      {
        "rank": 0,
        "name": "string",
        "short": "string",
        "named": true,
        "ms": 0,
        "at": "string"
      }
    ],
    "allTime": [
      {
        "rank": 0,
        "name": "string",
        "short": "string",
        "named": true,
        "ms": 0,
        "at": "string"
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
curl -X GET "https://crossly.net/api/v1/world/trials/{course}/leaderboard" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/trials/{course}/leaderboard', {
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
    "https://crossly.net/api/v1/world/trials/{course}/leaderboard",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/trials/{course}/leaderboard", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/trials/{course}/leaderboard');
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

uri = URI('https://crossly.net/api/v1/world/trials/{course}/leaderboard')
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
    .uri(URI.create("https://crossly.net/api/v1/world/trials/{course}/leaderboard"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldtrialleaderboard](https://crossly.net/docs/ref-getworldtrialleaderboard). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
