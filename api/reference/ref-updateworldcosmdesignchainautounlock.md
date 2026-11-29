<!-- Synced from https://crossly.net/docs/ref-updateworldcosmdesignchainautounlock.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Opt one of your COSM designs in or out of the free chain unlock it earns when popular (on by default). Answers its popularity.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateworldcosmdesignchainautounlock](https://crossly.net/docs/ref-updateworldcosmdesignchainautounlock)**, the always-current version.

## Opt one of your COSM designs in or out of the free chain unlock it earns when popular (on by default). Answers its popularity.

**`PUT https://crossly.net/api/v1/world/cosm/designs/{id}/chain-auto-unlock`** — Opt one of your COSM designs in or out of the free chain unlock it earns when popular (on by default). Answers its popularity.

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
| `data.cosmeticId` | string | yes |  |
| `data.enabled` | boolean | yes |  |
| `data.popularity` | object | yes |  |
| `data.popularity.holders` | number | yes | Distinct people holding a live copy. |
| `data.popularity.issued` | number | yes | Copies issued so far (editions claimed). |
| `data.popularity.maxSupply` | number | no | The design's edition cap. Null = open edition, never eligible (minting it means nothing). |
| `data.popularity.resales` | number | yes | Copies resold between players (closed auction sales). |
| `data.popularity.inUse` | number | yes | People wearing / placing it right now. |
| `data.popularity.progress` | number | yes |  |
| `data.popularity.passed` | boolean | yes |  |
| `data.popularity.why` | string | no |  |

```json
{
  "data": {
    "cosmeticId": "string",
    "enabled": true,
    "popularity": {
      "holders": 0,
      "issued": 0,
      "maxSupply": 0,
      "resales": 0,
      "inUse": 0,
      "progress": 0,
      "passed": true,
      "why": "string"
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X PUT "https://crossly.net/api/v1/world/cosm/designs/{id}/chain-auto-unlock" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/cosm/designs/{id}/chain-auto-unlock', {
  method: 'PUT',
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
    "PUT",
    "https://crossly.net/api/v1/world/cosm/designs/{id}/chain-auto-unlock",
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/world/cosm/designs/{id}/chain-auto-unlock", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/cosm/designs/{id}/chain-auto-unlock');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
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

uri = URI('https://crossly.net/api/v1/world/cosm/designs/{id}/chain-auto-unlock')
req = Net::HTTP::Put.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/world/cosm/designs/{id}/chain-auto-unlock"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("PUT", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateworldcosmdesignchainautounlock](https://crossly.net/docs/ref-updateworldcosmdesignchainautounlock). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
