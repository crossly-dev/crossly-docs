<!-- Synced from https://crossly.net/docs/ref-getworldconventionhall.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The hall design (booths, stage, signs, entrance, kiosk), its version and any problems.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldconventionhall](https://crossly.net/docs/ref-getworldconventionhall)**, the always-current version.

## The hall design (booths, stage, signs, entrance, kiosk), its version and any problems.

**`GET https://crossly.net/api/v1/world/conventions/{id}/hall`** — The hall design (booths, stage, signs, entrance, kiosk), its version and any problems.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `doc` | object | no |  |
| `doc.target` | string | yes |  |
| `doc.version` | string | yes |  |
| `doc.objects` | GetWorldConventionHallResponseDocObjects[] | yes |  |
| `doc.objects.id` | string | yes |  |
| `doc.objects.kind` | string | yes | One of: `stage` \| `booth` \| `sign` \| `kiosk` \| `entrance`. |
| `doc.objects.position` | number[] | yes |  |
| `doc.objects.rotationY` | number | yes |  |
| `doc.objects.props` | object | yes | booth: {tierId, boothKey}; sign: {text}; others: {}. |
| `version` | number | yes |  |
| `context` | object | yes |  |
| `context.widthM` | number | yes |  |
| `context.depthM` | number | yes |  |
| `context.tiers` | GetWorldConventionHallResponseContextTiers[] | yes |  |
| `context.tiers.id` | string | yes |  |
| `context.tiers.size` | string | yes | One of: `small` \| `large` \| `medium`. |
| `context.tiers.count` | number | yes |  |
| `context.tiers.name` | string | no |  |
| `problems` | GetWorldConventionHallResponseProblems[] | yes |  |
| `problems.objectId` | string | no |  |
| `problems.level` | string | yes | 'error' refuses the save; 'warning' saves and says so. One of: `error` \| `warning`. |
| `problems.message` | string | yes |  |

```json
{
  "doc": {
    "target": "string",
    "version": "string",
    "objects": [
      {
        "id": "string",
        "kind": "stage",
        "position": [
          0
        ],
        "rotationY": 0,
        "props": {}
      }
    ]
  },
  "version": 0,
  "context": {
    "widthM": 0,
    "depthM": 0,
    "tiers": [
      {
        "id": "string",
        "size": "small",
        "count": 0,
        "name": "string"
      }
    ]
  },
  "problems": [
    {
      "objectId": "string",
      "level": "error",
      "message": "string"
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
curl -X GET "https://crossly.net/api/v1/world/conventions/{id}/hall" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/conventions/{id}/hall', {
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
    "https://crossly.net/api/v1/world/conventions/{id}/hall",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/conventions/{id}/hall", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/conventions/{id}/hall');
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

uri = URI('https://crossly.net/api/v1/world/conventions/{id}/hall')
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
    .uri(URI.create("https://crossly.net/api/v1/world/conventions/{id}/hall"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldconventionhall](https://crossly.net/docs/ref-getworldconventionhall). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
