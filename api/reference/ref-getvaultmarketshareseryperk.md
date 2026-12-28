<!-- Synced from https://crossly.net/docs/ref-getvaultmarketshareseryperk.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Holder perks on a series: whether you hold it, your holder badge, the links to visit the item in the world vault room and in AR, the viewing days with places left and your bookings.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketshareseryperk](https://crossly.net/docs/ref-getvaultmarketshareseryperk)**, the always-current version.

## Holder perks on a series: whether you hold it, your holder badge, the links to visit the item in the world vault room and in AR, the viewing days with places left and your bookings.

**`GET https://crossly.net/api/v1/vault-markets/shares/series/{id}/perks`** — Holder perks on a series: whether you hold it, your holder badge, the links to visit the item in the world vault room and in AR, the viewing days with places left and your bookings.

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
| `holder` | boolean | yes |  |
| `shares` | number | yes |  |
| `since` | string | no |  |
| `pctText` | string | no |  |
| `badge` | object | no |  |
| `badge.pin` | string | yes |  |
| `badge.alias` | string | yes |  |
| `badge.text` | string | yes |  |
| `visit` | object | no |  |
| `visit.arPath` | string | yes |  |
| `visit.worldPath` | string | yes |  |
| `visit.text` | string | yes |  |
| `viewingDays` | GetVaultMarketShareSeryPerkResponseViewingDays[] | yes |  |
| `viewingDays.id` | string | yes |  |
| `viewingDays.startsAt` | string | yes |  |
| `viewingDays.endsAt` | string | yes |  |
| `viewingDays.location` | string | yes |  |
| `viewingDays.capacity` | number | yes |  |
| `viewingDays.guestsAllowed` | number | yes |  |
| `viewingDays.placesLeft` | number | yes |  |
| `viewingDays.status` | string | yes | One of: `open` \| `cancelled` \| `closed`. |
| `viewingDays.note` | string | no |  |
| `viewingDays.myBooking` | object | no |  |
| `viewingDays.myBooking.id` | string | yes |  |
| `viewingDays.myBooking.guests` | number | yes |  |
| `roomOpen` | boolean | yes |  |
| `perks` | string[] | yes |  |

```json
{
  "holder": true,
  "shares": 0,
  "since": "string",
  "pctText": "string",
  "badge": {
    "pin": "string",
    "alias": "string",
    "text": "string"
  },
  "visit": {
    "arPath": "string",
    "worldPath": "string",
    "text": "string"
  },
  "viewingDays": [
    {
      "id": "string",
      "startsAt": "string",
      "endsAt": "string",
      "location": "string",
      "capacity": 0,
      "guestsAllowed": 0,
      "placesLeft": 0,
      "status": "open",
      "note": "string",
      "myBooking": {
        "id": "string",
        "guests": 0
      }
    }
  ],
  "roomOpen": true,
  "perks": [
    "string"
  ]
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
curl -X GET "https://crossly.net/api/v1/vault-markets/shares/series/{id}/perks" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/shares/series/{id}/perks', {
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
    "https://crossly.net/api/v1/vault-markets/shares/series/{id}/perks",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/shares/series/{id}/perks", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/shares/series/{id}/perks');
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

uri = URI('https://crossly.net/api/v1/vault-markets/shares/series/{id}/perks')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/shares/series/{id}/perks"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketshareseryperk](https://crossly.net/docs/ref-getvaultmarketshareseryperk). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
