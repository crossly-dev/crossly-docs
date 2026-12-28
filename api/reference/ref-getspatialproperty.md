<!-- Synced from https://crossly.net/docs/ref-getspatialproperty.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your plots and tenancies.

> Read this page on crossly.net: **[crossly.net/docs/ref-getspatialproperty](https://crossly.net/docs/ref-getspatialproperty)**, the always-current version.

## Your plots and tenancies.

**`GET https://crossly.net/api/v1/spatial/property`** — Your plots and tenancies.

Each deed with its address, price, weekly maintenance, `paidThrough`, `status` (active, grace, delinquent — a delinquent owner cannot collect rent; past three weeks late a deed is foreclosed) and any lease; plus the leases you rent as a tenant.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.enabled` | boolean | yes |  |
| `data.deeds` | GetSpatialPropertyResponseDataDeeds[] | yes |  |
| `data.deeds.id` | string | yes |  |
| `data.deeds.plotId` | string | yes |  |
| `data.deeds.address` | string | yes |  |
| `data.deeds.label` | string | yes |  |
| `data.deeds.priceCents` | number | yes |  |
| `data.deeds.maintenanceWeeklyCents` | number | yes |  |
| `data.deeds.paidThrough` | string | yes |  |
| `data.deeds.status` | string | yes | One of: `active` \| `grace` \| `delinquent` \| `foreclosed`. |
| `data.deeds.occupied` | boolean | yes |  |
| `data.deeds.lease` | object | no |  |
| `data.deeds.listing` | object | no |  |
| `data.tenancies` | GetSpatialPropertyResponseDataTenancies[] | yes |  |
| `data.tenancies.status` | string | yes |  |
| `data.tenancies.id` | string | yes |  |
| `data.tenancies.createdAt` | string | yes |  |
| `data.tenancies.ownerUserId` | string | yes |  |
| `data.tenancies.endedAt` | string | no |  |
| `data.tenancies.rail` | string | no |  |
| `data.tenancies.plotId` | string | yes |  |
| `data.tenancies.paidThrough` | string | no |  |
| `data.tenancies.deedId` | string | yes |  |
| `data.tenancies.tenantUserId` | string | no |  |
| `data.tenancies.tenantSceneId` | string | no |  |
| `data.tenancies.rentWeeklyCents` | number | yes |  |
| `data.tenancies.termsFrozenAt` | string | no |  |
| `data.tenancies.endReason` | string | no |  |
| `data.tenancies.autopay` | boolean | yes |  |
| `data.tenancies.address` | string | no |  |
| `data.tenancies.label` | string | no |  |
| `data.tenancies.tenantName` | string | no |  |

```json
{
  "data": {
    "enabled": true,
    "deeds": [
      {
        "id": "string",
        "plotId": "string",
        "address": "string",
        "label": "string",
        "priceCents": 0,
        "maintenanceWeeklyCents": 0,
        "paidThrough": "string",
        "status": "active",
        "occupied": true,
        "lease": {
          "status": "string",
          "id": "string",
          "createdAt": "2024-01-01T00:00:00Z",
          "ownerUserId": "string",
          "endedAt": "2024-01-01T00:00:00Z",
          "rail": "string",
          "plotId": "string",
          "paidThrough": "2024-01-01T00:00:00Z",
          "deedId": "string",
          "tenantUserId": "string",
          "tenantSceneId": "string",
          "rentWeeklyCents": 0,
          "termsFrozenAt": "2024-01-01T00:00:00Z",
          "endReason": "string",
          "autopay": true,
          "address": "string",
          "label": "string",
          "tenantName": "string"
        },
        "listing": {
          "id": "string",
          "deedId": "string",
          "priceCents": 0
        }
      }
    ],
    "tenancies": [
      {
        "status": "string",
        "id": "string",
        "createdAt": "2024-01-01T00:00:00Z",
        "ownerUserId": "string",
        "endedAt": "2024-01-01T00:00:00Z",
        "rail": "string",
        "plotId": "string",
        "paidThrough": "2024-01-01T00:00:00Z",
        "deedId": "string",
        "tenantUserId": "string",
        "tenantSceneId": "string",
        "rentWeeklyCents": 0,
        "termsFrozenAt": "2024-01-01T00:00:00Z",
        "endReason": "string",
        "autopay": true,
        "address": "string",
        "label": "string",
        "tenantName": "string"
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
curl -X GET "https://crossly.net/api/v1/spatial/property" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/spatial/property', {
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
    "https://crossly.net/api/v1/spatial/property",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/spatial/property", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/spatial/property');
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

uri = URI('https://crossly.net/api/v1/spatial/property')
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
    .uri(URI.create("https://crossly.net/api/v1/spatial/property"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getspatialproperty](https://crossly.net/docs/ref-getspatialproperty). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
