<!-- Synced from https://crossly.net/docs/ref-createworkflowchain.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a multi-step workflow chain.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworkflowchain](https://crossly.net/docs/ref-createworkflowchain)**, the always-current version.

## Create a multi-step workflow chain.

**`POST https://crossly.net/api/v1/workflow-chains`** — Create a multi-step workflow chain.

Deprecated: workflow chains are workflows now. Use /v1/workflows.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `triggerId` | string | yes |  |
| `steps` | CreateWorkflowChainRequestSteps[] | yes |  |
| `steps.stepType` | string | yes | One of: `condition` \| `action` \| `wait`. |
| `steps.actionId` | string | no |  |
| `steps.actionConfig` | object | no |  |
| `steps.waitMs` | number | no |  |
| `triggerConfig` | object | no |  |
| `isActive` | boolean | no |  |

```json
{
  "name": "string",
  "triggerId": "string",
  "steps": [
    {
      "stepType": "condition",
      "actionId": "string",
      "actionConfig": {},
      "waitMs": 0
    }
  ],
  "triggerConfig": {},
  "isActive": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |

```json
{
  "id": "string"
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
curl -X POST "https://crossly.net/api/v1/workflow-chains" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","triggerId":"string","steps":[{"stepType":"condition","actionId":"string","actionConfig":{},"waitMs":0}],"triggerConfig":{},"isActive":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/workflow-chains', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","triggerId":"string","steps":[{"stepType":"condition","actionId":"string","actionConfig":{},"waitMs":0}],"triggerConfig":{},"isActive":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/workflow-chains",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "triggerId": "string", "steps": [{"stepType": "condition", "actionId": "string", "actionConfig": {}, "waitMs": 0}], "triggerConfig": {}, "isActive": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/workflow-chains", strings.NewReader(`{"name":"string","triggerId":"string","steps":[{"stepType":"condition","actionId":"string","actionConfig":{},"waitMs":0}],"triggerConfig":{},"isActive":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/workflow-chains');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","triggerId":"string","steps":[{"stepType":"condition","actionId":"string","actionConfig":{},"waitMs":0}],"triggerConfig":{},"isActive":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/workflow-chains')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","triggerId":"string","steps":[{"stepType":"condition","actionId":"string","actionConfig":{},"waitMs":0}],"triggerConfig":{},"isActive":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/workflow-chains"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"triggerId\":\"string\",\"steps\":[{\"stepType\":\"condition\",\"actionId\":\"string\",\"actionConfig\":{},\"waitMs\":0}],\"triggerConfig\":{},\"isActive\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworkflowchain](https://crossly.net/docs/ref-createworkflowchain). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
