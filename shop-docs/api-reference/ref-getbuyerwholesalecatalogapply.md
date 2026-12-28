<!-- Synced from https://crossly.net/shop/docs/ref-getbuyerwholesalecatalogapply.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The application form for a store's wholesale catalog: the seller's requirements (resale certificate and accepted states, tax id, their custom questions) and your business info pre-filled. applicable=false for a catalog you cannot apply to.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyerwholesalecatalogapply](https://crossly.net/shop/docs/ref-getbuyerwholesalecatalogapply)**, the always-current version.

## The application form for a store's wholesale catalog: the seller's requirements (resale certificate and accepted states, tax id, their custom questions) and your business info pre-filled. applicable=false for a catalog you cannot apply to.

**`GET https://crossly.net/api/v1/buyer/wholesale/catalogs/{storeSlug}/{catalogSlug}/apply`** — The application form for a store's wholesale catalog: the seller's requirements (resale certificate and accepted states, tax id, their custom questions) and your business info pre-filled. applicable=false for a catalog you cannot apply to.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `storeSlug` | path | string | yes |  |
| `catalogSlug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.applicable` | boolean | yes |  |
| `data.catalog` | object | no |  |
| `data.catalog.id` | string | yes |  |
| `data.catalog.name` | string | yes |  |
| `data.sellerName` | string | no |  |
| `data.requirements` | object | yes |  |
| `data.requirements.requireResaleCert` | boolean | yes |  |
| `data.requirements.certStates` | string[] | no |  |
| `data.requirements.requireTaxId` | boolean | yes |  |
| `data.requirements.questions` | GetBuyerWholesaleCatalogApplyResponseDataRequirementsQuestions[] | yes |  |
| `data.prefill` | object | yes |  |
| `data.prefill.businessName` | string | no |  |
| `data.prefill.businessType` | string | no |  |
| `data.prefill.taxId` | string | no |  |
| `data.prefill.resaleCertUrl` | string | no |  |
| `data.prefill.taxExemptStatus` | string | no |  |
| `data.prefill.businessVerified` | boolean | yes |  |

```json
{
  "data": {
    "applicable": true,
    "catalog": {
      "id": "string",
      "name": "string"
    },
    "sellerName": "string",
    "requirements": {
      "requireResaleCert": true,
      "certStates": [
        "string"
      ],
      "requireTaxId": true,
      "questions": [
        {
          "id": "string",
          "label": "string",
          "type": "number",
          "options": [
            "string"
          ],
          "required": true
        }
      ]
    },
    "prefill": {
      "businessName": "string",
      "businessType": "string",
      "taxId": "string",
      "resaleCertUrl": "string",
      "taxExemptStatus": "string",
      "businessVerified": true
    }
  }
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X GET "https://crossly.net/api/v1/buyer/wholesale/catalogs/{storeSlug}/{catalogSlug}/apply" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/wholesale/catalogs/{storeSlug}/{catalogSlug}/apply', {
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
    "https://crossly.net/api/v1/buyer/wholesale/catalogs/{storeSlug}/{catalogSlug}/apply",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/wholesale/catalogs/{storeSlug}/{catalogSlug}/apply", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/wholesale/catalogs/{storeSlug}/{catalogSlug}/apply');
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

uri = URI('https://crossly.net/api/v1/buyer/wholesale/catalogs/{storeSlug}/{catalogSlug}/apply')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/wholesale/catalogs/{storeSlug}/{catalogSlug}/apply"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyerwholesalecatalogapply](https://crossly.net/shop/docs/ref-getbuyerwholesalecatalogapply). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
