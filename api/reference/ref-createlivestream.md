<!-- Synced from https://crossly.net/docs/ref-createlivestream.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Schedule a live show: title, start time, optional cover, category and the listings to feature (becomes the lineup, in order); `fromVault` names those that ship from your Crossly vault.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlivestream](https://crossly.net/docs/ref-createlivestream)**, the always-current version.

## Schedule a live show: title, start time, optional cover, category and the listings to feature (becomes the lineup, in order); `fromVault` names those that ship from your Crossly vault.

**`POST https://crossly.net/api/v1/live-streams`** — Schedule a live show: title, start time, optional cover, category and the listings to feature (becomes the lineup, in order); `fromVault` names those that ship from your Crossly vault.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | string | yes |  |
| `scheduledAt` | string | yes |  |
| `description` | string | no |  |
| `coverImageUrl` | string | no |  |
| `category` | string | no |  |
| `platformListingIds` | string[] | no |  |
| `fromVault` | CreateLiveStreamRequestFromVault[] | no | Which of those ship from your Crossly vault (each listing's item needs a unit you sent in). |
| `fromVault.platformListingId` | string | yes |  |
| `fromVault.vaultItemId` | string | no |  |
| `promote` | object | no | The show's own promo toggles over the store's defaults (live-promote.ts). |
| `promote.story` | boolean | no |  |
| `promote.push` | boolean | no |  |
| `promote.email` | boolean | no |  |
| `promote.shareCard` | boolean | no |  |

```json
{
  "title": "string",
  "scheduledAt": "string",
  "description": "string",
  "coverImageUrl": "string",
  "category": "string",
  "platformListingIds": [
    "string"
  ],
  "fromVault": [
    {
      "platformListingId": "string",
      "vaultItemId": "string"
    }
  ],
  "promote": {
    "story": true,
    "push": true,
    "email": true,
    "shareCard": true
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.title` | string | yes |  |
| `data.description` | string | no |  |
| `data.coverImageUrl` | string | no |  |
| `data.category` | string | no |  |
| `data.status` | string | yes |  |
| `data.scheduledAt` | string | yes |  |
| `data.startedAt` | string | no |  |
| `data.endedAt` | string | no |  |
| `data.replayUrl` | string | no |  |
| `data.pinnedPlatformListingId` | string | no |  |
| `data.connectionMethod` | string | no |  |
| `data.peakViewers` | number | yes |  |

```json
{
  "data": {
    "id": "string",
    "title": "string",
    "description": "string",
    "coverImageUrl": "string",
    "category": "string",
    "status": "string",
    "scheduledAt": "string",
    "startedAt": "string",
    "endedAt": "string",
    "replayUrl": "string",
    "pinnedPlatformListingId": "string",
    "connectionMethod": "string",
    "peakViewers": 0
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
curl -X POST "https://crossly.net/api/v1/live-streams" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"title":"string","scheduledAt":"string","description":"string","coverImageUrl":"string","category":"string","platformListingIds":["string"],"fromVault":[{"platformListingId":"string","vaultItemId":"string"}],"promote":{"story":true,"push":true,"email":true,"shareCard":true}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/live-streams', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"title":"string","scheduledAt":"string","description":"string","coverImageUrl":"string","category":"string","platformListingIds":["string"],"fromVault":[{"platformListingId":"string","vaultItemId":"string"}],"promote":{"story":true,"push":true,"email":true,"shareCard":true}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/live-streams",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"title": "string", "scheduledAt": "string", "description": "string", "coverImageUrl": "string", "category": "string", "platformListingIds": ["string"], "fromVault": [{"platformListingId": "string", "vaultItemId": "string"}], "promote": {"story": True, "push": True, "email": True, "shareCard": True}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/live-streams", strings.NewReader(`{"title":"string","scheduledAt":"string","description":"string","coverImageUrl":"string","category":"string","platformListingIds":["string"],"fromVault":[{"platformListingId":"string","vaultItemId":"string"}],"promote":{"story":true,"push":true,"email":true,"shareCard":true}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/live-streams');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"title":"string","scheduledAt":"string","description":"string","coverImageUrl":"string","category":"string","platformListingIds":["string"],"fromVault":[{"platformListingId":"string","vaultItemId":"string"}],"promote":{"story":true,"push":true,"email":true,"shareCard":true}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/live-streams')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"title":"string","scheduledAt":"string","description":"string","coverImageUrl":"string","category":"string","platformListingIds":["string"],"fromVault":[{"platformListingId":"string","vaultItemId":"string"}],"promote":{"story":true,"push":true,"email":true,"shareCard":true}}'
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
    .uri(URI.create("https://crossly.net/api/v1/live-streams"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"title\":\"string\",\"scheduledAt\":\"string\",\"description\":\"string\",\"coverImageUrl\":\"string\",\"category\":\"string\",\"platformListingIds\":[\"string\"],\"fromVault\":[{\"platformListingId\":\"string\",\"vaultItemId\":\"string\"}],\"promote\":{\"story\":true,\"push\":true,\"email\":true,\"shareCard\":true}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlivestream](https://crossly.net/docs/ref-createlivestream). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
