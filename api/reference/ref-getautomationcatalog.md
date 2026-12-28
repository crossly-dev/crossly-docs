<!-- Synced from https://crossly.net/docs/ref-getautomationcatalog.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Supported triggerType / actionType / conditionType values for automation rules.

> Read this page on crossly.net: **[crossly.net/docs/ref-getautomationcatalog](https://crossly.net/docs/ref-getautomationcatalog)**, the always-current version.

## Supported triggerType / actionType / conditionType values for automation rules.

**`GET https://crossly.net/api/v1/automation/catalog`** — Supported triggerType / actionType / conditionType values for automation rules.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `triggerTypes` | GetAutomationCatalogResponseTriggerTypes[] | yes |  |
| `triggerTypes.id` | string | yes |  |
| `triggerTypes.label` | string | yes |  |
| `triggerTypes.description` | string | yes |  |
| `triggerTypes.configSchema` | object | yes | JSON schema for the trigger/action/condition `*Config` field. |
| `actionTypes` | GetAutomationCatalogResponseTriggerTypes[] | yes |  |
| `actionTypes.id` | string | yes |  |
| `actionTypes.label` | string | yes |  |
| `actionTypes.description` | string | yes |  |
| `actionTypes.configSchema` | object | yes | JSON schema for the trigger/action/condition `*Config` field. |
| `conditionTypes` | GetAutomationCatalogResponseTriggerTypes[] | yes |  |
| `conditionTypes.id` | string | yes |  |
| `conditionTypes.label` | string | yes |  |
| `conditionTypes.description` | string | yes |  |
| `conditionTypes.configSchema` | object | yes | JSON schema for the trigger/action/condition `*Config` field. |

```json
{
  "triggerTypes": [
    {
      "id": "string",
      "label": "string",
      "description": "string",
      "configSchema": {}
    }
  ],
  "actionTypes": [
    {
      "id": "string",
      "label": "string",
      "description": "string",
      "configSchema": {}
    }
  ],
  "conditionTypes": [
    {
      "id": "string",
      "label": "string",
      "description": "string",
      "configSchema": {}
    }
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
curl -X GET "https://crossly.net/api/v1/automation/catalog" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/automation/catalog', {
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
    "https://crossly.net/api/v1/automation/catalog",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/automation/catalog", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/automation/catalog');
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

uri = URI('https://crossly.net/api/v1/automation/catalog')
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
    .uri(URI.create("https://crossly.net/api/v1/automation/catalog"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getautomationcatalog](https://crossly.net/docs/ref-getautomationcatalog). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
