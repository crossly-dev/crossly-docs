<!-- Synced from https://crossly.net/docs/ref-updateworldstaffposting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Replace a posting; its future unstaffed shifts are re-made.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateworldstaffposting](https://crossly.net/docs/ref-updateworldstaffposting)**, the always-current version.

## Replace a posting; its future unstaffed shifts are re-made.

**`PUT https://crossly.net/api/v1/world/staff/postings/{id}`** — Replace a posting; its future unstaffed shifts are re-made.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `targetKind` | string | yes | One of: `showroom` \| `convention` \| `stall`. |
| `targetId` | string | yes |  |
| `role` | string | yes | One of: `host` \| `stock` \| `floor` \| `appraiser` \| `greeter` \| `cashier` \| `stylist` \| `security`. |
| `title` | string | yes |  |
| `visibility` | string | yes | One of: `private` \| `public`. |
| `pay` | object | yes |  |
| `pay.rail` | string | yes | One of: `cash` \| `cbx` \| `bucks`. |
| `pay.basis` | string | yes | One of: `shift` \| `hour` \| `commission`. |
| `pay.cents` | number | no |  |
| `pay.bps` | number | no |  |
| `timezone` | string | yes |  |
| `recurrence` | object | yes |  |
| `recurrence.freq` | string | yes | One of: `weekly` \| `none`. |
| `recurrence.days` | number[] | no |  |
| `recurrence.until` | string | no |  |
| `recurrence.count` | number | no |  |
| `startsAt` | string | yes |  |
| `endsAt` | string | yes |  |
| `maxStaff` | number | yes |  |
| `description` | string | no |  |
| `whitelist` | object | no |  |
| `whitelist.mode` | string | yes | One of: `team` \| `anyone` \| `people`. |
| `whitelist.userIds` | string[] | no |  |
| `blacklist` | string[] | no |  |
| `minWorkerRep` | number | no |  |
| `requiredBadges` | string[] | no |  |
| `autoApprove` | object | no |  |
| `autoApprove.minRep` | number | no |  |
| `autoApprove.teamMembers` | boolean | no |  |
| `autoApprove.previousWorkers` | boolean | no |  |
| `breaks` | object | no |  |
| `breaks.everyMinutes` | number | yes |  |
| `breaks.minutes` | number | yes |  |
| `breaks.paid` | boolean | yes |  |
| `checkIn` | object | no |  |
| `checkIn.graceMinutes` | number | yes |  |
| `checkIn.presenceRatio` | number | yes |  |
| `checkIn.requireCheckIn` | boolean | yes |  |
| `noShow` | object | no |  |
| `noShow.penaltyRep` | number | yes |  |
| `noShow.strikesToBlock` | number | yes |  |
| `notes` | string | no |  |

```json
{
  "targetKind": "showroom",
  "targetId": "string",
  "role": "host",
  "title": "string",
  "visibility": "private",
  "pay": {
    "rail": "cash",
    "basis": "shift",
    "cents": 0,
    "bps": 0
  },
  "timezone": "string",
  "recurrence": {
    "freq": "weekly",
    "days": [
      0
    ],
    "until": "string",
    "count": 0
  },
  "startsAt": "string",
  "endsAt": "string",
  "maxStaff": 0,
  "description": "string",
  "whitelist": {
    "mode": "team",
    "userIds": [
      "string"
    ]
  },
  "blacklist": [
    "string"
  ],
  "minWorkerRep": 0,
  "requiredBadges": [
    "string"
  ],
  "autoApprove": {
    "minRep": 0,
    "teamMembers": true,
    "previousWorkers": true
  },
  "breaks": {
    "everyMinutes": 0,
    "minutes": 0,
    "paid": true
  },
  "checkIn": {
    "graceMinutes": 0,
    "presenceRatio": 0,
    "requireCheckIn": true
  },
  "noShow": {
    "penaltyRep": 0,
    "strikesToBlock": 0
  },
  "notes": "string"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/world/staff/postings`.

