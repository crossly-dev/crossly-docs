<!-- Synced from https://crossly.net/docs/ref-getmarketplaceadcampaign.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One marketplace campaign with its listings enrolled, sales while promoted and estimated ad fees (30 days).

> Read this page on crossly.net: **[crossly.net/docs/ref-getmarketplaceadcampaign](https://crossly.net/docs/ref-getmarketplaceadcampaign)**, the always-current version.

## One marketplace campaign with its listings enrolled, sales while promoted and estimated ad fees (30 days).

**`GET https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}`** — One marketplace campaign with its listings enrolled, sales while promoted and estimated ad fees (30 days).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `platform` | path | string | yes |  |
| `campaignId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.kind` | string | yes |  |
| `data.programLabel` | string | yes | The registry program's name (Promoted Listings General, Boosted listings …). |
| `data.listingsEnrolled` | number | yes |  |
| `data.salesWhilePromoted` | number | yes | Sales of enrolled listings while their ad ran, in the window. |
| `data.salesWhilePromotedCents` | number | yes |  |
| `data.estAdFeesCents` | number | no | Cost-per-sale programs: those sales at each listing's rate. Null where the marketplace bills otherwise. |
| `data.verbs` | object | yes |  |
| `data.verbs.listAdCampaigns` | string | yes | One of: `unsupported` \| `wired` \| `needs_har`. |
| `data.verbs.createAdCampaign` | string | yes | One of: `unsupported` \| `wired` \| `needs_har`. |
| `data.verbs.addToCampaign` | string | yes | One of: `unsupported` \| `wired` \| `needs_har`. |
| `data.verbs.removeFromCampaign` | string | yes | One of: `unsupported` \| `wired` \| `needs_har`. |
| `data.verbs.setAdRate` | string | yes | One of: `unsupported` \| `wired` \| `needs_har`. |
| `data.verbs.getAdStatus` | string | yes | One of: `unsupported` \| `wired` \| `needs_har`. |
| `data.platform` | string | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.program` | string | yes | One of: `none` \| `bump` \| `boost` \| `promoted_listing_rate` \| `cpc_campaign`. |
| `data.fundingModel` | string | yes |  |
| `data.status` | string | yes |  |
| `data.ratePct` | number | no |  |
| `data.dailyBudgetCents` | number | no |  |
| `data.startsAt` | string | no |  |
| `data.endsAt` | string | no |  |
| `data.syncedAt` | string | yes |  |

```json
{
  "data": {
    "kind": "string",
    "programLabel": "string",
    "listingsEnrolled": 0,
    "salesWhilePromoted": 0,
    "salesWhilePromotedCents": 0,
    "estAdFeesCents": 0,
    "verbs": {
      "listAdCampaigns": "unsupported",
      "createAdCampaign": "unsupported",
      "addToCampaign": "unsupported",
      "removeFromCampaign": "unsupported",
      "setAdRate": "unsupported",
      "getAdStatus": "unsupported"
    },
    "platform": "string",
    "id": "string",
    "name": "string",
    "program": "none",
    "fundingModel": "string",
    "status": "string",
    "ratePct": 0,
    "dailyBudgetCents": 0,
    "startsAt": "string",
    "endsAt": "string",
    "syncedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}', {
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
    "https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}');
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

uri = URI('https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}')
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
    .uri(URI.create("https://crossly.net/api/v1/marketplace-ads/{platform}/campaigns/{campaignId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getmarketplaceadcampaign](https://crossly.net/docs/ref-getmarketplaceadcampaign). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
