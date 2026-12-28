<!-- Synced from https://crossly.net/docs/ref-updatemileage.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Update a mileage entry. Toggling roundTrip without miles keeps the one-way leg and recomputes the total.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatemileage](https://crossly.net/docs/ref-updatemileage)**, the always-current version.

## Update a mileage entry. Toggling roundTrip without miles keeps the one-way leg and recomputes the total.

**`PATCH https://crossly.net/api/v1/mileage/{id}`** — Update a mileage entry. Toggling roundTrip without miles keeps the one-way leg and recomputes the total.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `date` | string | no |  |
| `miles` |  | no | One way when `roundTrip`; the trip's total otherwise. Optional when both places are given and driven before. |
| `purpose` | string | no |  |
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
  "miles": {},
  "purpose": "string",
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
  "seriesId": "string"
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
curl -X PATCH "https://crossly.net/api/v1/mileage/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"date":"string","miles":{},"purpose":"string","startLocation":"string","endLocation":"string","notes":"string","roundTrip":true,"fromPlaceId":"string","toPlaceId":"string","sourcingLogRef":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/mileage/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"date":"string","miles":{},"purpose":"string","startLocation":"string","endLocation":"string","notes":"string","roundTrip":true,"fromPlaceId":"string","toPlaceId":"string","sourcingLogRef":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/mileage/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"date": "string", "miles": {}, "purpose": "string", "startLocation": "string", "endLocation": "string", "notes": "string", "roundTrip": True, "fromPlaceId": "string", "toPlaceId": "string", "sourcingLogRef": "string"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/mileage/{id}", strings.NewReader(`{"date":"string","miles":{},"purpose":"string","startLocation":"string","endLocation":"string","notes":"string","roundTrip":true,"fromPlaceId":"string","toPlaceId":"string","sourcingLogRef":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/mileage/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"date":"string","miles":{},"purpose":"string","startLocation":"string","endLocation":"string","notes":"string","roundTrip":true,"fromPlaceId":"string","toPlaceId":"string","sourcingLogRef":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/mileage/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"date":"string","miles":{},"purpose":"string","startLocation":"string","endLocation":"string","notes":"string","roundTrip":true,"fromPlaceId":"string","toPlaceId":"string","sourcingLogRef":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/mileage/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"date\":\"string\",\"miles\":{},\"purpose\":\"string\",\"startLocation\":\"string\",\"endLocation\":\"string\",\"notes\":\"string\",\"roundTrip\":true,\"fromPlaceId\":\"string\",\"toPlaceId\":\"string\",\"sourcingLogRef\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatemileage](https://crossly.net/docs/ref-updatemileage). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
