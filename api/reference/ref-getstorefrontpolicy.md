<!-- Synced from https://crossly.net/docs/ref-getstorefrontpolicy.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A store's policies: per kind (shipping, return, payment) the preset the store picked (presetId, null = your default) and what the store resolves to (resolvedPresetId, resolvedPresetName, level: store | seller_default | legacy | default, body).

> Read this page on crossly.net: **[crossly.net/docs/ref-getstorefrontpolicy](https://crossly.net/docs/ref-getstorefrontpolicy)**, the always-current version.

## A store's policies: per kind (shipping, return, payment) the preset the store picked (presetId, null = your default) and what the store resolves to (resolvedPresetId, resolvedPresetName, level: store | seller_default | legacy | default, body).

**`GET https://crossly.net/api/v1/storefronts/{id}/policies`** — A store's policies: per kind (shipping, return, payment) the preset the store picked (presetId, null = your default) and what the store resolves to (resolvedPresetId, resolvedPresetName, level: store | seller_default | legacy | default, body).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.shipping` | object | yes |  |
| `data.shipping.presetId` | string | no | The preset the store picked, or null (= the seller's default). |
| `data.shipping.resolvedPresetId` | string | no | What the store resolves to: preset id / name / level. |
| `data.shipping.resolvedPresetName` | string | no |  |
| `data.shipping.level` | string | yes | One of: `store` \| `default` \| `override` \| `legacy` \| `listing` \| `seller_default`. |
| `data.shipping.body` | object | no |  |
| `data.return` | object | yes |  |
| `data.return.presetId` | string | no | The preset the store picked, or null (= the seller's default). |
| `data.return.resolvedPresetId` | string | no | What the store resolves to: preset id / name / level. |
| `data.return.resolvedPresetName` | string | no |  |
| `data.return.level` | string | yes | One of: `store` \| `default` \| `override` \| `legacy` \| `listing` \| `seller_default`. |
| `data.return.body` | object | no |  |
| `data.payment` | object | yes |  |
| `data.payment.presetId` | string | no | The preset the store picked, or null (= the seller's default). |
| `data.payment.resolvedPresetId` | string | no | What the store resolves to: preset id / name / level. |
| `data.payment.resolvedPresetName` | string | no |  |
| `data.payment.level` | string | yes | One of: `store` \| `default` \| `override` \| `legacy` \| `listing` \| `seller_default`. |
| `data.payment.body` | object | no |  |

```json
{
  "data": {
    "shipping": {
      "presetId": "string",
      "resolvedPresetId": "string",
      "resolvedPresetName": "string",
      "level": "store",
      "body": {}
    },
    "return": {
      "presetId": "string",
      "resolvedPresetId": "string",
      "resolvedPresetName": "string",
      "level": "store",
      "body": {}
    },
    "payment": {
      "presetId": "string",
      "resolvedPresetId": "string",
      "resolvedPresetName": "string",
      "level": "store",
      "body": {}
    }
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
curl -X GET "https://crossly.net/api/v1/storefronts/{id}/policies" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefronts/{id}/policies', {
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
    "https://crossly.net/api/v1/storefronts/{id}/policies",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/storefronts/{id}/policies", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefronts/{id}/policies');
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

uri = URI('https://crossly.net/api/v1/storefronts/{id}/policies')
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
    .uri(URI.create("https://crossly.net/api/v1/storefronts/{id}/policies"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getstorefrontpolicy](https://crossly.net/docs/ref-getstorefrontpolicy). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
