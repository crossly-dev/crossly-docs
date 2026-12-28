<!-- Synced from https://crossly.net/shop/docs/ref-getbuyercompany.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your buyer company (members, roles, approval limits, shared addresses), or null when you are in none.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyercompany](https://crossly.net/shop/docs/ref-getbuyercompany)**, the always-current version.

## Your buyer company (members, roles, approval limits, shared addresses), or null when you are in none.

**`GET https://crossly.net/api/v1/buyer/company`** — Your buyer company (members, roles, approval limits, shared addresses), or null when you are in none.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | no |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.taxId` | string | no |  |
| `data.website` | string | no |  |
| `data.addresses` | BuyerCompanyResponseDataAddresses[] | yes |  |
| `data.addresses.id` | string | yes |  |
| `data.addresses.label` | string | yes |  |
| `data.addresses.name` | string | yes |  |
| `data.addresses.line1` | string | yes |  |
| `data.addresses.line2` | string | no |  |
| `data.addresses.city` | string | yes |  |
| `data.addresses.region` | string | yes |  |
| `data.addresses.postalCode` | string | yes |  |
| `data.addresses.country` | string | yes |  |
| `data.addresses.phone` | string | no |  |
| `data.addresses.isDefault` | boolean | no |  |
| `data.you` | object | yes |  |
| `data.you.memberId` | string | yes |  |
| `data.you.role` | string | yes | One of: `buyer` \| `owner` \| `viewer` \| `accounts_payable`. |
| `data.you.approvalLimitCents` | number | no |  |
| `data.members` | BuyerCompanyResponseDataMembers[] | yes |  |
| `data.members.id` | string | yes |  |
| `data.members.userId` | string | no |  |
| `data.members.email` | string | no |  |
| `data.members.name` | string | no |  |
| `data.members.role` | string | yes | One of: `buyer` \| `owner` \| `viewer` \| `accounts_payable`. |
| `data.members.approvalLimitCents` | number | no |  |
| `data.members.invited` | boolean | yes |  |
| `data.members.joinedAt` | string | no |  |

```json
{
  "data": {
    "id": "string",
    "name": "string",
    "taxId": "string",
    "website": "string",
    "addresses": [
      {
        "id": "string",
        "label": "string",
        "name": "string",
        "line1": "string",
        "line2": "string",
        "city": "string",
        "region": "string",
        "postalCode": "string",
        "country": "string",
        "phone": "string",
        "isDefault": true
      }
    ],
    "you": {
      "memberId": "string",
      "role": "buyer",
      "approvalLimitCents": 0
    },
    "members": [
      {
        "id": "string",
        "userId": "string",
        "email": "string",
        "name": "string",
        "role": "buyer",
        "approvalLimitCents": 0,
        "invited": true,
        "joinedAt": "2024-01-01T00:00:00Z"
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/buyer/company" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/company', {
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
    "https://crossly.net/api/v1/buyer/company",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/company", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/company');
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

uri = URI('https://crossly.net/api/v1/buyer/company')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/company"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyercompany](https://crossly.net/shop/docs/ref-getbuyercompany). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
