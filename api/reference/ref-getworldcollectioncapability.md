<!-- Synced from https://crossly.net/docs/ref-getworldcollectioncapability.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The live capability declaration of a collection (404 when it has none).

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldcollectioncapability](https://crossly.net/docs/ref-getworldcollectioncapability)**, the always-current version.

## The live capability declaration of a collection (404 when it has none).

**`GET https://crossly.net/api/v1/world/collections/{chain}/{contract}/capabilities`** — The live capability declaration of a collection (404 when it has none).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `chain` | path | string | yes |  |
| `contract` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.chain` | string | yes |  |
| `data.contract` | string | yes |  |
| `data.declarer` | string | yes | One of: `creator` \| `crossly` \| `community`. |
| `data.declaredBy` | string | yes | Who declared it (a seller's own perks apply in that seller's shop). |
| `data.reviewState` | string | yes | One of: `live` \| `pending` \| `rejected`. |
| `data.reviewNote` | string | no |  |
| `data.declaration` | object | yes |  |
| `data.declaration.spec` | string | yes |  |
| `data.declaration.collection` | object | yes | An NFT collection (a chain + address), or a COSM design: `{ chain: 'cosm', address: <cosmetic id> }`. |
| `data.declaration.name` | string | no |  |
| `data.declaration.capabilities` | ListWorldCapabilityDeclarationsItemDeclarationCapabilities[] | yes |  |
| `data.createdAt` | string | yes |  |
| `data.capabilities` | ListWorldCapabilityDeclarationsItemCapabilities[] | yes | Each capability with its one-line meaning, for the collection page. |
| `data.capabilities.kind` | string | yes | One of: `portal` \| `interactive` \| `place` \| `display` \| `badge` \| `perk` \| `wear` \| `emote` \| `room_theme` \| `pet` \| `gate` \| `quest` \| `game_pass`. |
| `data.capabilities.params` | object | yes |  |
| `data.capabilities.summary` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "chain": "string",
    "contract": "string",
    "declarer": "creator",
    "declaredBy": "string",
    "reviewState": "live",
    "reviewNote": "string",
    "declaration": {
      "spec": "string",
      "collection": {
        "chain": "ethereum",
        "address": "string"
      },
      "name": "string",
      "capabilities": [
        {
          "kind": "portal",
          "params": {}
        }
      ]
    },
    "createdAt": "string",
    "capabilities": [
      {
        "kind": "portal",
        "params": {},
        "summary": "string"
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
curl -X GET "https://crossly.net/api/v1/world/collections/{chain}/{contract}/capabilities" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/collections/{chain}/{contract}/capabilities', {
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
    "https://crossly.net/api/v1/world/collections/{chain}/{contract}/capabilities",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/collections/{chain}/{contract}/capabilities", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/collections/{chain}/{contract}/capabilities');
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

uri = URI('https://crossly.net/api/v1/world/collections/{chain}/{contract}/capabilities')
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
    .uri(URI.create("https://crossly.net/api/v1/world/collections/{chain}/{contract}/capabilities"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldcollectioncapability](https://crossly.net/docs/ref-getworldcollectioncapability). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
