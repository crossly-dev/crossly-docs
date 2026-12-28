<!-- Synced from https://crossly.net/docs/ref-createlistingadcampaign.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a campaign on the marketplace: program (promoted_listing_rate = eBay General, a % of the sale; cpc_campaign = eBay Priority, a daily budget), name, ratePct or dailyBudgetCents, startsAt/endsAt, and the program fields. Idempotency-Key supported.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingadcampaign](https://crossly.net/docs/ref-createlistingadcampaign)**, the always-current version.

## Create a campaign on the marketplace: program (promoted_listing_rate = eBay General, a % of the sale; cpc_campaign = eBay Priority, a daily budget), name, ratePct or dailyBudgetCents, startsAt/endsAt, and the program fields. Idempotency-Key supported.

**`POST https://crossly.net/api/v1/listing-ads/{platform}/campaigns`** — Create a campaign on the marketplace: program (promoted_listing_rate = eBay General, a % of the sale; cpc_campaign = eBay Priority, a daily budget), name, ratePct or dailyBudgetCents, startsAt/endsAt, and the program fields. Idempotency-Key supported.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `platform` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `program` | string | yes | One of: `bump` \| `boost` \| `promoted_listing_rate` \| `cpc_campaign`. |
| `name` | string | yes |  |
| `ratePct` | number | no |  |
| `dailyBudgetCents` | number | no |  |
| `startsAt` | string | no |  |
| `endsAt` | string | no |  |
| `fields` | object | no | The program's other registry fields by key (weeklyBudgetCents, durationDays …). |

```json
{
  "program": "bump",
  "name": "string",
  "ratePct": 0,
  "dailyBudgetCents": 0,
  "startsAt": "string",
  "endsAt": "string",
  "fields": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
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
curl -X POST "https://crossly.net/api/v1/listing-ads/{platform}/campaigns" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"program":"bump","name":"string","ratePct":0,"dailyBudgetCents":0,"startsAt":"string","endsAt":"string","fields":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listing-ads/{platform}/campaigns', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"program":"bump","name":"string","ratePct":0,"dailyBudgetCents":0,"startsAt":"string","endsAt":"string","fields":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listing-ads/{platform}/campaigns",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"program": "bump", "name": "string", "ratePct": 0, "dailyBudgetCents": 0, "startsAt": "string", "endsAt": "string", "fields": {}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listing-ads/{platform}/campaigns", strings.NewReader(`{"program":"bump","name":"string","ratePct":0,"dailyBudgetCents":0,"startsAt":"string","endsAt":"string","fields":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listing-ads/{platform}/campaigns');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"program":"bump","name":"string","ratePct":0,"dailyBudgetCents":0,"startsAt":"string","endsAt":"string","fields":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listing-ads/{platform}/campaigns')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"program":"bump","name":"string","ratePct":0,"dailyBudgetCents":0,"startsAt":"string","endsAt":"string","fields":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/listing-ads/{platform}/campaigns"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"program\":\"bump\",\"name\":\"string\",\"ratePct\":0,\"dailyBudgetCents\":0,\"startsAt\":\"string\",\"endsAt\":\"string\",\"fields\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingadcampaign](https://crossly.net/docs/ref-createlistingadcampaign). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
