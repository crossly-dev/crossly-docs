<!-- Synced from https://crossly.net/docs/ref-createintegrationlinearissue.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a Linear issue from a listing, order, inventory item, workflow or marketplace connection, in the connection's team (or `teamId`). The body links back to the record in Crossly.

> Read this page on crossly.net: **[crossly.net/docs/ref-createintegrationlinearissue](https://crossly.net/docs/ref-createintegrationlinearissue)**, the always-current version.

## Create a Linear issue from a listing, order, inventory item, workflow or marketplace connection, in the connection's team (or `teamId`). The body links back to the record in Crossly.

**`POST https://crossly.net/api/v1/integrations/linear/issues`** — Create a Linear issue from a listing, order, inventory item, workflow or marketplace connection, in the connection's team (or `teamId`). The body links back to the record in Crossly.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `recordType` | string | yes | One of: `connection` \| `listing` \| `workflow` \| `order` \| `inventory_item`. |
| `recordId` | string | yes |  |
| `title` | string | no |  |
| `description` | string | no |  |
| `priority` | number | no |  |
| `teamId` | string | no |  |

```json
{
  "recordType": "connection",
  "recordId": "string",
  "title": "string",
  "description": "string",
  "priority": 0,
  "teamId": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `issue` | object | yes |  |
| `issue.id` | string | yes |  |
| `issue.eventKey` | string | yes |  |
| `issue.recordType` | string | no |  |
| `issue.recordId` | string | no |  |
| `issue.state` | string | yes |  |
| `issue.title` | string | yes |  |
| `issue.linearIssueId` | string | no |  |
| `issue.identifier` | string | no |  |
| `issue.url` | string | no |  |
| `issue.occurrences` | number | yes |  |
| `issue.createdAt` | string | yes |  |
| `issue.resolvedAt` | string | no |  |

```json
{
  "issue": {
    "id": "string",
    "eventKey": "string",
    "recordType": "string",
    "recordId": "string",
    "state": "string",
    "title": "string",
    "linearIssueId": "string",
    "identifier": "string",
    "url": "string",
    "occurrences": 0,
    "createdAt": "string",
    "resolvedAt": "string"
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
curl -X POST "https://crossly.net/api/v1/integrations/linear/issues" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"recordType":"connection","recordId":"string","title":"string","description":"string","priority":0,"teamId":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/integrations/linear/issues', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"recordType":"connection","recordId":"string","title":"string","description":"string","priority":0,"teamId":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/integrations/linear/issues",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"recordType": "connection", "recordId": "string", "title": "string", "description": "string", "priority": 0, "teamId": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/integrations/linear/issues", strings.NewReader(`{"recordType":"connection","recordId":"string","title":"string","description":"string","priority":0,"teamId":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/integrations/linear/issues');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"recordType":"connection","recordId":"string","title":"string","description":"string","priority":0,"teamId":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/integrations/linear/issues')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"recordType":"connection","recordId":"string","title":"string","description":"string","priority":0,"teamId":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/integrations/linear/issues"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"recordType\":\"connection\",\"recordId\":\"string\",\"title\":\"string\",\"description\":\"string\",\"priority\":0,\"teamId\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createintegrationlinearissue](https://crossly.net/docs/ref-createintegrationlinearissue). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
