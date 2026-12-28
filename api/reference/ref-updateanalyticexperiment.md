<!-- Synced from https://crossly.net/docs/ref-updateanalyticexperiment.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Rename an experiment or change its hypothesis, notes or planned end.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateanalyticexperiment](https://crossly.net/docs/ref-updateanalyticexperiment)**, the always-current version.

## Rename an experiment or change its hypothesis, notes or planned end.

**`PATCH https://crossly.net/api/v1/analytics/experiments/{id}`** — Rename an experiment or change its hypothesis, notes or planned end.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes | The experiment id (a uuid; any other id is a 404). |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | no |  |
| `hypothesis` | string | no |  |
| `notes` | string | no |  |
| `plannedEndAt` | string | no |  |

```json
{
  "name": "string",
  "hypothesis": "string",
  "notes": "string",
  "plannedEndAt": "2024-01-01T00:00:00Z"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/analytics/experiments`.

```json
{
  "data": {
    "hypothesis": "string",
    "notes": "string",
    "plannedEndAt": "string",
    "stoppedAt": "string",
    "conclusion": "string",
    "winnerArmId": "string",
    "caveat": "before_after",
    "arms": [
      {
        "id": "string",
        "label": "string",
        "listingId": "string",
        "platformListingId": "string",
        "platform": "string",
        "title": "string",
        "imageUrl": "string",
        "snapshot": {},
        "window": {},
        "exposureDays": 0,
        "views": 0,
        "favorites": 0,
        "offers": 0,
        "sold": true,
        "daysToSale": 0,
        "rates": {}
      }
    ],
    "primary": [
      {
        "metric": "string",
        "a": {},
        "b": {},
        "lift": 0,
        "ci95": [
          0
        ],
        "pValue": 0,
        "verdict": "insufficient",
        "reason": "string",
        "observational": true
      }
    ],
    "guardrails": [
      {
        "metric": "string",
        "a": {},
        "b": {},
        "lift": 0,
        "ci95": [
          0
        ],
        "pValue": 0,
        "verdict": "insufficient",
        "reason": "string",
        "observational": true
      }
    ],
    "daily": [
      {
        "date": "string",
        "armId": "string",
        "views": 0,
        "favorites": 0,
        "offers": 0
      }
    ],
    "recommendation": {
      "action": "keep_running",
      "text": "string"
    },
    "status": "draft",
    "id": "string",
    "kind": "split",
    "name": "string",
    "verdict": "insufficient",
    "field": "marketplace",
    "primaryMetric": "sale",
    "startedAt": "string",
    "daysRunning": 0,
    "winnerLabel": "string"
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
curl -X PATCH "https://crossly.net/api/v1/analytics/experiments/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","hypothesis":"string","notes":"string","plannedEndAt":"2024-01-01T00:00:00Z"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/experiments/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","hypothesis":"string","notes":"string","plannedEndAt":"2024-01-01T00:00:00Z"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/analytics/experiments/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "hypothesis": "string", "notes": "string", "plannedEndAt": "2024-01-01T00:00:00Z"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/analytics/experiments/{id}", strings.NewReader(`{"name":"string","hypothesis":"string","notes":"string","plannedEndAt":"2024-01-01T00:00:00Z"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/experiments/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","hypothesis":"string","notes":"string","plannedEndAt":"2024-01-01T00:00:00Z"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/analytics/experiments/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","hypothesis":"string","notes":"string","plannedEndAt":"2024-01-01T00:00:00Z"}'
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/experiments/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"name\":\"string\",\"hypothesis\":\"string\",\"notes\":\"string\",\"plannedEndAt\":\"2024-01-01T00:00:00Z\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateanalyticexperiment](https://crossly.net/docs/ref-updateanalyticexperiment). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
