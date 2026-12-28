<!-- Synced from https://crossly.net/docs/ref-updateworldexperiencealertsetting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change alert rules and quiet hours.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateworldexperiencealertsetting](https://crossly.net/docs/ref-updateworldexperiencealertsetting)**, the always-current version.

## Change alert rules and quiet hours.

**`PUT https://crossly.net/api/v1/worlds/experiences/{experienceId}/alerts/settings`** — Change alert rules and quiet hours.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `quietStart` | number | no |  |
| `quietEnd` | number | no |  |
| `utcOffsetMin` | number | no |  |
| `rules` | UpdateWorldExperienceAlertSettingRequestRules[] | no |  |
| `rules.kind` | string | yes | One of: `crash_spike` \| `script_error_spike` \| `retention_drop` \| `revenue_drop` \| `revenue_spike` \| `economy_inflation` \| `experiment_guardrail`. |
| `rules.enabled` | boolean | no |  |
| `rules.threshold` | number | no |  |
| `rules.inbox` | boolean | no |  |
| `rules.webhook` | boolean | no |  |

```json
{
  "quietStart": 0,
  "quietEnd": 0,
  "utcOffsetMin": 0,
  "rules": [
    {
      "kind": "crash_spike",
      "enabled": true,
      "threshold": 0,
      "inbox": true,
      "webhook": true
    }
  ]
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/worlds/experiences/{experienceId}/alerts/settings`.

```json
{
  "data": {
    "quietStart": 0,
    "quietEnd": 0,
    "utcOffsetMin": 0,
    "rules": [
      {
        "kind": "crash_spike",
        "enabled": true,
        "threshold": 0,
        "inbox": true,
        "webhook": true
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
curl -X PUT "https://crossly.net/api/v1/worlds/experiences/{experienceId}/alerts/settings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"quietStart":0,"quietEnd":0,"utcOffsetMin":0,"rules":[{"kind":"crash_spike","enabled":true,"threshold":0,"inbox":true,"webhook":true}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/alerts/settings', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"quietStart":0,"quietEnd":0,"utcOffsetMin":0,"rules":[{"kind":"crash_spike","enabled":true,"threshold":0,"inbox":true,"webhook":true}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/alerts/settings",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"quietStart": 0, "quietEnd": 0, "utcOffsetMin": 0, "rules": [{"kind": "crash_spike", "enabled": True, "threshold": 0, "inbox": True, "webhook": True}]},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/alerts/settings", strings.NewReader(`{"quietStart":0,"quietEnd":0,"utcOffsetMin":0,"rules":[{"kind":"crash_spike","enabled":true,"threshold":0,"inbox":true,"webhook":true}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/alerts/settings');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"quietStart":0,"quietEnd":0,"utcOffsetMin":0,"rules":[{"kind":"crash_spike","enabled":true,"threshold":0,"inbox":true,"webhook":true}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/alerts/settings')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"quietStart":0,"quietEnd":0,"utcOffsetMin":0,"rules":[{"kind":"crash_spike","enabled":true,"threshold":0,"inbox":true,"webhook":true}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/alerts/settings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"quietStart\":0,\"quietEnd\":0,\"utcOffsetMin\":0,\"rules\":[{\"kind\":\"crash_spike\",\"enabled\":true,\"threshold\":0,\"inbox\":true,\"webhook\":true}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateworldexperiencealertsetting](https://crossly.net/docs/ref-updateworldexperiencealertsetting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
