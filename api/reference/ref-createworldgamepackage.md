<!-- Synced from https://crossly.net/docs/ref-createworldgamepackage.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Submit a game package version for review: files as { path, base64 } (game.json, thumb.png, logic/, scene/, audio/, images/). Checked like the CLI, assets quarantined, the entry document dry-run, then reviewed by a person.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldgamepackage](https://crossly.net/docs/ref-createworldgamepackage)**, the always-current version.

## Submit a game package version for review: files as { path, base64 } (game.json, thumb.png, logic/, scene/, audio/, images/). Checked like the CLI, assets quarantined, the entry document dry-run, then reviewed by a person.

**`POST https://crossly.net/api/v1/world/games/packages`** — Submit a game package version for review: files as { path, base64 } (game.json, thumb.png, logic/, scene/, audio/, images/). Checked like the CLI, assets quarantined, the entry document dry-run, then reviewed by a person.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `files` | PathBase64[] | yes |  |
| `files.path` | string | yes |  |
| `files.base64` | string | yes |  |
| `piecePriceBaseUnits` | string | no |  |
| `maxSupply` | number | no |  |
| `submit` | boolean | no | false: store it as a DRAFT, checked but not queued for review (games/lifecycle.ts submits it later). |

```json
{
  "files": [
    {
      "path": "string",
      "base64": "string"
    }
  ],
  "piecePriceBaseUnits": "string",
  "maxSupply": 0,
  "submit": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.package` | object | yes |  |
| `data.package.id` | string | yes |  |
| `data.package.slug` | string | yes |  |
| `data.package.designId` | string | yes |  |
| `data.version` | object | yes |  |
| `data.version.id` | string | yes |  |
| `data.version.semver` | string | yes |  |
| `data.version.designVersion` | number | no |  |
| `data.version.state` | string | yes |  |
| `data.store` | CreateWorldGamePackageResponseDataStore[] | yes |  |
| `data.store.itemId` | string | yes |  |
| `data.store.kind` | string | yes |  |
| `data.store.name` | string | yes |  |
| `data.store.priceCents` | number | yes |  |
| `data.store.cosmeticId` | string | yes |  |
| `data.fits` | object | yes |  |
| `data.fits.desktop` | boolean | yes |  |
| `data.fits.phone` | boolean | yes |  |
| `data.phoneCopies` | number | yes |  |
| `data.wireCopies` | number | yes |  |

```json
{
  "data": {
    "package": {
      "id": "string",
      "slug": "string",
      "designId": "string"
    },
    "version": {
      "id": "string",
      "semver": "string",
      "designVersion": 0,
      "state": "string"
    },
    "store": [
      {
        "itemId": "string",
        "kind": "string",
        "name": "string",
        "priceCents": 0,
        "cosmeticId": "string"
      }
    ],
    "fits": {
      "desktop": true,
      "phone": true
    },
    "phoneCopies": 0,
    "wireCopies": 0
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
curl -X POST "https://crossly.net/api/v1/world/games/packages" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"files":[{"path":"string","base64":"string"}],"piecePriceBaseUnits":"string","maxSupply":0,"submit":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/games/packages', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"files":[{"path":"string","base64":"string"}],"piecePriceBaseUnits":"string","maxSupply":0,"submit":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/world/games/packages",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"files": [{"path": "string", "base64": "string"}], "piecePriceBaseUnits": "string", "maxSupply": 0, "submit": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/world/games/packages", strings.NewReader(`{"files":[{"path":"string","base64":"string"}],"piecePriceBaseUnits":"string","maxSupply":0,"submit":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/games/packages');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"files":[{"path":"string","base64":"string"}],"piecePriceBaseUnits":"string","maxSupply":0,"submit":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/world/games/packages')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"files":[{"path":"string","base64":"string"}],"piecePriceBaseUnits":"string","maxSupply":0,"submit":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/world/games/packages"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"files\":[{\"path\":\"string\",\"base64\":\"string\"}],\"piecePriceBaseUnits\":\"string\",\"maxSupply\":0,\"submit\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldgamepackage](https://crossly.net/docs/ref-createworldgamepackage). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
