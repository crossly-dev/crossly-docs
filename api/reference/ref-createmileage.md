<!-- Synced from https://crossly.net/docs/ref-createmileage.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a mileage entry. roundTrip doubles miles (miles is then one way); fromPlaceId/toPlaceId name saved places (miles may be left out when the pair was driven before); repeatWeeklyUntil writes one trip per week up to that date (not past today); sourcingLogRef ties the trip to a sourcing receipt (one trip per receipt, else 409).

> Read this page on crossly.net: **[crossly.net/docs/ref-createmileage](https://crossly.net/docs/ref-createmileage)**, the always-current version.

## Create a mileage entry. roundTrip doubles miles (miles is then one way); fromPlaceId/toPlaceId name saved places (miles may be left out when the pair was driven before); repeatWeeklyUntil writes one trip per week up to that date (not past today); sourcingLogRef ties the trip to a sourcing receipt (one trip per receipt, else 409).

**`POST https://crossly.net/api/v1/mileage`** — Create a mileage entry. roundTrip doubles miles (miles is then one way); fromPlaceId/toPlaceId name saved places (miles may be left out when the pair was driven before); repeatWeeklyUntil writes one trip per week up to that date (not past today); sourcingLogRef ties the trip to a sourcing receipt (one trip per receipt, else 409).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `date` | string | yes |  |
| `purpose` | string | yes |  |
| `miles` |  | no |  |
| `repeatWeeklyUntil` | string | no |  |
| `clientEntryId` | string | no |  |
| `startLocation` | string | no |  |
| `endLocation` | string | no |  |
| `notes` | string | no |  |
| `roundTrip` | boolean | no |  |
| `fromPlaceId` | string | no |  |
| `toPlaceId` | string | no |  |
| `sourcingLogRef` | string | no |  |

```json
{
  "date": "string",
  "purpose": "string",
  "miles": {},
  "repeatWeeklyUntil": "string",
  "clientEntryId": "string",
  "startLocation": "string",
  "endLocation": "string",
  "notes": "string",
  "roundTrip": true,
  "fromPlaceId": "string",
  "toPlaceId": "string",
  "sourcingLogRef": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `miles` | number | yes |  |
| `legMiles` | number | yes |  |
| `date` | string | yes |  |
| `id` | string | yes |  |
| `createdAt` | string | yes |  |
| `userId` | string | yes |  |
| `notes` | string | no |  |
| `purpose` | string | yes |  |
| `startLocation` | string | no |  |
| `endLocation` | string | no |  |
| `clientEntryId` | string | no |  |
| `roundTrip` | boolean | yes |  |
| `fromPlaceId` | string | no |  |
| `toPlaceId` | string | no |  |
| `sourcingLogRef` | string | no |  |
| `seriesId` | string | no |  |
| `occurrences` | number | yes |  |

```json
{
  "miles": 0,
  "legMiles": 0,
  "date": "string",
  "id": "string",
  "createdAt": "2024-01-01T00:00:00Z",
  "userId": "string",
  "notes": "string",
  "purpose": "string",
  "startLocation": "string",
  "endLocation": "string",
  "clientEntryId": "string",
  "roundTrip": true,
  "fromPlaceId": "string",
  "toPlaceId": "string",
  "sourcingLogRef": "string",
  "seriesId": "string",
  "occurrences": 0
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
curl -X POST "https://crossly.net/api/v1/mileage" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"date":"string","purpose":"string","miles":{},"repeatWeeklyUntil":"string","clientEntryId":"string","startLocation":"string","endLocation":"string","notes":"string","roundTrip":true,"fromPlaceId":"string","toPlaceId":"string","sourcingLogRef":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/mileage', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"date":"string","purpose":"string","miles":{},"repeatWeeklyUntil":"string","clientEntryId":"string","startLocation":"string","endLocation":"string","notes":"string","roundTrip":true,"fromPlaceId":"string","toPlaceId":"string","sourcingLogRef":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/mileage",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"date": "string", "purpose": "string", "miles": {}, "repeatWeeklyUntil": "string", "clientEntryId": "string", "startLocation": "string", "endLocation": "string", "notes": "string", "roundTrip": True, "fromPlaceId": "string", "toPlaceId": "string", "sourcingLogRef": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/mileage", strings.NewReader(`{"date":"string","purpose":"string","miles":{},"repeatWeeklyUntil":"string","clientEntryId":"string","startLocation":"string","endLocation":"string","notes":"string","roundTrip":true,"fromPlaceId":"string","toPlaceId":"string","sourcingLogRef":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/mileage');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"date":"string","purpose":"string","miles":{},"repeatWeeklyUntil":"string","clientEntryId":"string","startLocation":"string","endLocation":"string","notes":"string","roundTrip":true,"fromPlaceId":"string","toPlaceId":"string","sourcingLogRef":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/mileage')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"date":"string","purpose":"string","miles":{},"repeatWeeklyUntil":"string","clientEntryId":"string","startLocation":"string","endLocation":"string","notes":"string","roundTrip":true,"fromPlaceId":"string","toPlaceId":"string","sourcingLogRef":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/mileage"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"date\":\"string\",\"purpose\":\"string\",\"miles\":{},\"repeatWeeklyUntil\":\"string\",\"clientEntryId\":\"string\",\"startLocation\":\"string\",\"endLocation\":\"string\",\"notes\":\"string\",\"roundTrip\":true,\"fromPlaceId\":\"string\",\"toPlaceId\":\"string\",\"sourcingLogRef\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createmileage](https://crossly.net/docs/ref-createmileage). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
