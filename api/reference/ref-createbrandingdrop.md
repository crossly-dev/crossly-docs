<!-- Synced from https://crossly.net/docs/ref-createbrandingdrop.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a drop as a draft. `config` is the full drop config (what, where: shop|world|live|storefront|featured, format, access, limits, pricing, schedule, promotion, fulfilment, release {platforms, crosslyLeadMinutes, endRule delist|keep|reprice, repriceCents}: drop everywhere). Returns rule problems to fix before publishing. The drop carries releasePlatforms; one drop read also carries releases (per-marketplace state).

> Read this page on crossly.net: **[crossly.net/docs/ref-createbrandingdrop](https://crossly.net/docs/ref-createbrandingdrop)**, the always-current version.

## Create a drop as a draft. `config` is the full drop config (what, where: shop|world|live|storefront|featured, format, access, limits, pricing, schedule, promotion, fulfilment, release {platforms, crosslyLeadMinutes, endRule delist|keep|reprice, repriceCents}: drop everywhere). Returns rule problems to fix before publishing. The drop carries releasePlatforms; one drop read also carries releases (per-marketplace state).

**`POST https://crossly.net/api/v1/branding/drops`** — Create a drop as a draft. `config` is the full drop config (what, where: shop|world|live|storefront|featured, format, access, limits, pricing, schedule, promotion, fulfilment, release {platforms, crosslyLeadMinutes, endRule delist|keep|reprice, repriceCents}: drop everywhere). Returns rule problems to fix before publishing. The drop carries releasePlatforms; one drop read also carries releases (per-marketplace state).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `config` | object | yes |  |
| `description` | string | no |  |
| `coverImageUrl` | string | no |  |

```json
{
  "name": "string",
  "config": {},
  "description": "string",
  "coverImageUrl": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.drop` | object | yes |  |
| `data.drop.id` | string | yes |  |
| `data.drop.name` | string | yes |  |
| `data.drop.description` | string | no |  |
| `data.drop.coverImageUrl` | string | no |  |
| `data.drop.storefrontId` | string | no |  |
| `data.drop.status` | string | yes |  |
| `data.drop.phase` | string | yes | One of: `live` \| `paused` \| `over` \| `hidden` \| `announced` \| `countdown`. |
| `data.drop.format` | string | yes |  |
| `data.drop.placements` | string[] | yes |  |
| `data.drop.announceAt` | string | no |  |
| `data.drop.countdownAt` | string | no |  |
| `data.drop.dropAt` | string | yes |  |
| `data.drop.endsAt` | string | no |  |
| `data.drop.pausedAt` | string | no |  |
| `data.drop.timezone` | string | no |  |
| `data.drop.liveStreamId` | string | no |  |
| `data.drop.eventId` | string | no |  |
| `data.drop.spatialDropId` | string | no |  |
| `data.drop.featuredStatus` | string | no |  |
| `data.drop.partnerId` | string | no |  |
| `data.drop.reviewNote` | string | no |  |
| `data.drop.config` | object | yes |  |
| `data.drop.waves` | object[] | yes |  |
| `data.drop.counts` | object | yes |  |
| `data.drop.unitsAvailable` | number | no | Units on offer now (released waves, else the format's units), null = the listings' stock. |
| `data.drop.currentPriceCents` | number | no | The dutch price right now, else the configured price. |
| `data.drop.href` | string | yes |  |
| `data.drop.linkedGroupBuy` | object | no | E5: only set by getSellerDrop (null when the drop has no restock run). |
| `data.drop.restockListings` | object[] | no | E5: the drop's Crossly listings with their stock now; only set by getSellerDrop. |
| `data.drop.releasePlatforms` | string[] | yes | Drop everywhere: the other marketplaces the drop releases on (config.release.platforms). |
| `data.drop.releases` | object[] | no | Drop everywhere: each marketplace's release state from the publish results; only set by getSellerDrop. |
| `data.drop.createdAt` | string | yes |  |
| `data.drop.updatedAt` | string | yes |  |
| `data.problems` | PathMessage[] | yes |  |
| `data.problems.path` | string | yes | Dotted path into the config (`format.raffle.drawAt`), for the editor to point at. |
| `data.problems.message` | string | yes |  |

```json
{
  "data": {
    "drop": {
      "id": "string",
      "name": "string",
      "description": "string",
      "coverImageUrl": "string",
      "storefrontId": "string",
      "status": "string",
      "phase": "live",
      "format": "string",
      "placements": [
        "string"
      ],
      "announceAt": "string",
      "countdownAt": "string",
      "dropAt": "string",
      "endsAt": "string",
      "pausedAt": "string",
      "timezone": "string",
      "liveStreamId": "string",
      "eventId": "string",
      "spatialDropId": "string",
      "featuredStatus": "string",
      "partnerId": "string",
      "reviewNote": "string",
      "config": {
        "what": {},
        "where": {},
        "format": {},
        "access": {},
        "limits": {},
        "pricing": {},
        "schedule": {},
        "promotion": {},
        "fulfilment": {},
        "after": {},
        "release": {},
        "world": {}
      },
      "waves": [
        {}
      ],
      "counts": {
        "entries": 0,
        "holding": 0,
        "sold": 0,
        "buyers": 0
      },
      "unitsAvailable": 0,
      "currentPriceCents": 0,
      "href": "string",
      "linkedGroupBuy": {
        "id": "string",
        "status": "string",
        "goal": 0,
        "committed": 0,
        "buyers": 0,
        "percent": 0,
        "closesAt": "string",
        "priorityUntil": "string",
        "finalPriceCents": 0,
        "sharePath": "string"
      },
      "restockListings": [
        {}
      ],
      "releasePlatforms": [
        "string"
      ],
      "releases": [
        {}
      ],
      "createdAt": "string",
      "updatedAt": "string"
    },
    "problems": [
      {
        "path": "string",
        "message": "string"
      }
    ]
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
curl -X POST "https://crossly.net/api/v1/branding/drops" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","config":{},"description":"string","coverImageUrl":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/branding/drops', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","config":{},"description":"string","coverImageUrl":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/branding/drops",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "config": {}, "description": "string", "coverImageUrl": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/branding/drops", strings.NewReader(`{"name":"string","config":{},"description":"string","coverImageUrl":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/branding/drops');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","config":{},"description":"string","coverImageUrl":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/branding/drops')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","config":{},"description":"string","coverImageUrl":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/branding/drops"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"config\":{},\"description\":\"string\",\"coverImageUrl\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createbrandingdrop](https://crossly.net/docs/ref-createbrandingdrop). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
