<!-- Synced from https://crossly.net/docs/ref-getworldconvention.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One convention. 404 for an unknown or malformed id alike.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldconvention](https://crossly.net/docs/ref-getworldconvention)**, the always-current version.

## One convention. 404 for an unknown or malformed id alike.

**`GET https://crossly.net/api/v1/world/conventions/{id}`** — One convention. 404 for an unknown or malformed id alike.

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
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.title` | string | yes |  |
| `data.categorySlug` | string | no |  |
| `data.startsAt` | string | yes |  |
| `data.endsAt` | string | yes |  |
| `data.status` | string | yes |  |
| `data.entryModel` | string | yes |  |
| `data.entryFeeCents` | number | no |  |
| `data.revenueShareBps` | number | no |  |
| `data.tableCount` | number | yes |  |
| `data.exhibitorCount` | number | yes | How many stands are taken. A count, never a roster — see the docblock. |
| `data.publicSlug` | string | no | The room it is held in, so a card can link straight into it. |
| `data.tiered` | boolean | yes | A full-page convention (a rented hall, booth tiers; spec WD4): sellers book a tier on its booth page. |
| `data.doorsOpenAt` | string | yes | When the doors open for visitors: the start (or when the host takes it live, if sooner). |
| `data.yourDoorsOpenAt` | string | no | For a signed-in viewer (doors.ts): when THEIR doors open (earlier with live_early_entry), and whether they are. |
| `data.doorsOpen` | boolean | no |  |

```json
{
  "data": {
    "id": "string",
    "title": "string",
    "categorySlug": "string",
    "startsAt": "2024-01-01T00:00:00Z",
    "endsAt": "2024-01-01T00:00:00Z",
    "status": "string",
    "entryModel": "string",
    "entryFeeCents": 0,
    "revenueShareBps": 0,
    "tableCount": 0,
    "exhibitorCount": 0,
    "publicSlug": "string",
    "tiered": true,
    "doorsOpenAt": "2024-01-01T00:00:00Z",
    "yourDoorsOpenAt": "string",
    "doorsOpen": true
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
curl -X GET "https://crossly.net/api/v1/world/conventions/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/conventions/{id}', {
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
    "https://crossly.net/api/v1/world/conventions/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/conventions/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/conventions/{id}');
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

uri = URI('https://crossly.net/api/v1/world/conventions/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/world/conventions/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldconvention](https://crossly.net/docs/ref-getworldconvention). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
