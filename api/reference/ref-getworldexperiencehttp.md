<!-- Synced from https://crossly.net/docs/ref-getworldexperiencehttp.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Http settings: declared domains with their review state, secret names (never values), limits and rules.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldexperiencehttp](https://crossly.net/docs/ref-getworldexperiencehttp)**, the always-current version.

## Http settings: declared domains with their review state, secret names (never values), limits and rules.

**`GET https://crossly.net/api/v1/worlds/experiences/{experienceId}/http`** — Http settings: declared domains with their review state, secret names (never values), limits and rules.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.domains` | CreateWorldExperienceHttpDomainResponseData[] | yes |  |
| `data.domains.id` | string | yes |  |
| `data.domains.domain` | string | yes |  |
| `data.domains.wildcard` | boolean | yes |  |
| `data.domains.state` | string | yes | One of: `pending` \| `approved` \| `rejected`. |
| `data.domains.source` | string | yes | One of: `api` \| `studio` \| `world_json`. |
| `data.domains.reason` | string | yes |  |
| `data.domains.declaredAt` | string | yes |  |
| `data.domains.decidedAt` | string | no |  |
| `data.domains.note` | string | no |  |
| `data.secrets` | GetWorldExperienceHttpResponseDataSecrets[] | yes |  |
| `data.secrets.name` | string | yes |  |
| `data.secrets.hosts` | string[] | yes |  |
| `data.secrets.updatedAt` | string | yes |  |
| `data.secrets.placeholder` | string | yes |  |
| `data.limits` | object | yes |  |
| `data.limits.maxUrlChars` | number | yes |  |
| `data.limits.maxRequestBytes` | number | yes |  |
| `data.limits.maxResponseBytes` | number | yes |  |
| `data.limits.maxHeaders` | number | yes |  |
| `data.limits.maxHeaderBytes` | number | yes |  |
| `data.limits.timeoutMs` | number | yes |  |
| `data.limits.maxRedirects` | number | yes |  |
| `data.limits.perServerPerMinute` | number | yes |  |
| `data.limits.perExperiencePerMinute` | number | yes |  |
| `data.limits.perExperiencePerDay` | number | yes |  |
| `data.methods` | string[] | yes |  |
| `data.rules` | string[] | yes | The rules in words, for the settings page and the docs. |

```json
{
  "data": {
    "domains": [
      {
        "id": "string",
        "domain": "string",
        "wildcard": true,
        "state": "pending",
        "source": "api",
        "reason": "string",
        "declaredAt": "string",
        "decidedAt": "string",
        "note": "string"
      }
    ],
    "secrets": [
      {
        "name": "string",
        "hosts": [
          "string"
        ],
        "updatedAt": "string",
        "placeholder": "string"
      }
    ],
    "limits": {
      "maxUrlChars": 0,
      "maxRequestBytes": 0,
      "maxResponseBytes": 0,
      "maxHeaders": 0,
      "maxHeaderBytes": 0,
      "timeoutMs": 0,
      "maxRedirects": 0,
      "perServerPerMinute": 0,
      "perExperiencePerMinute": 0,
      "perExperiencePerDay": 0
    },
    "methods": [
      "string"
    ],
    "rules": [
      "string"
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
curl -X GET "https://crossly.net/api/v1/worlds/experiences/{experienceId}/http" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/http', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/http",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/http", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/http');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/http')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/http"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldexperiencehttp](https://crossly.net/docs/ref-getworldexperiencehttp). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
