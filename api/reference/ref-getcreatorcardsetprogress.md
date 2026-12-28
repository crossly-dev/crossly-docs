<!-- Synced from https://crossly.net/docs/ref-getcreatorcardsetprogress.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A set's three steps: live on COSM, the mint threshold toward NFTs, and the print-run cost (trading_cards estimate) against production funding banked.

> Read this page on crossly.net: **[crossly.net/docs/ref-getcreatorcardsetprogress](https://crossly.net/docs/ref-getcreatorcardsetprogress)**, the always-current version.

## A set's three steps: live on COSM, the mint threshold toward NFTs, and the print-run cost (trading_cards estimate) against production funding banked.

**`GET https://crossly.net/api/v1/creator/cards/sets/{id}/progress`** — A set's three steps: live on COSM, the mint threshold toward NFTs, and the print-run cost (trading_cards estimate) against production funding banked.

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
| `data.gameId` | string | yes |  |
| `data.live` | boolean | yes |  |
| `data.steps` | GetCreatorCardSetProgressResponseDataSteps[] | yes |  |
| `data.steps.key` | string | yes | One of: `cosm` \| `nft` \| `print`. |
| `data.steps.label` | string | yes |  |
| `data.steps.progress` | number | yes | 0..1 |
| `data.steps.done` | boolean | yes |  |
| `data.steps.detail` | string | yes |  |
| `data.stage` | string | yes | One of: `cosm` \| `nft` \| `print` \| `printed`. |
| `data.popularity` | object | yes |  |
| `data.popularity.holders` | number | yes |  |
| `data.popularity.packsOpened` | number | yes |  |
| `data.popularity.resales` | number | yes |  |
| `data.fundingCents` | number | yes |  |
| `data.printRun` | object | yes |  |
| `data.printRun.edition` | number | yes |  |
| `data.printRun.landedCents` | number | yes |  |
| `data.printRun.unitLandedCents` | number | yes |  |
| `data.printRun.minMoq` | number | yes |  |
| `data.production` | object | no | A trading_cards production candidate for this set, when one exists (the print run itself). |
| `data.production.candidateId` | string | yes |  |
| `data.production.status` | string | yes |  |

```json
{
  "data": {
    "gameId": "string",
    "live": true,
    "steps": [
      {
        "key": "cosm",
        "label": "string",
        "progress": 0,
        "done": true,
        "detail": "string"
      }
    ],
    "stage": "cosm",
    "popularity": {
      "holders": 0,
      "packsOpened": 0,
      "resales": 0
    },
    "fundingCents": 0,
    "printRun": {
      "edition": 0,
      "landedCents": 0,
      "unitLandedCents": 0,
      "minMoq": 0
    },
    "production": {
      "candidateId": "string",
      "status": "string"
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
curl -X GET "https://crossly.net/api/v1/creator/cards/sets/{id}/progress" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/cards/sets/{id}/progress', {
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
    "https://crossly.net/api/v1/creator/cards/sets/{id}/progress",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/creator/cards/sets/{id}/progress", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/cards/sets/{id}/progress');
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

uri = URI('https://crossly.net/api/v1/creator/cards/sets/{id}/progress')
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
    .uri(URI.create("https://crossly.net/api/v1/creator/cards/sets/{id}/progress"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getcreatorcardsetprogress](https://crossly.net/docs/ref-getcreatorcardsetprogress). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
