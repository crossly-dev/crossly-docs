<!-- Synced from https://crossly.net/docs/ref-createbrandingdropreleaseretry.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Drop everywhere: resend one marketplace's failed publishes of a released drop (config.release.platforms). Only listings not already selling there are sent. The drop's `releases` rows show each marketplace's state. 409 before the marketplaces' turn or after the drop is over.

> Read this page on crossly.net: **[crossly.net/docs/ref-createbrandingdropreleaseretry](https://crossly.net/docs/ref-createbrandingdropreleaseretry)**, the always-current version.

## Drop everywhere: resend one marketplace's failed publishes of a released drop (config.release.platforms). Only listings not already selling there are sent. The drop's `releases` rows show each marketplace's state. 409 before the marketplaces' turn or after the drop is over.

**`POST https://crossly.net/api/v1/branding/drops/{id}/releases/{platform}/retry`** — Drop everywhere: resend one marketplace's failed publishes of a released drop (config.release.platforms). Only listings not already selling there are sent. The drop's `releases` rows show each marketplace's state. 409 before the marketplaces' turn or after the drop is over.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |
| `platform` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.sent` | number | yes |  |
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

```json
{
  "data": {
    "sent": 0,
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
    }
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
curl -X POST "https://crossly.net/api/v1/branding/drops/{id}/releases/{platform}/retry" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/branding/drops/{id}/releases/{platform}/retry', {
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
    "https://crossly.net/api/v1/branding/drops/{id}/releases/{platform}/retry",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/branding/drops/{id}/releases/{platform}/retry", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/branding/drops/{id}/releases/{platform}/retry');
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

uri = URI('https://crossly.net/api/v1/branding/drops/{id}/releases/{platform}/retry')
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
    .uri(URI.create("https://crossly.net/api/v1/branding/drops/{id}/releases/{platform}/retry"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createbrandingdropreleaseretry](https://crossly.net/docs/ref-createbrandingdropreleaseretry). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
