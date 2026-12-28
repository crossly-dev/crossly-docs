<!-- Synced from https://crossly.net/docs/ref-updateautomationsharingschedule.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change a sharing schedule (any setting; the marketplace is fixed), or pause / resume it with enabled.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateautomationsharingschedule](https://crossly.net/docs/ref-updateautomationsharingschedule)**, the always-current version.

## Change a sharing schedule (any setting; the marketplace is fixed), or pause / resume it with enabled.

**`PATCH https://crossly.net/api/v1/automation/sharing-schedules/{id}`** — Change a sharing schedule (any setting; the marketplace is fixed), or pause / resume it with enabled.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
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

Fields: as for `200` of `POST /v1/automation/sharing-schedules`.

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
curl -X PATCH "https://crossly.net/api/v1/automation/sharing-schedules/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"action":"share","source":"party","partyIds":["string"],"order":"top_down","pace":"gentle","perRunCap":0,"dailyCap":0,"window":{"start":"string","end":"string"},"days":[0],"roundsPerDay":0,"timezone":"string","filters":{"priceMinCents":0,"priceMaxCents":0,"minAgeDays":0,"maxAgeDays":0,"category":"string"},"followBack":true,"returnShare":true,"name":"string","enabled":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/automation/sharing-schedules/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"action":"share","source":"party","partyIds":["string"],"order":"top_down","pace":"gentle","perRunCap":0,"dailyCap":0,"window":{"start":"string","end":"string"},"days":[0],"roundsPerDay":0,"timezone":"string","filters":{"priceMinCents":0,"priceMaxCents":0,"minAgeDays":0,"maxAgeDays":0,"category":"string"},"followBack":true,"returnShare":true,"name":"string","enabled":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/automation/sharing-schedules/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"action": "share", "source": "party", "partyIds": ["string"], "order": "top_down", "pace": "gentle", "perRunCap": 0, "dailyCap": 0, "window": {"start": "string", "end": "string"}, "days": [0], "roundsPerDay": 0, "timezone": "string", "filters": {"priceMinCents": 0, "priceMaxCents": 0, "minAgeDays": 0, "maxAgeDays": 0, "category": "string"}, "followBack": True, "returnShare": True, "name": "string", "enabled": True},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/automation/sharing-schedules/{id}", strings.NewReader(`{"action":"share","source":"party","partyIds":["string"],"order":"top_down","pace":"gentle","perRunCap":0,"dailyCap":0,"window":{"start":"string","end":"string"},"days":[0],"roundsPerDay":0,"timezone":"string","filters":{"priceMinCents":0,"priceMaxCents":0,"minAgeDays":0,"maxAgeDays":0,"category":"string"},"followBack":true,"returnShare":true,"name":"string","enabled":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/automation/sharing-schedules/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"action":"share","source":"party","partyIds":["string"],"order":"top_down","pace":"gentle","perRunCap":0,"dailyCap":0,"window":{"start":"string","end":"string"},"days":[0],"roundsPerDay":0,"timezone":"string","filters":{"priceMinCents":0,"priceMaxCents":0,"minAgeDays":0,"maxAgeDays":0,"category":"string"},"followBack":true,"returnShare":true,"name":"string","enabled":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/automation/sharing-schedules/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"action":"share","source":"party","partyIds":["string"],"order":"top_down","pace":"gentle","perRunCap":0,"dailyCap":0,"window":{"start":"string","end":"string"},"days":[0],"roundsPerDay":0,"timezone":"string","filters":{"priceMinCents":0,"priceMaxCents":0,"minAgeDays":0,"maxAgeDays":0,"category":"string"},"followBack":true,"returnShare":true,"name":"string","enabled":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/automation/sharing-schedules/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"action\":\"share\",\"source\":\"party\",\"partyIds\":[\"string\"],\"order\":\"top_down\",\"pace\":\"gentle\",\"perRunCap\":0,\"dailyCap\":0,\"window\":{\"start\":\"string\",\"end\":\"string\"},\"days\":[0],\"roundsPerDay\":0,\"timezone\":\"string\",\"filters\":{\"priceMinCents\":0,\"priceMaxCents\":0,\"minAgeDays\":0,\"maxAgeDays\":0,\"category\":\"string\"},\"followBack\":true,\"returnShare\":true,\"name\":\"string\",\"enabled\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateautomationsharingschedule](https://crossly.net/docs/ref-updateautomationsharingschedule). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
