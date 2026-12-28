<!-- Synced from https://crossly.net/docs/ref-updatecosmpeg.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Set or update a CBX price peg. OFF unless you turn it on.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatecosmpeg](https://crossly.net/docs/ref-updatecosmpeg)**, the always-current version.

## Set or update a CBX price peg. OFF unless you turn it on.

**`PUT https://crossly.net/api/v1/cosm/pegs`** — Set or update a CBX price peg. OFF unless you turn it on.

Holds a CBX ask at a dollar target, repriced hourly against a 24h MINIMUM rate. Three bounds, each for a different failure: `maxChangeBps` stops one bad reading posting an absurd ask (it converges over cycles instead), `floorBaseUnits` and `ceilingBaseUnits` are YOUR limits so a sustained real move never posts a price you did not consider, and `minChangeBps` stops the ask being rewritten for a fraction of a percent. Accepting CBX means holding CBX. The peg protects the dollar value of the ASK; it cannot protect the value of tokens once you have them.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `platformListingId` | string | yes |  |
| `sellerUserId` | string | yes |  |
| `enabled` | boolean | yes |  |
| `targetCents` | number | yes |  |
| `floorBaseUnits` | string | no |  |
| `ceilingBaseUnits` | string | no |  |
| `maxChangeBps` | number | no |  |
| `minChangeBps` | number | no |  |

```json
{
  "platformListingId": "string",
  "sellerUserId": "string",
  "enabled": true,
  "targetCents": 0,
  "floorBaseUnits": "string",
  "ceilingBaseUnits": "string",
  "maxChangeBps": 0,
  "minChangeBps": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.enabled` | boolean | yes |  |
| `data.targetCents` | number | yes |  |
| `data.currentBaseUnits` | string | yes |  |
| `data.lastReason` | string | no |  |

```json
{
  "data": {
    "id": "string",
    "enabled": true,
    "targetCents": 0,
    "currentBaseUnits": "string",
    "lastReason": "string"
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
curl -X PUT "https://crossly.net/api/v1/cosm/pegs" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"platformListingId":"string","sellerUserId":"string","enabled":true,"targetCents":0,"floorBaseUnits":"string","ceilingBaseUnits":"string","maxChangeBps":0,"minChangeBps":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/cosm/pegs', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"platformListingId":"string","sellerUserId":"string","enabled":true,"targetCents":0,"floorBaseUnits":"string","ceilingBaseUnits":"string","maxChangeBps":0,"minChangeBps":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/cosm/pegs",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"platformListingId": "string", "sellerUserId": "string", "enabled": True, "targetCents": 0, "floorBaseUnits": "string", "ceilingBaseUnits": "string", "maxChangeBps": 0, "minChangeBps": 0},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/cosm/pegs", strings.NewReader(`{"platformListingId":"string","sellerUserId":"string","enabled":true,"targetCents":0,"floorBaseUnits":"string","ceilingBaseUnits":"string","maxChangeBps":0,"minChangeBps":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/cosm/pegs');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"platformListingId":"string","sellerUserId":"string","enabled":true,"targetCents":0,"floorBaseUnits":"string","ceilingBaseUnits":"string","maxChangeBps":0,"minChangeBps":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/cosm/pegs')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"platformListingId":"string","sellerUserId":"string","enabled":true,"targetCents":0,"floorBaseUnits":"string","ceilingBaseUnits":"string","maxChangeBps":0,"minChangeBps":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/cosm/pegs"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"platformListingId\":\"string\",\"sellerUserId\":\"string\",\"enabled\":true,\"targetCents\":0,\"floorBaseUnits\":\"string\",\"ceilingBaseUnits\":\"string\",\"maxChangeBps\":0,\"minChangeBps\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatecosmpeg](https://crossly.net/docs/ref-updatecosmpeg). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
