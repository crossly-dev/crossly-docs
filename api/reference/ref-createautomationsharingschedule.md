<!-- Synced from https://crossly.net/docs/ref-createautomationsharingschedule.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a sharing schedule for one marketplace: action (share | bump), source (closet | party with partyIds), order, pace, perRunCap, dailyCap, window { start, end }, days (0 = Sunday), roundsPerDay, timezone, filters, followBack, returnShare. Unsent settings default; it starts on unless enabled is false.

> Read this page on crossly.net: **[crossly.net/docs/ref-createautomationsharingschedule](https://crossly.net/docs/ref-createautomationsharingschedule)**, the always-current version.

## Create a sharing schedule for one marketplace: action (share | bump), source (closet | party with partyIds), order, pace, perRunCap, dailyCap, window { start, end }, days (0 = Sunday), roundsPerDay, timezone, filters, followBack, returnShare. Unsent settings default; it starts on unless enabled is false.

**`POST https://crossly.net/api/v1/automation/sharing-schedules`** — Create a sharing schedule for one marketplace: action (share | bump), source (closet | party with partyIds), order, pace, perRunCap, dailyCap, window { start, end }, days (0 = Sunday), roundsPerDay, timezone, filters, followBack, returnShare. Unsent settings default; it starts on unless enabled is false.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `platform` | string | yes |  |
| `action` | string | no | One of: `share` \| `bump`. |
| `source` | string | no | One of: `party` \| `closet`. |
| `partyIds` | string[] | no |  |
| `order` | string | no | One of: `top_down` \| `bottom_up` \| `random` \| `price_low_high` \| `price_high_low`. |
| `pace` | string | no | One of: `gentle` \| `steady` \| `brisk` \| `fast`. |
| `perRunCap` | number | no |  |
| `dailyCap` | number | no |  |
| `window` | object | no |  |
| `window.start` | string | yes |  |
| `window.end` | string | yes |  |
| `days` | number[] | no |  |
| `roundsPerDay` | number | no |  |
| `timezone` | string | no |  |
| `filters` | object | no |  |
| `filters.priceMinCents` | number | no |  |
| `filters.priceMaxCents` | number | no |  |
| `filters.minAgeDays` | number | no |  |
| `filters.maxAgeDays` | number | no |  |
| `filters.category` | string | no |  |
| `followBack` | boolean | no |  |
| `returnShare` | boolean | no |  |
| `name` | string | no |  |
| `enabled` | boolean | no |  |

```json
{
  "platform": "string",
  "action": "share",
  "source": "party",
  "partyIds": [
    "string"
  ],
  "order": "top_down",
  "pace": "gentle",
  "perRunCap": 0,
  "dailyCap": 0,
  "window": {
    "start": "string",
    "end": "string"
  },
  "days": [
    0
  ],
  "roundsPerDay": 0,
  "timezone": "string",
  "filters": {
    "priceMinCents": 0,
    "priceMaxCents": 0,
    "minAgeDays": 0,
    "maxAgeDays": 0,
    "category": "string"
  },
  "followBack": true,
  "returnShare": true,
  "name": "string",
  "enabled": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.platform` | string | yes |  |
| `data.platformName` | string | yes |  |
| `data.config` | object | yes |  |
| `data.config.action` | string | yes | One of: `share` \| `bump`. |
| `data.config.source` | string | yes | One of: `party` \| `closet`. |
| `data.config.partyIds` | string[] | yes | Poshmark party (event) ids; only with source 'party'. |
| `data.config.order` | string | yes | One of: `top_down` \| `bottom_up` \| `random` \| `price_low_high` \| `price_high_low`. |
| `data.config.pace` | string | yes | One of: `gentle` \| `steady` \| `brisk` \| `fast`. |
| `data.config.perRunCap` | number | yes | At most this many listings per round. |
| `data.config.dailyCap` | number | no | At most this many per day across the rounds; null = rounds × perRunCap. |
| `data.config.window` | object | yes |  |
| `data.config.days` | number[] | yes | Weekdays it runs on, 0 = Sunday. |
| `data.config.roundsPerDay` | number | yes |  |
| `data.config.timezone` | string | yes | IANA zone the window is in. |
| `data.config.filters` | object | yes |  |
| `data.config.followBack` | boolean | yes |  |
| `data.config.returnShare` | boolean | yes |  |
| `data.summary` | string | yes |  |
| `data.roundTimes` | string[] | yes | The round times the workflow fires at. |
| `data.perRound` | number | yes | Listings per round after the daily cap. |
| `data.enabled` | boolean | yes | The workflow's `active` flag (pausing in Workflows is the same switch). |
| `data.pausedReason` | string | no | Set when Crossly paused it (an account it needs disconnected). |
| `data.workflowId` | string | yes |  |
| `data.lastRunAt` | string | no |  |
| `data.lastRunStatus` | string | no |  |
| `data.nextRunAt` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "name": "string",
    "platform": "string",
    "platformName": "string",
    "config": {
      "action": "share",
      "source": "party",
      "partyIds": [
        "string"
      ],
      "order": "top_down",
      "pace": "gentle",
      "perRunCap": 0,
      "dailyCap": 0,
      "window": {
        "start": "string",
        "end": "string"
      },
      "days": [
        0
      ],
      "roundsPerDay": 0,
      "timezone": "string",
      "filters": {
        "priceMinCents": 0,
        "priceMaxCents": 0,
        "minAgeDays": 0,
        "maxAgeDays": 0,
        "category": "string"
      },
      "followBack": true,
      "returnShare": true
    },
    "summary": "string",
    "roundTimes": [
      "string"
    ],
    "perRound": 0,
    "enabled": true,
    "pausedReason": "string",
    "workflowId": "string",
    "lastRunAt": "string",
    "lastRunStatus": "string",
    "nextRunAt": "string",
    "createdAt": "string",
    "updatedAt": "string"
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
curl -X POST "https://crossly.net/api/v1/automation/sharing-schedules" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"platform":"string","action":"share","source":"party","partyIds":["string"],"order":"top_down","pace":"gentle","perRunCap":0,"dailyCap":0,"window":{"start":"string","end":"string"},"days":[0],"roundsPerDay":0,"timezone":"string","filters":{"priceMinCents":0,"priceMaxCents":0,"minAgeDays":0,"maxAgeDays":0,"category":"string"},"followBack":true,"returnShare":true,"name":"string","enabled":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/automation/sharing-schedules', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"platform":"string","action":"share","source":"party","partyIds":["string"],"order":"top_down","pace":"gentle","perRunCap":0,"dailyCap":0,"window":{"start":"string","end":"string"},"days":[0],"roundsPerDay":0,"timezone":"string","filters":{"priceMinCents":0,"priceMaxCents":0,"minAgeDays":0,"maxAgeDays":0,"category":"string"},"followBack":true,"returnShare":true,"name":"string","enabled":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/automation/sharing-schedules",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"platform": "string", "action": "share", "source": "party", "partyIds": ["string"], "order": "top_down", "pace": "gentle", "perRunCap": 0, "dailyCap": 0, "window": {"start": "string", "end": "string"}, "days": [0], "roundsPerDay": 0, "timezone": "string", "filters": {"priceMinCents": 0, "priceMaxCents": 0, "minAgeDays": 0, "maxAgeDays": 0, "category": "string"}, "followBack": True, "returnShare": True, "name": "string", "enabled": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/automation/sharing-schedules", strings.NewReader(`{"platform":"string","action":"share","source":"party","partyIds":["string"],"order":"top_down","pace":"gentle","perRunCap":0,"dailyCap":0,"window":{"start":"string","end":"string"},"days":[0],"roundsPerDay":0,"timezone":"string","filters":{"priceMinCents":0,"priceMaxCents":0,"minAgeDays":0,"maxAgeDays":0,"category":"string"},"followBack":true,"returnShare":true,"name":"string","enabled":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/automation/sharing-schedules');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"platform":"string","action":"share","source":"party","partyIds":["string"],"order":"top_down","pace":"gentle","perRunCap":0,"dailyCap":0,"window":{"start":"string","end":"string"},"days":[0],"roundsPerDay":0,"timezone":"string","filters":{"priceMinCents":0,"priceMaxCents":0,"minAgeDays":0,"maxAgeDays":0,"category":"string"},"followBack":true,"returnShare":true,"name":"string","enabled":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/automation/sharing-schedules')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"platform":"string","action":"share","source":"party","partyIds":["string"],"order":"top_down","pace":"gentle","perRunCap":0,"dailyCap":0,"window":{"start":"string","end":"string"},"days":[0],"roundsPerDay":0,"timezone":"string","filters":{"priceMinCents":0,"priceMaxCents":0,"minAgeDays":0,"maxAgeDays":0,"category":"string"},"followBack":true,"returnShare":true,"name":"string","enabled":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/automation/sharing-schedules"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"platform\":\"string\",\"action\":\"share\",\"source\":\"party\",\"partyIds\":[\"string\"],\"order\":\"top_down\",\"pace\":\"gentle\",\"perRunCap\":0,\"dailyCap\":0,\"window\":{\"start\":\"string\",\"end\":\"string\"},\"days\":[0],\"roundsPerDay\":0,\"timezone\":\"string\",\"filters\":{\"priceMinCents\":0,\"priceMaxCents\":0,\"minAgeDays\":0,\"maxAgeDays\":0,\"category\":\"string\"},\"followBack\":true,\"returnShare\":true,\"name\":\"string\",\"enabled\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createautomationsharingschedule](https://crossly.net/docs/ref-createautomationsharingschedule). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
