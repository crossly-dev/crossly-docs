<!-- Synced from https://crossly.net/docs/ref-getworldworkmine.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Where you work: your seats, applications and your teams’ open jobs.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldworkmine](https://crossly.net/docs/ref-getworldworkmine)**, the always-current version.

## Where you work: your seats, applications and your teams’ open jobs.

**`GET https://crossly.net/api/v1/world/work/mine`** — Where you work: your seats, applications and your teams’ open jobs.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.shifts` | GetWorldWorkMineResponseDataShifts[] | yes |  |
| `data.shifts.id` | string | yes |  |
| `data.shifts.status` | string | yes |  |
| `data.shifts.shift` | object | yes |  |
| `data.shifts.place` | object | yes |  |
| `data.shifts.postingId` | string | no |  |
| `data.shifts.employer` | string | yes |  |
| `data.shifts.presentSeconds` | number | yes |  |
| `data.shifts.checkedInAt` | string | no |  |
| `data.shifts.checkedOutAt` | string | no |  |
| `data.shifts.payCents` | number | no |  |
| `data.shifts.paid` | boolean | yes |  |
| `data.shifts.payFailure` | string | no |  |
| `data.applications` | GetWorldWorkMineResponseDataApplications[] | yes |  |
| `data.applications.id` | string | yes |  |
| `data.applications.status` | string | yes |  |
| `data.applications.appliedAt` | string | yes |  |
| `data.applications.posting` | object | yes |  |
| `data.openJobs` | GetWorldWorkMineResponseDataOpenJobs[] | yes |  |
| `data.openJobs.employer` | object | yes |  |
| `data.openJobs.nextShift` | object | no |  |
| `data.openJobs.openSeats` | number | yes |  |
| `data.openJobs.myApplication` | object | no | The viewer's application, if any. |
| `data.openJobs.description` | string | no |  |
| `data.openJobs.status` | string | yes | One of: `paused` \| `open` \| `closed`. |
| `data.openJobs.id` | string | yes |  |
| `data.openJobs.createdAt` | string | yes |  |
| `data.openJobs.storefrontId` | string | no |  |
| `data.openJobs.title` | string | yes |  |
| `data.openJobs.target` | object | yes |  |
| `data.openJobs.role` | string | yes |  |
| `data.openJobs.endsAt` | string | yes |  |
| `data.openJobs.visibility` | string | yes | One of: `private` \| `public`. |
| `data.openJobs.startsAt` | string | yes |  |
| `data.openJobs.timezone` | string | yes |  |
| `data.openJobs.recurrence` | object | yes |  |
| `data.openJobs.checkIn` | object | yes |  |
| `data.openJobs.breaks` | object | no |  |
| `data.openJobs.pay` | object | yes |  |
| `data.openJobs.noShow` | object | yes |  |
| `data.openJobs.minWorkerRep` | number | no |  |
| `data.openJobs.requiredBadges` | string[] | yes |  |
| `data.openJobs.maxStaff` | number | yes |  |

```json
{
  "data": {
    "shifts": [
      {
        "id": "string",
        "status": "string",
        "shift": {
          "id": "string",
          "title": "string",
          "startsAt": "string",
          "endsAt": "string"
        },
        "place": {
          "slug": "string",
          "name": "string",
          "kind": "string"
        },
        "postingId": "string",
        "employer": "string",
        "presentSeconds": 0,
        "checkedInAt": "string",
        "checkedOutAt": "string",
        "payCents": 0,
        "paid": true,
        "payFailure": "string"
      }
    ],
    "applications": [
      {
        "id": "string",
        "status": "string",
        "appliedAt": "string",
        "posting": {
          "id": "string",
          "storefrontId": "string",
          "target": {},
          "role": "string",
          "title": "string",
          "description": "string",
          "visibility": "private",
          "pay": {},
          "timezone": "string",
          "recurrence": {},
          "startsAt": "string",
          "endsAt": "string",
          "whitelist": {},
          "blacklist": [
            "string"
          ],
          "minWorkerRep": 0,
          "requiredBadges": [
            "string"
          ],
          "maxStaff": 0,
          "autoApprove": {},
          "breaks": {},
          "checkIn": {},
          "noShow": {},
          "notes": "string",
          "status": "paused",
          "createdAt": "string"
        }
      }
    ],
    "openJobs": [
      {
        "employer": {
          "name": "string",
          "score": {}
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
curl -X GET "https://crossly.net/api/v1/world/work/mine" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/work/mine', {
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
    "https://crossly.net/api/v1/world/work/mine",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/work/mine", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/work/mine');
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

uri = URI('https://crossly.net/api/v1/world/work/mine')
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
    .uri(URI.create("https://crossly.net/api/v1/world/work/mine"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldworkmine](https://crossly.net/docs/ref-getworldworkmine). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
