<!-- Synced from https://crossly.net/docs/ref-updatelistingadcampaign.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change a marketplace campaign: name, dailyBudgetCents, endsAt (null clears), status paused | running | ended.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatelistingadcampaign](https://crossly.net/docs/ref-updatelistingadcampaign)**, the always-current version.

## Change a marketplace campaign: name, dailyBudgetCents, endsAt (null clears), status paused | running | ended.

**`PATCH https://crossly.net/api/v1/listing-ads/{platform}/campaigns/{campaignId}`** — Change a marketplace campaign: name, dailyBudgetCents, endsAt (null clears), status paused | running | ended.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `platform` | path | string | yes |  |
| `campaignId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | no |  |
| `dailyBudgetCents` | number | no |  |
| `endsAt` | string | no |  |
| `status` | string | no | One of: `paused` \| `running` \| `ended`. |

```json
{
  "name": "string",
  "dailyBudgetCents": 0,
  "endsAt": "string",
  "status": "paused"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/listing-ads/{platform}/campaigns`.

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
curl -X PATCH "https://crossly.net/api/v1/listing-ads/{platform}/campaigns/{campaignId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","dailyBudgetCents":0,"endsAt":"string","status":"paused"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listing-ads/{platform}/campaigns/{campaignId}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","dailyBudgetCents":0,"endsAt":"string","status":"paused"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/listing-ads/{platform}/campaigns/{campaignId}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "dailyBudgetCents": 0, "endsAt": "string", "status": "paused"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/listing-ads/{platform}/campaigns/{campaignId}", strings.NewReader(`{"name":"string","dailyBudgetCents":0,"endsAt":"string","status":"paused"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listing-ads/{platform}/campaigns/{campaignId}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","dailyBudgetCents":0,"endsAt":"string","status":"paused"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listing-ads/{platform}/campaigns/{campaignId}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","dailyBudgetCents":0,"endsAt":"string","status":"paused"}'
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
    .uri(URI.create("https://crossly.net/api/v1/listing-ads/{platform}/campaigns/{campaignId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"name\":\"string\",\"dailyBudgetCents\":0,\"endsAt\":\"string\",\"status\":\"paused\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatelistingadcampaign](https://crossly.net/docs/ref-updatelistingadcampaign). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
