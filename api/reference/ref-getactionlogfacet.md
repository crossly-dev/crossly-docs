<!-- Synced from https://crossly.net/docs/ref-getactionlogfacet.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Filter options of the caller's Activity Log (last 90 days): areas with their actions and counts, the team members who acted, platforms and outcomes.

> Read this page on crossly.net: **[crossly.net/docs/ref-getactionlogfacet](https://crossly.net/docs/ref-getactionlogfacet)**, the always-current version.

## Filter options of the caller's Activity Log (last 90 days): areas with their actions and counts, the team members who acted, platforms and outcomes.

**`GET https://crossly.net/api/v1/action-log/facets`** — Filter options of the caller's Activity Log (last 90 days): areas with their actions and counts, the team members who acted, platforms and outcomes.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `platforms` | string[] | yes | Kept for older clients: distinct values of the last 90 days. |
| `actions` | string[] | yes |  |
| `categories` | string[] | yes |  |
| `areas` | GetActionLogFacetResponseAreas[] | yes | The grouped action filter: every seller area with its registry actions and their 90-day counts. |
| `areas.area` | string | yes |  |
| `areas.label` | string | yes |  |
| `areas.count` | number | yes |  |
| `areas.actions` | object[] | yes |  |
| `actors` | GetActionLogFacetResponseActors[] | yes | "Done by" (team accounts): actors of the last 90 days. |
| `actors.id` | string | yes |  |
| `actors.label` | string | yes |  |
| `actors.count` | number | yes |  |
| `actors.removed` | boolean | yes |  |
| `outcomes` | GetActionLogFacetResponseOutcomes[] | yes |  |
| `outcomes.value` | string | yes |  |
| `outcomes.count` | number | yes |  |
| `platformCounts` | GetActionLogFacetResponsePlatformCounts[] | yes |  |
| `platformCounts.platform` | string | yes |  |
| `platformCounts.count` | number | yes |  |

```json
{
  "platforms": [
    "string"
  ],
  "actions": [
    "string"
  ],
  "categories": [
    "string"
  ],
  "areas": [
    {
      "area": "string",
      "label": "string",
      "count": 0,
      "actions": [
        {}
      ]
    }
  ],
  "actors": [
    {
      "id": "string",
      "label": "string",
      "count": 0,
      "removed": true
    }
  ],
  "outcomes": [
    {
      "value": "string",
      "count": 0
    }
  ],
  "platformCounts": [
    {
      "platform": "string",
      "count": 0
    }
  ]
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
curl -X GET "https://crossly.net/api/v1/action-log/facets" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/action-log/facets', {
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
    "https://crossly.net/api/v1/action-log/facets",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/action-log/facets", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/action-log/facets');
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

uri = URI('https://crossly.net/api/v1/action-log/facets')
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
    .uri(URI.create("https://crossly.net/api/v1/action-log/facets"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getactionlogfacet](https://crossly.net/docs/ref-getactionlogfacet). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
