<!-- Synced from https://crossly.net/docs/ref-deletevaultmarketunitevidence.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Take back a scan you added to your vault unit (intake evidence stays).

> Read this page on crossly.net: **[crossly.net/docs/ref-deletevaultmarketunitevidence](https://crossly.net/docs/ref-deletevaultmarketunitevidence)**, the always-current version.

## Take back a scan you added to your vault unit (intake evidence stays).

**`DELETE https://crossly.net/api/v1/vault-markets/units/{id}/evidence/{evidenceId}`** — Take back a scan you added to your vault unit (intake evidence stays).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |
| `evidenceId` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/vault-markets/units/{id}/evidence`.

```json
{
  "vaultItemId": "string",
  "scans": [
    {
      "id": "string",
      "captureId": "string",
      "source": "deposit",
      "atIntake": true,
      "capturedAt": "string",
      "qualityScore": 0,
      "longestEdgeMm": 0,
      "modelUrl": "string",
      "textureUrl": "string",
      "spinUrl": "string",
      "fidelity": "string",
      "render": "photos",
      "photos": [
        "string"
      ]
    }
  ],
  "grades": [
    {
      "id": "string",
      "submissionId": "string",
      "source": "deposit",
      "atIntake": true,
      "byCrossly": true,
      "graderSlug": "string",
      "graderName": "string",
      "tierSlug": "string",
      "grade": "string",
      "qualifier": "string",
      "sealGrade": "string",
      "certNumber": "string",
      "gradeKey": "string",
      "certVerified": true,
      "verifiedAt": "string",
      "prescreen": true,
      "prescreenNote": "string",
      "intakePhotos": [
        "string"
      ],
      "status": "string",
      "gradedAt": "string"
    }
  ],
  "model": {
    "kind": "textured",
    "url": "string",
    "longestEdgeMm": 0
  },
  "summary": {
    "scans": 0,
    "grades": 0,
    "verifiedGrade": true,
    "atIntake": true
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
curl -X DELETE "https://crossly.net/api/v1/vault-markets/units/{id}/evidence/{evidenceId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/units/{id}/evidence/{evidenceId}', {
  method: 'DELETE',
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
    "DELETE",
    "https://crossly.net/api/v1/vault-markets/units/{id}/evidence/{evidenceId}",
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
	req, _ := http.NewRequest("DELETE", "https://crossly.net/api/v1/vault-markets/units/{id}/evidence/{evidenceId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/units/{id}/evidence/{evidenceId}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'DELETE');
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

uri = URI('https://crossly.net/api/v1/vault-markets/units/{id}/evidence/{evidenceId}')
req = Net::HTTP::Delete.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/units/{id}/evidence/{evidenceId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("DELETE", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-deletevaultmarketunitevidence](https://crossly.net/docs/ref-deletevaultmarketunitevidence). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
