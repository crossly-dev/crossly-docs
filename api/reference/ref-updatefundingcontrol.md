<!-- Synced from https://crossly.net/docs/ref-updatefundingcontrol.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change your funding spend controls. Enforced at every spend: wholesale checkout, labels, ads, Crossly and Vault fees.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatefundingcontrol](https://crossly.net/docs/ref-updatefundingcontrol)**, the always-current version.

## Change your funding spend controls. Enforced at every spend: wholesale checkout, labels, ads, Crossly and Vault fees.

**`PUT https://crossly.net/api/v1/funding/controls`** — Change your funding spend controls. Enforced at every spend: wholesale checkout, labels, ads, Crossly and Vault fees.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `allowedUses` | UpdateFundingControlRequestAllowedUsesItem[] | no |  |
| `allowedCounterpartyIds` | string[] | no |  |
| `blockedCounterpartyIds` | string[] | no |  |
| `approvalThresholdCents` | number | no |  |
| `twoPersonRule` | boolean | no |  |

```json
{
  "allowedUses": [
    "ads"
  ],
  "allowedCounterpartyIds": [
    "string"
  ],
  "blockedCounterpartyIds": [
    "string"
  ],
  "approvalThresholdCents": 0,
  "twoPersonRule": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.allowedUses` | GetFundingControlResponseDataPolicyAllowedUsesItem[] | no |  |
| `data.allowedCounterpartyIds` | string[] | yes |  |
| `data.blockedCounterpartyIds` | string[] | yes |  |
| `data.approvalThresholdCents` | number | no |  |
| `data.twoPersonRule` | boolean | yes |  |
| `data.updatedAt` | string | no |  |

```json
{
  "data": {
    "allowedUses": [
      "ads"
    ],
    "allowedCounterpartyIds": [
      "string"
    ],
    "blockedCounterpartyIds": [
      "string"
    ],
    "approvalThresholdCents": 0,
    "twoPersonRule": true,
    "updatedAt": "string"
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
curl -X PUT "https://crossly.net/api/v1/funding/controls" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"allowedUses":["ads"],"allowedCounterpartyIds":["string"],"blockedCounterpartyIds":["string"],"approvalThresholdCents":0,"twoPersonRule":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/funding/controls', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"allowedUses":["ads"],"allowedCounterpartyIds":["string"],"blockedCounterpartyIds":["string"],"approvalThresholdCents":0,"twoPersonRule":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/funding/controls",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"allowedUses": ["ads"], "allowedCounterpartyIds": ["string"], "blockedCounterpartyIds": ["string"], "approvalThresholdCents": 0, "twoPersonRule": True},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/funding/controls", strings.NewReader(`{"allowedUses":["ads"],"allowedCounterpartyIds":["string"],"blockedCounterpartyIds":["string"],"approvalThresholdCents":0,"twoPersonRule":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/funding/controls');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"allowedUses":["ads"],"allowedCounterpartyIds":["string"],"blockedCounterpartyIds":["string"],"approvalThresholdCents":0,"twoPersonRule":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/funding/controls')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"allowedUses":["ads"],"allowedCounterpartyIds":["string"],"blockedCounterpartyIds":["string"],"approvalThresholdCents":0,"twoPersonRule":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/funding/controls"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"allowedUses\":[\"ads\"],\"allowedCounterpartyIds\":[\"string\"],\"blockedCounterpartyIds\":[\"string\"],\"approvalThresholdCents\":0,\"twoPersonRule\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatefundingcontrol](https://crossly.net/docs/ref-updatefundingcontrol). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
