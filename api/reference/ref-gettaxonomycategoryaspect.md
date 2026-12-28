<!-- Synced from https://crossly.net/docs/ref-gettaxonomycategoryaspect.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Item-specific aspects (eBay) / properties (Etsy) / hard-coded enums (cookie platforms) for a category.

> Read this page on crossly.net: **[crossly.net/docs/ref-gettaxonomycategoryaspect](https://crossly.net/docs/ref-gettaxonomycategoryaspect)**, the always-current version.

## Item-specific aspects (eBay) / properties (Etsy) / hard-coded enums (cookie platforms) for a category.

**`GET https://crossly.net/api/v1/taxonomy/{platform}/categories/{id}/aspects`** — Item-specific aspects (eBay) / properties (Etsy) / hard-coded enums (cookie platforms) for a category.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `platform` | path | string | yes |  |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `aspects` | GetTaxonomyCategoryAspectResponseAspects[] | yes |  |
| `aspects.name` | string | yes |  |
| `aspects.dataType` | string | yes | 'STRING' \| 'NUMBER' \| 'DATE' — eBay's dataType per aspect. |
| `aspects.enumValues` | string[] | no |  |
| `aspects.required` | boolean | yes |  |
| `aspects.variesByAspect` | boolean | no |  |
| `aspects.maxLength` | number | no | Helpful for client validation — max length when supplied. |
| `aspects.cardinality` | string | yes | Cardinality — SINGLE_VALUE / MULTIPLE_VALUES. |
| `aspects.selectionOnly` | boolean | yes |  |

```json
{
  "aspects": [
    {
      "name": "string",
      "dataType": "string",
      "enumValues": [
        "string"
      ],
      "required": true,
      "variesByAspect": true,
      "maxLength": 0,
      "cardinality": "string",
      "selectionOnly": true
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
curl -X GET "https://crossly.net/api/v1/taxonomy/{platform}/categories/{id}/aspects" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/taxonomy/{platform}/categories/{id}/aspects', {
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
    "https://crossly.net/api/v1/taxonomy/{platform}/categories/{id}/aspects",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/taxonomy/{platform}/categories/{id}/aspects", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/taxonomy/{platform}/categories/{id}/aspects');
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

uri = URI('https://crossly.net/api/v1/taxonomy/{platform}/categories/{id}/aspects')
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
    .uri(URI.create("https://crossly.net/api/v1/taxonomy/{platform}/categories/{id}/aspects"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-gettaxonomycategoryaspect](https://crossly.net/docs/ref-gettaxonomycategoryaspect). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
