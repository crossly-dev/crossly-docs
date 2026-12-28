<!-- Synced from https://crossly.net/docs/ref-getworldconventionexhibit.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A convention from the exhibitor side: tiers with price, size, capacity and booths left, the rails that pay now, and your own booth (status, fee, paid, checked in, listings).

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldconventionexhibit](https://crossly.net/docs/ref-getworldconventionexhibit)**, the always-current version.

## A convention from the exhibitor side: tiers with price, size, capacity and booths left, the rails that pay now, and your own booth (status, fee, paid, checked in, listings).

**`GET https://crossly.net/api/v1/world/conventions/{id}/exhibit`** — A convention from the exhibitor side: tiers with price, size, capacity and booths left, the rails that pay now, and your own booth (status, fee, paid, checked in, listings).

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
| `convention` | object | yes |  |
| `convention.id` | string | yes |  |
| `convention.title` | string | yes |  |
| `convention.description` | string | no |  |
| `convention.status` | string | yes |  |
| `convention.startsAt` | string | yes |  |
| `convention.endsAt` | string | yes |  |
| `convention.opensHour` | number | yes |  |
| `convention.closesHour` | number | yes |  |
| `convention.timezone` | string | yes |  |
| `convention.theme` | string | yes |  |
| `convention.bookingMode` | string | yes |  |
| `convention.revenueShareBps` | number | yes |  |
| `convention.categories` | string[] | yes |  |
| `convention.tiered` | boolean | yes | True for a convention made on the full page (tiers); false for a legacy one (one table each). |
| `convention.isHost` | boolean | yes |  |
| `tiers` | GetWorldConventionExhibitResponseTiers[] | yes |  |
| `tiers.id` | string | yes |  |
| `tiers.name` | string | yes |  |
| `tiers.size` | string | yes | One of: `small` \| `large` \| `medium`. |
| `tiers.priceCents` | number | yes |  |
| `tiers.count` | number | yes |  |
| `tiers.left` | number | yes |  |
| `tiers.capacity` | number | yes |  |
| `tiers.perks` | string[] | yes |  |
| `walkIn` | object | no | Where the organiser walks in to design the hall (the Worlds app's hall builder), and visitors walk in. |
| `walkIn.app` | string | yes |  |
| `walkIn.web` | string | yes |  |
| `rails` | object | yes |  |
| `rails.effective` | GetWorldConventionExhibitResponseRailsEffectiveItem[] | yes |  |
| `rails.showCbxNotLive` | boolean | yes |  |
| `mine` | object | no |  |
| `mine.exhibitorId` | string | yes |  |
| `mine.status` | string | yes |  |
| `mine.tierId` | string | no |  |
| `mine.boothKey` | string | no |  |
| `mine.feeCents` | number | yes |  |
| `mine.paid` | boolean | yes |  |
| `mine.paidCents` | number | yes |  |
| `mine.paymentRail` | string | no |  |
| `mine.checkedInAt` | string | no |  |
| `mine.listingIds` | string[] | yes |  |
| `mine.capacity` | number | yes |  |

```json
{
  "convention": {
    "id": "string",
    "title": "string",
    "description": "string",
    "status": "string",
    "startsAt": "string",
    "endsAt": "string",
    "opensHour": 0,
    "closesHour": 0,
    "timezone": "string",
    "theme": "string",
    "bookingMode": "string",
    "revenueShareBps": 0,
    "categories": [
      "string"
    ],
    "tiered": true,
    "isHost": true
  },
  "tiers": [
    {
      "id": "string",
      "name": "string",
      "size": "small",
      "priceCents": 0,
      "count": 0,
      "left": 0,
      "capacity": 0,
      "perks": [
        "string"
      ]
    }
  ],
  "walkIn": {
    "app": "string",
    "web": "string"
  },
  "rails": {
    "effective": [
      "cash"
    ],
    "showCbxNotLive": true
  },
  "mine": {
    "exhibitorId": "string",
    "status": "string",
    "tierId": "string",
    "boothKey": "string",
    "feeCents": 0,
    "paid": true,
    "paidCents": 0,
    "paymentRail": "string",
    "checkedInAt": "string",
    "listingIds": [
      "string"
    ],
    "capacity": 0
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
curl -X GET "https://crossly.net/api/v1/world/conventions/{id}/exhibit" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/conventions/{id}/exhibit', {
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
    "https://crossly.net/api/v1/world/conventions/{id}/exhibit",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/conventions/{id}/exhibit", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/conventions/{id}/exhibit');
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

uri = URI('https://crossly.net/api/v1/world/conventions/{id}/exhibit')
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
    .uri(URI.create("https://crossly.net/api/v1/world/conventions/{id}/exhibit"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldconventionexhibit](https://crossly.net/docs/ref-getworldconventionexhibit). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
