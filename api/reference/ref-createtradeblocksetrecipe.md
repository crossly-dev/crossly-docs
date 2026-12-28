<!-- Synced from https://crossly.net/docs/ref-createtradeblocksetrecipe.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Author a set-completion recipe (a set of items that, once assembled through trading, unlocks a set-master cosmetic you designed). Born unreviewed until ops approves.

> Read this page on crossly.net: **[crossly.net/docs/ref-createtradeblocksetrecipe](https://crossly.net/docs/ref-createtradeblocksetrecipe)**, the always-current version.

## Author a set-completion recipe (a set of items that, once assembled through trading, unlocks a set-master cosmetic you designed). Born unreviewed until ops approves.

**`POST https://crossly.net/api/v1/trade-block/set-recipes`** — Author a set-completion recipe (a set of items that, once assembled through trading, unlocks a set-master cosmetic you designed). Born unreviewed until ops approves.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `members` | CreateTradeBlockEvolutionRecipeRequestInputA[] | yes |  |
| `members.variantId` | string | yes |  |
| `members.condition` | string | no |  |
| `members.gradeKey` | string | no |  |
| `outputCosmeticId` | string | yes |  |
| `note` | string | no |  |

```json
{
  "name": "string",
  "members": [
    {
      "variantId": "string",
      "condition": "string",
      "gradeKey": "string"
    }
  ],
  "outputCosmeticId": "string",
  "note": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `recipe` | object | yes |  |
| `recipe.version` | number | yes |  |
| `recipe.note` | string | no |  |
| `recipe.id` | string | yes |  |
| `recipe.active` | boolean | yes |  |
| `recipe.name` | string | yes |  |
| `recipe.createdAt` | string | yes |  |
| `recipe.updatedAt` | string | yes |  |
| `recipe.reviewedAt` | string | no |  |
| `recipe.members` | CreateTradeBlockEvolutionRecipeRequestInputA[] | yes |  |
| `recipe.members.variantId` | string | yes |  |
| `recipe.members.condition` | string | no |  |
| `recipe.members.gradeKey` | string | no |  |
| `recipe.merchantId` | string | yes |  |
| `recipe.creatorSubjectId` | string | yes |  |
| `recipe.outputCosmeticId` | string | yes |  |
| `recipe.frozenAt` | string | no |  |

```json
{
  "recipe": {
    "version": 0,
    "note": "string",
    "id": "string",
    "active": true,
    "name": "string",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z",
    "reviewedAt": "2024-01-01T00:00:00Z",
    "members": [
      {
        "variantId": "string",
        "condition": "string",
        "gradeKey": "string"
      }
    ],
    "merchantId": "string",
    "creatorSubjectId": "string",
    "outputCosmeticId": "string",
    "frozenAt": "2024-01-01T00:00:00Z"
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
curl -X POST "https://crossly.net/api/v1/trade-block/set-recipes" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","members":[{"variantId":"string","condition":"string","gradeKey":"string"}],"outputCosmeticId":"string","note":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/trade-block/set-recipes', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","members":[{"variantId":"string","condition":"string","gradeKey":"string"}],"outputCosmeticId":"string","note":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/trade-block/set-recipes",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "members": [{"variantId": "string", "condition": "string", "gradeKey": "string"}], "outputCosmeticId": "string", "note": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/trade-block/set-recipes", strings.NewReader(`{"name":"string","members":[{"variantId":"string","condition":"string","gradeKey":"string"}],"outputCosmeticId":"string","note":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/trade-block/set-recipes');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","members":[{"variantId":"string","condition":"string","gradeKey":"string"}],"outputCosmeticId":"string","note":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/trade-block/set-recipes')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","members":[{"variantId":"string","condition":"string","gradeKey":"string"}],"outputCosmeticId":"string","note":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/trade-block/set-recipes"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"members\":[{\"variantId\":\"string\",\"condition\":\"string\",\"gradeKey\":\"string\"}],\"outputCosmeticId\":\"string\",\"note\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createtradeblocksetrecipe](https://crossly.net/docs/ref-createtradeblocksetrecipe). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
