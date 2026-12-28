<!-- Synced from https://crossly.net/docs/ref-listworldjobboard.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The public Job Board, filterable.

> Read this page on crossly.net: **[crossly.net/docs/ref-listworldjobboard](https://crossly.net/docs/ref-listworldjobboard)**, the always-current version.

## The public Job Board, filterable.

**`GET https://crossly.net/api/v1/world/jobs/board`** — The public Job Board, filterable.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `role` | query | string | no |  |
| `rail` | query | string | no |  |
| `basis` | query | string | no |  |
| `place` | query | string | no |  |
| `minPayCents` | query | number | no |  |
| `minEmployerRep` | query | number | no |  |
| `after` | query | string | no |  |
| `before` | query | string | no |  |
| `q` | query | string | no |  |
| `sort` | query | string | no |  |
| `limit` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWorldJobBoardItem[] | yes | The rows. |
| `data.employer` | object | yes |  |
| `data.employer.name` | string | yes |  |
| `data.employer.score` | object | yes |  |
| `data.nextShift` | object | no |  |
| `data.nextShift.startsAt` | string | yes |  |
| `data.nextShift.endsAt` | string | yes |  |
| `data.openSeats` | number | yes |  |
| `data.myApplication` | object | no | The viewer's application, if any. |
| `data.myApplication.id` | string | yes |  |
| `data.myApplication.status` | string | yes |  |
| `data.description` | string | no |  |
| `data.status` | string | yes | One of: `paused` \| `open` \| `closed`. |
| `data.id` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.storefrontId` | string | no |  |
| `data.title` | string | yes |  |
| `data.target` | object | yes |  |
| `data.target.kind` | string | yes |  |
| `data.target.id` | string | yes |  |
| `data.target.slug` | string | yes |  |
| `data.target.name` | string | yes |  |
| `data.role` | string | yes |  |
| `data.endsAt` | string | yes |  |
| `data.visibility` | string | yes | One of: `private` \| `public`. |
| `data.startsAt` | string | yes |  |
| `data.timezone` | string | yes |  |
| `data.recurrence` | object | yes |  |
| `data.recurrence.freq` | string | yes | One of: `weekly` \| `none`. |
| `data.recurrence.days` | number[] | no | 0 = Sunday ... 6 = Saturday, in the posting's timezone. |
| `data.recurrence.until` | string | no | Last day (YYYY-MM-DD, inclusive, in the posting's timezone). |
| `data.recurrence.count` | number | no | Or: stop after this many shifts. |
| `data.checkIn` | object | yes |  |
| `data.checkIn.graceMinutes` | number | yes |  |
| `data.checkIn.presenceRatio` | number | yes |  |
| `data.checkIn.requireCheckIn` | boolean | yes |  |
| `data.breaks` | object | no |  |
| `data.breaks.everyMinutes` | number | yes |  |
| `data.breaks.minutes` | number | yes |  |
| `data.breaks.paid` | boolean | yes |  |
| `data.pay` | object | yes |  |
| `data.pay.rail` | string | yes | One of: `cash` \| `cbx` \| `bucks`. |
| `data.pay.basis` | string | yes | One of: `shift` \| `hour` \| `commission`. |
| `data.pay.cents` | number | no | hour / shift: whole cents. |
| `data.pay.bps` | number | no | commission: basis points of the attributed sales (100 = 1%). |
| `data.noShow` | object | yes |  |
| `data.noShow.penaltyRep` | number | yes |  |
| `data.noShow.strikesToBlock` | number | yes |  |
| `data.minWorkerRep` | number | no |  |
| `data.requiredBadges` | string[] | yes |  |
| `data.maxStaff` | number | yes |  |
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
      "employer": {
        "name": "string",
        "score": {
          "stars": 0,
          "tenths": 0,
          "count": 0,
          "isNew": true
        }
      },
      "nextShift": {
        "startsAt": "string",
        "endsAt": "string"
      },
      "openSeats": 0,
      "myApplication": {
        "id": "string",
        "status": "string"
      },
      "description": "string",
      "status": "paused",
      "id": "string",
      "createdAt": "string",
      "storefrontId": "string",
      "title": "string",
      "target": {
        "kind": "string",
        "id": "string",
        "slug": "string",
        "name": "string"
      },
      "role": "string",
      "endsAt": "string",
      "visibility": "private",
      "startsAt": "string",
      "timezone": "string",
      "recurrence": {
        "freq": "weekly",
        "days": [
          0
        ],
        "until": "string",
        "count": 0
      },
      "checkIn": {
        "graceMinutes": 0,
        "presenceRatio": 0,
        "requireCheckIn": true
      },
      "breaks": {
        "everyMinutes": 0,
        "minutes": 0,
        "paid": true
      },
      "pay": {
        "rail": "cash",
        "basis": "shift",
        "cents": 0,
        "bps": 0
      },
      "noShow": {
        "penaltyRep": 0,
        "strikesToBlock": 0
      },
      "minWorkerRep": 0,
      "requiredBadges": [
        "string"
      ],
      "maxStaff": 0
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
curl -X GET "https://crossly.net/api/v1/world/jobs/board" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/jobs/board', {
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
    "https://crossly.net/api/v1/world/jobs/board",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/jobs/board", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/jobs/board');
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

uri = URI('https://crossly.net/api/v1/world/jobs/board')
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
    .uri(URI.create("https://crossly.net/api/v1/world/jobs/board"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listworldjobboard](https://crossly.net/docs/ref-listworldjobboard). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
