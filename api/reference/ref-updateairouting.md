<!-- Synced from https://crossly.net/docs/ref-updateairouting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Set one AI feature's provider chain, model or on/off.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateairouting](https://crossly.net/docs/ref-updateairouting)**, the always-current version.

## Set one AI feature's provider chain, model or on/off.

**`PUT https://crossly.net/api/v1/ai/routing/{scope}`** — Set one AI feature's provider chain, model or on/off.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `scope` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `chain` | UpdateAiRoutingRequestChain[] | no | The scope's own chain, first = primary; [] = only the "All" keys serve it. |
| `chain.keyId` | string | yes |  |
| `chain.model` | string | no |  |
| `enabled` | boolean | no |  |
| `model` | string | no |  |

```json
{
  "chain": [
    {
      "keyId": "string",
      "model": "string"
    }
  ],
  "enabled": true,
  "model": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `success` | boolean | yes |  |
| `routing` | object | yes |  |
| `routing.groups` | GetAiRoutingResponseGroups[] | yes |  |
| `routing.groups.id` | string | yes | One of: `listing` \| `photo` \| `magic` \| `support` \| `workflows` \| `images` \| `creator` \| `marketing`. |
| `routing.groups.label` | string | yes |  |
| `routing.groups.scopes` | object[] | yes |  |
| `routing.image` | object | yes |  |
| `routing.image.provider` | string | no | The explicit choice (grant or pin); null = automatic. One of: `openai` \| `google` \| `xai` \| `together`. |
| `routing.image.model` | string | no |  |
| `routing.image.resolvedProvider` | string | no | One of: `openai` \| `google` \| `xai` \| `together`. |
| `routing.image.resolvedModel` | string | no |  |
| `routing.image.supportedProviders` | GetAiRoutingResponseImageSupportedProvidersItem[] | yes |  |
| `routing.image.error` | string | no |  |
| `routing.configured` | boolean | yes | True when the store has at least one key. |

```json
{
  "success": true,
  "routing": {
    "groups": [
      {
        "id": "listing",
        "label": "string",
        "scopes": [
          {}
        ]
      }
    ],
    "image": {
      "provider": "openai",
      "model": "string",
      "resolvedProvider": "openai",
      "resolvedModel": "string",
      "supportedProviders": [
        "openai"
      ],
      "error": "string"
    },
    "configured": true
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
curl -X PUT "https://crossly.net/api/v1/ai/routing/{scope}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"chain":[{"keyId":"string","model":"string"}],"enabled":true,"model":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/ai/routing/{scope}', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"chain":[{"keyId":"string","model":"string"}],"enabled":true,"model":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/ai/routing/{scope}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"chain": [{"keyId": "string", "model": "string"}], "enabled": True, "model": "string"},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/ai/routing/{scope}", strings.NewReader(`{"chain":[{"keyId":"string","model":"string"}],"enabled":true,"model":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/ai/routing/{scope}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"chain":[{"keyId":"string","model":"string"}],"enabled":true,"model":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/ai/routing/{scope}')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"chain":[{"keyId":"string","model":"string"}],"enabled":true,"model":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/ai/routing/{scope}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"chain\":[{\"keyId\":\"string\",\"model\":\"string\"}],\"enabled\":true,\"model\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateairouting](https://crossly.net/docs/ref-updateairouting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
