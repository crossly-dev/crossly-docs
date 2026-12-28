<!-- Synced from https://crossly.net/docs/ref-updateinboxsetting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Save the inbox settings: slaWarnHours / slaBreachHours (1-720, red at or after amber) and autoAssignRules (each names a platform and/or a label and an assigneeUserId on the team). Fields left out keep their value.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateinboxsetting](https://crossly.net/docs/ref-updateinboxsetting)**, the always-current version.

## Save the inbox settings: slaWarnHours / slaBreachHours (1-720, red at or after amber) and autoAssignRules (each names a platform and/or a label and an assigneeUserId on the team). Fields left out keep their value.

**`PUT https://crossly.net/api/v1/inbox/settings`** — Save the inbox settings: slaWarnHours / slaBreachHours (1-720, red at or after amber) and autoAssignRules (each names a platform and/or a label and an assigneeUserId on the team). Fields left out keep their value.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `slaWarnHours` | number | no |  |
| `slaBreachHours` | number | no |  |
| `autoAssignRules` | UpdateInboxSettingRequestAutoAssignRules[] | no |  |
| `autoAssignRules.assigneeUserId` | string | yes |  |
| `autoAssignRules.id` | string | no |  |
| `autoAssignRules.platform` | string | no |  |
| `autoAssignRules.label` | string | no |  |

```json
{
  "slaWarnHours": 0,
  "slaBreachHours": 0,
  "autoAssignRules": [
    {
      "assigneeUserId": "string",
      "id": "string",
      "platform": "string",
      "label": "string"
    }
  ]
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/inbox/settings`.

```json
{
  "settings": {
    "autoAssignRules": [
      {
        "id": "string",
        "platform": "string",
        "label": "string",
        "assigneeUserId": "string"
      }
    ],
    "warnHours": 0,
    "breachHours": 0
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
curl -X PUT "https://crossly.net/api/v1/inbox/settings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"slaWarnHours":0,"slaBreachHours":0,"autoAssignRules":[{"assigneeUserId":"string","id":"string","platform":"string","label":"string"}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inbox/settings', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"slaWarnHours":0,"slaBreachHours":0,"autoAssignRules":[{"assigneeUserId":"string","id":"string","platform":"string","label":"string"}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/inbox/settings",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"slaWarnHours": 0, "slaBreachHours": 0, "autoAssignRules": [{"assigneeUserId": "string", "id": "string", "platform": "string", "label": "string"}]},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/inbox/settings", strings.NewReader(`{"slaWarnHours":0,"slaBreachHours":0,"autoAssignRules":[{"assigneeUserId":"string","id":"string","platform":"string","label":"string"}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inbox/settings');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"slaWarnHours":0,"slaBreachHours":0,"autoAssignRules":[{"assigneeUserId":"string","id":"string","platform":"string","label":"string"}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/inbox/settings')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"slaWarnHours":0,"slaBreachHours":0,"autoAssignRules":[{"assigneeUserId":"string","id":"string","platform":"string","label":"string"}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/inbox/settings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"slaWarnHours\":0,\"slaBreachHours\":0,\"autoAssignRules\":[{\"assigneeUserId\":\"string\",\"id\":\"string\",\"platform\":\"string\",\"label\":\"string\"}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateinboxsetting](https://crossly.net/docs/ref-updateinboxsetting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
