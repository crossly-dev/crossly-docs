<!-- Synced from https://crossly.net/docs/ref-createbrandingdroprestockrun.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Restock run for a sold-out or ended drop: a link-only group buy on one of its restocked listings ({ platformListingId?, tiers, goalQty?, minQtyToProceed?, perBuyerMax?, days?, paymentMode?, priorityHours?, title?, description?, shareCopy? }). Waitlisted, raffle-losing and notify entrants of the drop are told and join first for priorityHours. One run per drop (409 after).

> Read this page on crossly.net: **[crossly.net/docs/ref-createbrandingdroprestockrun](https://crossly.net/docs/ref-createbrandingdroprestockrun)**, the always-current version.

## Restock run for a sold-out or ended drop: a link-only group buy on one of its restocked listings ({ platformListingId?, tiers, goalQty?, minQtyToProceed?, perBuyerMax?, days?, paymentMode?, priorityHours?, title?, description?, shareCopy? }). Waitlisted, raffle-losing and notify entrants of the drop are told and join first for priorityHours. One run per drop (409 after).

**`POST https://crossly.net/api/v1/branding/drops/{id}/restock-run`** — Restock run for a sold-out or ended drop: a link-only group buy on one of its restocked listings ({ platformListingId?, tiers, goalQty?, minQtyToProceed?, perBuyerMax?, days?, paymentMode?, priorityHours?, title?, description?, shareCopy? }). Waitlisted, raffle-losing and notify entrants of the drop are told and join first for priorityHours. One run per drop (409 after).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `tiers` | MinQtyPriceCents[] | yes |  |
| `tiers.minQty` | number | yes |  |
| `tiers.priceCents` | number | yes |  |
| `platformListingId` | string | no | One of the drop's platform listings (uuid). Default: the drop's first listing. |
| `title` | string | no |  |
| `description` | string | no |  |
| `goalQty` | number | no |  |
| `minQtyToProceed` | number | no |  |
| `perBuyerMax` | number | no |  |
| `days` | number | no |  |
| `paymentMode` | string | no | One of: `authorize` \| `pay_refund`. |
| `priorityHours` | number | no | How long the drop's entrants have it to themselves. |
| `shareCopy` | string | no |  |

```json
{
  "tiers": [
    {
      "minQty": 0,
      "priceCents": 0
    }
  ],
  "platformListingId": "string",
  "title": "string",
  "description": "string",
  "goalQty": 0,
  "minQtyToProceed": 0,
  "perBuyerMax": 0,
  "days": 0,
  "paymentMode": "authorize",
  "priorityHours": 0,
  "shareCopy": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.dropId` | string | yes |  |
| `data.groupBuyId` | string | yes |  |
| `data.linkToken` | string | no |  |
| `data.sharePath` | string | yes | The buyer link to share (link-only pool). |
| `data.goal` | number | yes |  |
| `data.closesAt` | string | yes |  |
| `data.priorityUntil` | string | yes |  |
| `data.entrantsNotified` | number | yes |  |

```json
{
  "data": {
    "dropId": "string",
    "groupBuyId": "string",
    "linkToken": "string",
    "sharePath": "string",
    "goal": 0,
    "closesAt": "string",
    "priorityUntil": "string",
    "entrantsNotified": 0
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
curl -X POST "https://crossly.net/api/v1/branding/drops/{id}/restock-run" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"tiers":[{"minQty":0,"priceCents":0}],"platformListingId":"string","title":"string","description":"string","goalQty":0,"minQtyToProceed":0,"perBuyerMax":0,"days":0,"paymentMode":"authorize","priorityHours":0,"shareCopy":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/branding/drops/{id}/restock-run', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"tiers":[{"minQty":0,"priceCents":0}],"platformListingId":"string","title":"string","description":"string","goalQty":0,"minQtyToProceed":0,"perBuyerMax":0,"days":0,"paymentMode":"authorize","priorityHours":0,"shareCopy":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/branding/drops/{id}/restock-run",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"tiers": [{"minQty": 0, "priceCents": 0}], "platformListingId": "string", "title": "string", "description": "string", "goalQty": 0, "minQtyToProceed": 0, "perBuyerMax": 0, "days": 0, "paymentMode": "authorize", "priorityHours": 0, "shareCopy": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/branding/drops/{id}/restock-run", strings.NewReader(`{"tiers":[{"minQty":0,"priceCents":0}],"platformListingId":"string","title":"string","description":"string","goalQty":0,"minQtyToProceed":0,"perBuyerMax":0,"days":0,"paymentMode":"authorize","priorityHours":0,"shareCopy":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/branding/drops/{id}/restock-run');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"tiers":[{"minQty":0,"priceCents":0}],"platformListingId":"string","title":"string","description":"string","goalQty":0,"minQtyToProceed":0,"perBuyerMax":0,"days":0,"paymentMode":"authorize","priorityHours":0,"shareCopy":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/branding/drops/{id}/restock-run')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"tiers":[{"minQty":0,"priceCents":0}],"platformListingId":"string","title":"string","description":"string","goalQty":0,"minQtyToProceed":0,"perBuyerMax":0,"days":0,"paymentMode":"authorize","priorityHours":0,"shareCopy":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/branding/drops/{id}/restock-run"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"tiers\":[{\"minQty\":0,\"priceCents\":0}],\"platformListingId\":\"string\",\"title\":\"string\",\"description\":\"string\",\"goalQty\":0,\"minQtyToProceed\":0,\"perBuyerMax\":0,\"days\":0,\"paymentMode\":\"authorize\",\"priorityHours\":0,\"shareCopy\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createbrandingdroprestockrun](https://crossly.net/docs/ref-createbrandingdroprestockrun). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