```json
{
  "data": {
    "id": "string",
    "storefrontId": "string",
    "target": {
      "kind": "string",
      "id": "string",
      "slug": "string",
      "name": "string"
    },
    "role": "string",
    "title": "string",
    "description": "string",
    "visibility": "private",
    "pay": {
      "rail": "cash",
      "basis": "shift",
      "cents": 0,
      "bps": 0
    },
    "timezone": "string",
    "recurrence": {
      "freq": "weekly",
      "days": [
        0
      ],
      "until": "string",
      "count": 0
    },
    "startsAt": "string",
    "endsAt": "string",
    "whitelist": {
      "mode": "team",
      "userIds": [
        "string"
      ]
    },
    "blacklist": [
      "string"
    ],
    "minWorkerRep": 0,
    "requiredBadges": [
      "string"
    ],
    "maxStaff": 0,
    "autoApprove": {
      "minRep": 0,
      "teamMembers": true,
      "previousWorkers": true
    },
    "breaks": {
      "everyMinutes": 0,
      "minutes": 0,
      "paid": true
    },
    "checkIn": {
      "graceMinutes": 0,
      "presenceRatio": 0,
      "requireCheckIn": true
    },
    "noShow": {
      "penaltyRep": 0,
      "strikesToBlock": 0
    },
    "notes": "string",
    "status": "paused",
    "createdAt": "string"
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
curl -X PUT "https://crossly.net/api/v1/world/staff/postings/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"targetKind":"showroom","targetId":"string","role":"host","title":"string","visibility":"private","pay":{"rail":"cash","basis":"shift","cents":0,"bps":0},"timezone":"string","recurrence":{"freq":"weekly","days":[0],"until":"string","count":0},"startsAt":"string","endsAt":"string","maxStaff":0,"description":"string","whitelist":{"mode":"team","userIds":["string"]},"blacklist":["string"],"minWorkerRep":0,"requiredBadges":["string"],"autoApprove":{"minRep":0,"teamMembers":true,"previousWorkers":true},"breaks":{"everyMinutes":0,"minutes":0,"paid":true},"checkIn":{"graceMinutes":0,"presenceRatio":0,"requireCheckIn":true},"noShow":{"penaltyRep":0,"strikesToBlock":0},"notes":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/staff/postings/{id}', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"targetKind":"showroom","targetId":"string","role":"host","title":"string","visibility":"private","pay":{"rail":"cash","basis":"shift","cents":0,"bps":0},"timezone":"string","recurrence":{"freq":"weekly","days":[0],"until":"string","count":0},"startsAt":"string","endsAt":"string","maxStaff":0,"description":"string","whitelist":{"mode":"team","userIds":["string"]},"blacklist":["string"],"minWorkerRep":0,"requiredBadges":["string"],"autoApprove":{"minRep":0,"teamMembers":true,"previousWorkers":true},"breaks":{"everyMinutes":0,"minutes":0,"paid":true},"checkIn":{"graceMinutes":0,"presenceRatio":0,"requireCheckIn":true},"noShow":{"penaltyRep":0,"strikesToBlock":0},"notes":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/world/staff/postings/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"targetKind": "showroom", "targetId": "string", "role": "host", "title": "string", "visibility": "private", "pay": {"rail": "cash", "basis": "shift", "cents": 0, "bps": 0}, "timezone": "string", "recurrence": {"freq": "weekly", "days": [0], "until": "string", "count": 0}, "startsAt": "string", "endsAt": "string", "maxStaff": 0, "description": "string", "whitelist": {"mode": "team", "userIds": ["string"]}, "blacklist": ["string"], "minWorkerRep": 0, "requiredBadges": ["string"], "autoApprove": {"minRep": 0, "teamMembers": True, "previousWorkers": True}, "breaks": {"everyMinutes": 0, "minutes": 0, "paid": True}, "checkIn": {"graceMinutes": 0, "presenceRatio": 0, "requireCheckIn": True}, "noShow": {"penaltyRep": 0, "strikesToBlock": 0}, "notes": "string"},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/world/staff/postings/{id}", strings.NewReader(`{"targetKind":"showroom","targetId":"string","role":"host","title":"string","visibility":"private","pay":{"rail":"cash","basis":"shift","cents":0,"bps":0},"timezone":"string","recurrence":{"freq":"weekly","days":[0],"until":"string","count":0},"startsAt":"string","endsAt":"string","maxStaff":0,"description":"string","whitelist":{"mode":"team","userIds":["string"]},"blacklist":["string"],"minWorkerRep":0,"requiredBadges":["string"],"autoApprove":{"minRep":0,"teamMembers":true,"previousWorkers":true},"breaks":{"everyMinutes":0,"minutes":0,"paid":true},"checkIn":{"graceMinutes":0,"presenceRatio":0,"requireCheckIn":true},"noShow":{"penaltyRep":0,"strikesToBlock":0},"notes":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/staff/postings/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"targetKind":"showroom","targetId":"string","role":"host","title":"string","visibility":"private","pay":{"rail":"cash","basis":"shift","cents":0,"bps":0},"timezone":"string","recurrence":{"freq":"weekly","days":[0],"until":"string","count":0},"startsAt":"string","endsAt":"string","maxStaff":0,"description":"string","whitelist":{"mode":"team","userIds":["string"]},"blacklist":["string"],"minWorkerRep":0,"requiredBadges":["string"],"autoApprove":{"minRep":0,"teamMembers":true,"previousWorkers":true},"breaks":{"everyMinutes":0,"minutes":0,"paid":true},"checkIn":{"graceMinutes":0,"presenceRatio":0,"requireCheckIn":true},"noShow":{"penaltyRep":0,"strikesToBlock":0},"notes":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/world/staff/postings/{id}')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"targetKind":"showroom","targetId":"string","role":"host","title":"string","visibility":"private","pay":{"rail":"cash","basis":"shift","cents":0,"bps":0},"timezone":"string","recurrence":{"freq":"weekly","days":[0],"until":"string","count":0},"startsAt":"string","endsAt":"string","maxStaff":0,"description":"string","whitelist":{"mode":"team","userIds":["string"]},"blacklist":["string"],"minWorkerRep":0,"requiredBadges":["string"],"autoApprove":{"minRep":0,"teamMembers":true,"previousWorkers":true},"breaks":{"everyMinutes":0,"minutes":0,"paid":true},"checkIn":{"graceMinutes":0,"presenceRatio":0,"requireCheckIn":true},"noShow":{"penaltyRep":0,"strikesToBlock":0},"notes":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/world/staff/postings/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"targetKind\":\"showroom\",\"targetId\":\"string\",\"role\":\"host\",\"title\":\"string\",\"visibility\":\"private\",\"pay\":{\"rail\":\"cash\",\"basis\":\"shift\",\"cents\":0,\"bps\":0},\"timezone\":\"string\",\"recurrence\":{\"freq\":\"weekly\",\"days\":[0],\"until\":\"string\",\"count\":0},\"startsAt\":\"string\",\"endsAt\":\"string\",\"maxStaff\":0,\"description\":\"string\",\"whitelist\":{\"mode\":\"team\",\"userIds\":[\"string\"]},\"blacklist\":[\"string\"],\"minWorkerRep\":0,\"requiredBadges\":[\"string\"],\"autoApprove\":{\"minRep\":0,\"teamMembers\":true,\"previousWorkers\":true},\"breaks\":{\"everyMinutes\":0,\"minutes\":0,\"paid\":true},\"checkIn\":{\"graceMinutes\":0,\"presenceRatio\":0,\"requireCheckIn\":true},\"noShow\":{\"penaltyRep\":0,\"strikesToBlock\":0},\"notes\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateworldstaffposting](https://crossly.net/docs/ref-updateworldstaffposting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
