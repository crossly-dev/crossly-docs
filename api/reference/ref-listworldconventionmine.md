<!-- Synced from https://crossly.net/docs/ref-listworldconventionmine.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Conventions you host and conventions you are exhibiting at.

> Read this page on crossly.net: **[crossly.net/docs/ref-listworldconventionmine](https://crossly.net/docs/ref-listworldconventionmine)**, the always-current version.

## Conventions you host and conventions you are exhibiting at.

**`GET https://crossly.net/api/v1/world/conventions/mine`** — Conventions you host and conventions you are exhibiting at.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWorldConventionMineItem[] | yes | The rows. |
| `data.role` | string | yes | 'host' when I am running it, otherwise my exhibitor status. One of: `host` \| `accepted` \| `declined` \| `applied` \| `withdrawn` \| `invited`. |
| `data.tableIndex` | number | no | My stand, once I have one. |
| `data.agreedEntryFeeCents` | number | no | What I actually agreed to, not what the event currently advertises. Surfaced so a seller can see their own terms — the whole point of snapshotting them is defeated if the only place they are visible is a database column. |
| `data.agreedRevenueShareBps` | number | no |  |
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
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "role": "host",
      "tableIndex": 0,
      "agreedEntryFeeCents": 0,
      "agreedRevenueShareBps": 0,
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
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/world/conventions/mine" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/conventions/mine', {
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
    "https://crossly.net/api/v1/world/conventions/mine",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/conventions/mine", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/conventions/mine');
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

uri = URI('https://crossly.net/api/v1/world/conventions/mine')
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
    .uri(URI.create("https://crossly.net/api/v1/world/conventions/mine"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listworldconventionmine](https://crossly.net/docs/ref-listworldconventionmine). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
