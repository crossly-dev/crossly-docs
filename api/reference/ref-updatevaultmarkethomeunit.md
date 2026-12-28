<!-- Synced from https://crossly.net/docs/ref-updatevaultmarkethomeunit.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Show exactly these vault units in your Crossly World home: { units: [{ vaultItemId, visitors }] }. Units left out come out of their cases; units already standing stay where they are; new ones go into a free display-case or shelf slot, else a glass case of their own along a wall. visitors: true lets people who may enter your home see that unit (default false: only you). Returns placed, unplaced (no free case: the home is full), refused (with why) and the desk. Display only: nothing moves.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatevaultmarkethomeunit](https://crossly.net/docs/ref-updatevaultmarkethomeunit)**, the always-current version.

## Show exactly these vault units in your Crossly World home: { units: [{ vaultItemId, visitors }] }. Units left out come out of their cases; units already standing stay where they are; new ones go into a free display-case or shelf slot, else a glass case of their own along a wall. visitors: true lets people who may enter your home see that unit (default false: only you). Returns placed, unplaced (no free case: the home is full), refused (with why) and the desk. Display only: nothing moves.

**`PUT https://crossly.net/api/v1/vault-markets/home/units`** — Show exactly these vault units in your Crossly World home: { units: [{ vaultItemId, visitors }] }. Units left out come out of their cases; units already standing stay where they are; new ones go into a free display-case or shelf slot, else a glass case of their own along a wall. visitors: true lets people who may enter your home see that unit (default false: only you). Returns placed, unplaced (no free case: the home is full), refused (with why) and the desk. Display only: nothing moves.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `placed` | string[] | yes | Units on show now, in the order asked. |
| `unplaced` | string[] | yes | Units asked for that found no free case (the home is full): take something out, or add a case. |
| `refused` | UpdateVaultMarketHomeUnitResponseRefused[] | yes | Units refused, with why. |
| `refused.vaultItemId` | string | yes |  |
| `refused.reason` | string | yes |  |
| `desk` | object | yes |  |
| `desk.home` | object | yes |  |
| `desk.home.slug` | string | yes |  |
| `desk.home.privacy` | string | yes | One of: `open` \| `friends` \| `locked`. |
| `desk.home.path` | string | yes |  |
| `desk.max` | number | yes | The most units one home shows. |
| `desk.shown` | number | yes |  |
| `desk.visitorsSee` | number | yes |  |
| `desk.note` | string | yes | Plain words: who sees what, given the home's privacy. |
| `desk.units` | GetVaultMarketHomeUnitResponseUnits[] | yes |  |
| `desk.units.vaultItemId` | string | yes |  |
| `desk.units.title` | string | yes |  |
| `desk.units.grade` | string | no |  |
| `desk.units.imageUrl` | string | no |  |
| `desk.units.bookKey` | string | no | The unit's market (a book key), or null for an uncatalogued variant. |
| `desk.units.inHome` | boolean | yes | It stands in your home now. |
| `desk.units.visitors` | boolean | yes | Visitors may see it (only ever true while it is in your home). |

```json
{
  "placed": [
    "string"
  ],
  "unplaced": [
    "string"
  ],
  "refused": [
    {
      "vaultItemId": "string",
      "reason": "string"
    }
  ],
  "desk": {
    "home": {
      "slug": "string",
      "privacy": "open",
      "path": "string"
    },
    "max": 0,
    "shown": 0,
    "visitorsSee": 0,
    "note": "string",
    "units": [
      {
        "vaultItemId": "string",
        "title": "string",
        "grade": "string",
        "imageUrl": "string",
        "bookKey": "string",
        "inHome": true,
        "visitors": true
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
curl -X PUT "https://crossly.net/api/v1/vault-markets/home/units" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/home/units', {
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
    "https://crossly.net/api/v1/vault-markets/home/units",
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/vault-markets/home/units", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/home/units');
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

uri = URI('https://crossly.net/api/v1/vault-markets/home/units')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/home/units"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("PUT", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatevaultmarkethomeunit](https://crossly.net/docs/ref-updatevaultmarkethomeunit). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
