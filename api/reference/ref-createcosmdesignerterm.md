<!-- Synced from https://crossly.net/docs/ref-createcosmdesignerterm.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# POST /v1/cosm/designer/terms

> Read this page on crossly.net: **[crossly.net/docs/ref-createcosmdesignerterm](https://crossly.net/docs/ref-createcosmdesignerterm)**, the always-current version.

## POST /v1/cosm/designer/terms

**`POST https://crossly.net/api/v1/cosm/designer/terms`**

Publish terms for a design. Never edits: every change is a new version, and a copy sold under an earlier one keeps those terms forever. Only the designer may call it. Collaborator shares are of the ROYALTY rather than the sale price and may total at most 100%, with the remainder staying with the designer; a total above 100% is refused rather than scaled down.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `subjectId` | string | yes |  |
| `cosmeticId` | string | yes |  |
| `resaleAllowed` | boolean | no |  |
| `maxResaleBaseUnits` | string | no |  |
| `minResaleBaseUnits` | string | no |  |
| `secondaryRoyaltyBps` | number | no |  |
| `splits` | CreateCosmDesignerTermRequestSplits[] | no |  |
| `splits.recipientSubjectId` | string | yes |  |
| `splits.shareBps` | number | yes |  |
| `splits.memo` | string | no |  |

```json
{
  "subjectId": "string",
  "cosmeticId": "string",
  "resaleAllowed": true,
  "maxResaleBaseUnits": "string",
  "minResaleBaseUnits": "string",
  "secondaryRoyaltyBps": 0,
  "splits": [
    {
      "recipientSubjectId": "string",
      "shareBps": 0,
      "memo": "string"
    }
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.policyId` | string | yes |  |
| `data.version` | number | yes |  |

```json
{
  "data": {
    "policyId": "string",
    "version": 0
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
curl -X POST "https://crossly.net/api/v1/cosm/designer/terms" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"subjectId":"string","cosmeticId":"string","resaleAllowed":true,"maxResaleBaseUnits":"string","minResaleBaseUnits":"string","secondaryRoyaltyBps":0,"splits":[{"recipientSubjectId":"string","shareBps":0,"memo":"string"}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/cosm/designer/terms', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"subjectId":"string","cosmeticId":"string","resaleAllowed":true,"maxResaleBaseUnits":"string","minResaleBaseUnits":"string","secondaryRoyaltyBps":0,"splits":[{"recipientSubjectId":"string","shareBps":0,"memo":"string"}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/cosm/designer/terms",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"subjectId": "string", "cosmeticId": "string", "resaleAllowed": True, "maxResaleBaseUnits": "string", "minResaleBaseUnits": "string", "secondaryRoyaltyBps": 0, "splits": [{"recipientSubjectId": "string", "shareBps": 0, "memo": "string"}]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/cosm/designer/terms", strings.NewReader(`{"subjectId":"string","cosmeticId":"string","resaleAllowed":true,"maxResaleBaseUnits":"string","minResaleBaseUnits":"string","secondaryRoyaltyBps":0,"splits":[{"recipientSubjectId":"string","shareBps":0,"memo":"string"}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/cosm/designer/terms');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"subjectId":"string","cosmeticId":"string","resaleAllowed":true,"maxResaleBaseUnits":"string","minResaleBaseUnits":"string","secondaryRoyaltyBps":0,"splits":[{"recipientSubjectId":"string","shareBps":0,"memo":"string"}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/cosm/designer/terms')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"subjectId":"string","cosmeticId":"string","resaleAllowed":true,"maxResaleBaseUnits":"string","minResaleBaseUnits":"string","secondaryRoyaltyBps":0,"splits":[{"recipientSubjectId":"string","shareBps":0,"memo":"string"}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/cosm/designer/terms"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"subjectId\":\"string\",\"cosmeticId\":\"string\",\"resaleAllowed\":true,\"maxResaleBaseUnits\":\"string\",\"minResaleBaseUnits\":\"string\",\"secondaryRoyaltyBps\":0,\"splits\":[{\"recipientSubjectId\":\"string\",\"shareBps\":0,\"memo\":\"string\"}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createcosmdesignerterm](https://crossly.net/docs/ref-createcosmdesignerterm). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
