<!-- Synced from https://crossly.net/docs/ref-createworldjobshiftclaim.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Claim an open shift. You work it by being in the place while it runs.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldjobshiftclaim](https://crossly.net/docs/ref-createworldjobshiftclaim)**, the always-current version.

## Claim an open shift. You work it by being in the place while it runs.

**`POST https://crossly.net/api/v1/world/jobs/shifts/{id}/claim`** — Claim an open shift. You work it by being in the place while it runs.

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
| `data.role` | string | yes | One of: `shop_staff` \| `hub_helper`. |
| `data.title` | string | yes |  |
| `data.place` | object | yes |  |
| `data.place.name` | string | yes |  |
| `data.place.slug` | string | yes |  |
| `data.startsAt` | string | yes |  |
| `data.endsAt` | string | yes |  |
| `data.payCents` | number | yes |  |
| `data.rail` | string | yes | One of: `cbx` \| `bucks`. |
| `data.status` | string | yes | One of: `open` \| `cancelled` \| `paid` \| `claimed` \| `worked` \| `missed`. |
| `data.presentSeconds` | number | yes | Seconds the server has seen the worker in the place, and how many count it as worked. |
| `data.requiredSeconds` | number | yes |  |
| `data.claimedByYou` | boolean | yes |  |
| `data.postedByYou` | boolean | yes |  |
| `data.worker` | string | no |  |
| `data.paid` | boolean | yes |  |

```json
{
  "data": {
    "id": "string",
    "role": "shop_staff",
    "title": "string",
    "place": {
      "name": "string",
      "slug": "string"
    },
    "startsAt": "string",
    "endsAt": "string",
    "payCents": 0,
    "rail": "cbx",
    "status": "open",
    "presentSeconds": 0,
    "requiredSeconds": 0,
    "claimedByYou": true,
    "postedByYou": true,
    "worker": "string",
    "paid": true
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
curl -X POST "https://crossly.net/api/v1/world/jobs/shifts/{id}/claim" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/jobs/shifts/{id}/claim', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/world/jobs/shifts/{id}/claim",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/world/jobs/shifts/{id}/claim", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/jobs/shifts/{id}/claim');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/world/jobs/shifts/{id}/claim')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/world/jobs/shifts/{id}/claim"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldjobshiftclaim](https://crossly.net/docs/ref-createworldjobshiftclaim). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
