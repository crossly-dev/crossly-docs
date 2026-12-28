<!-- Synced from https://crossly.net/docs/ref-getstorefrontbrandkit.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A store's brand kit: kit (what you saved: logoUrl, markUrl, colors { primary, accent, ink, paper }, fonts { heading, body }, voice { tone, use, avoid, signOff }, packagingNote; null = not set) and effective (the kit with unset logo/colours filled from the store's theme and Shop profile: what its site, profile, lookbooks, stories and Write with AI start from).

> Read this page on crossly.net: **[crossly.net/docs/ref-getstorefrontbrandkit](https://crossly.net/docs/ref-getstorefrontbrandkit)**, the always-current version.

## A store's brand kit: kit (what you saved: logoUrl, markUrl, colors { primary, accent, ink, paper }, fonts { heading, body }, voice { tone, use, avoid, signOff }, packagingNote; null = not set) and effective (the kit with unset logo/colours filled from the store's theme and Shop profile: what its site, profile, lookbooks, stories and Write with AI start from).

**`GET https://crossly.net/api/v1/storefronts/{id}/brand-kit`** — A store's brand kit: kit (what you saved: logoUrl, markUrl, colors { primary, accent, ink, paper }, fonts { heading, body }, voice { tone, use, avoid, signOff }, packagingNote; null = not set) and effective (the kit with unset logo/colours filled from the store's theme and Shop profile: what its site, profile, lookbooks, stories and Write with AI start from).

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
| `data.storefrontId` | string | yes |  |
| `data.kit` | object | yes | What the seller saved ('{}' normalized = nothing set). |
| `data.kit.logoUrl` | string | no |  |
| `data.kit.markUrl` | string | no |  |
| `data.kit.colors` | object | yes |  |
| `data.kit.fonts` | object | yes |  |
| `data.kit.voice` | object | yes |  |
| `data.kit.packagingNote` | string | no |  |
| `data.effective` | object | yes | What the seller saved ('{}' normalized = nothing set). |
| `data.effective.logoUrl` | string | no |  |
| `data.effective.markUrl` | string | no |  |
| `data.effective.colors` | object | yes |  |
| `data.effective.fonts` | object | yes |  |
| `data.effective.voice` | object | yes |  |
| `data.effective.packagingNote` | string | no |  |

```json
{
  "data": {
    "storefrontId": "string",
    "kit": {
      "logoUrl": "string",
      "markUrl": "string",
      "colors": {
        "primary": "string",
        "paper": "string",
        "accent": "string",
        "ink": "string"
      },
      "fonts": {
        "heading": "inter",
        "body": "inter"
      },
      "voice": {
        "tone": "friendly",
        "use": [
          "string"
        ],
        "avoid": [
          "string"
        ],
        "signOff": "string"
      },
      "packagingNote": "string"
    },
    "effective": {
      "logoUrl": "string",
      "markUrl": "string",
      "colors": {
        "primary": "string",
        "paper": "string",
        "accent": "string",
        "ink": "string"
      },
      "fonts": {
        "heading": "inter",
        "body": "inter"
      },
      "voice": {
        "tone": "friendly",
        "use": [
          "string"
        ],
        "avoid": [
          "string"
        ],
        "signOff": "string"
      },
      "packagingNote": "string"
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
curl -X GET "https://crossly.net/api/v1/storefronts/{id}/brand-kit" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefronts/{id}/brand-kit', {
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
    "https://crossly.net/api/v1/storefronts/{id}/brand-kit",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/storefronts/{id}/brand-kit", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefronts/{id}/brand-kit');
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

uri = URI('https://crossly.net/api/v1/storefronts/{id}/brand-kit')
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
    .uri(URI.create("https://crossly.net/api/v1/storefronts/{id}/brand-kit"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getstorefrontbrandkit](https://crossly.net/docs/ref-getstorefrontbrandkit). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
