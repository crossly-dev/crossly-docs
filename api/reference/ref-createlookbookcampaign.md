<!-- Synced from https://crossly.net/docs/ref-createlookbookcampaign.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Email a lookbook to customers now or at scheduledAt. Audience kind subscribers | all | repeat | segment {filters} | handles {handles}; only people with marketing consent who have not unsubscribed receive it.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlookbookcampaign](https://crossly.net/docs/ref-createlookbookcampaign)**, the always-current version.

## Email a lookbook to customers now or at scheduledAt. Audience kind subscribers | all | repeat | segment {filters} | handles {handles}; only people with marketing consent who have not unsubscribed receive it.

**`POST https://crossly.net/api/v1/lookbook-campaigns`** — Email a lookbook to customers now or at scheduledAt. Audience kind subscribers | all | repeat | segment {filters} | handles {handles}; only people with marketing consent who have not unsubscribed receive it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `collectionId` | string | yes |  |
| `subject` | string | yes |  |
| `footerAddress` | string | yes |  |
| `audience` | object | yes |  |
| `audience.kind` | string | yes | One of: `repeat` \| `all` \| `segment` \| `subscribers` \| `handles`. |
| `credentialId` | string | no |  |
| `preheader` | string | no |  |
| `intro` | string | no |  |
| `scheduledAt` | string | no |  |
| `idempotencyKey` | string | no |  |

```json
{
  "collectionId": "string",
  "subject": "string",
  "footerAddress": "string",
  "audience": {
    "kind": "repeat"
  },
  "credentialId": "string",
  "preheader": "string",
  "intro": "string",
  "scheduledAt": "string",
  "idempotencyKey": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.error` | string | no |  |
| `data.status` | string | yes |  |
| `data.id` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.startedAt` | string | no |  |
| `data.subject` | string | yes |  |
| `data.finishedAt` | string | no |  |
| `data.skippedCount` | number | yes |  |
| `data.sellerUserId` | string | yes |  |
| `data.scheduledAt` | string | yes |  |
| `data.designVersion` | number | yes |  |
| `data.collectionId` | string | yes |  |
| `data.idempotencyKey` | string | no |  |
| `data.credentialId` | string | no |  |
| `data.preheader` | string | no |  |
| `data.intro` | string | no |  |
| `data.footerAddress` | string | yes |  |
| `data.recipientsTotal` | number | yes |  |
| `data.sentCount` | number | yes |  |
| `data.failedCount` | number | yes |  |
| `data.openedCount` | number | yes |  |
| `data.clickedCount` | number | yes |  |
| `data.bouncedCount` | number | yes |  |
| `data.unsubscribedCount` | number | yes |  |
| `data.createdVia` | string | yes |  |

```json
{
  "data": {
    "error": "string",
    "status": "string",
    "id": "string",
    "createdAt": "2024-01-01T00:00:00Z",
    "startedAt": "2024-01-01T00:00:00Z",
    "subject": "string",
    "finishedAt": "2024-01-01T00:00:00Z",
    "skippedCount": 0,
    "sellerUserId": "string",
    "scheduledAt": "2024-01-01T00:00:00Z",
    "designVersion": 0,
    "collectionId": "string",
    "idempotencyKey": "string",
    "credentialId": "string",
    "preheader": "string",
    "intro": "string",
    "footerAddress": "string",
    "recipientsTotal": 0,
    "sentCount": 0,
    "failedCount": 0,
    "openedCount": 0,
    "clickedCount": 0,
    "bouncedCount": 0,
    "unsubscribedCount": 0,
    "createdVia": "string"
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
curl -X POST "https://crossly.net/api/v1/lookbook-campaigns" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"collectionId":"string","subject":"string","footerAddress":"string","audience":{"kind":"repeat"},"credentialId":"string","preheader":"string","intro":"string","scheduledAt":"string","idempotencyKey":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/lookbook-campaigns', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"collectionId":"string","subject":"string","footerAddress":"string","audience":{"kind":"repeat"},"credentialId":"string","preheader":"string","intro":"string","scheduledAt":"string","idempotencyKey":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/lookbook-campaigns",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"collectionId": "string", "subject": "string", "footerAddress": "string", "audience": {"kind": "repeat"}, "credentialId": "string", "preheader": "string", "intro": "string", "scheduledAt": "string", "idempotencyKey": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/lookbook-campaigns", strings.NewReader(`{"collectionId":"string","subject":"string","footerAddress":"string","audience":{"kind":"repeat"},"credentialId":"string","preheader":"string","intro":"string","scheduledAt":"string","idempotencyKey":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/lookbook-campaigns');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"collectionId":"string","subject":"string","footerAddress":"string","audience":{"kind":"repeat"},"credentialId":"string","preheader":"string","intro":"string","scheduledAt":"string","idempotencyKey":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/lookbook-campaigns')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"collectionId":"string","subject":"string","footerAddress":"string","audience":{"kind":"repeat"},"credentialId":"string","preheader":"string","intro":"string","scheduledAt":"string","idempotencyKey":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/lookbook-campaigns"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"collectionId\":\"string\",\"subject\":\"string\",\"footerAddress\":\"string\",\"audience\":{\"kind\":\"repeat\"},\"credentialId\":\"string\",\"preheader\":\"string\",\"intro\":\"string\",\"scheduledAt\":\"string\",\"idempotencyKey\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlookbookcampaign](https://crossly.net/docs/ref-createlookbookcampaign). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
