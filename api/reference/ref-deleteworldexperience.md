<!-- Synced from https://crossly.net/docs/ref-deleteworldexperience.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Delete a game (a tombstone, restorable for 30 days). Body { confirmName } = the game's name.

> Read this page on crossly.net: **[crossly.net/docs/ref-deleteworldexperience](https://crossly.net/docs/ref-deleteworldexperience)**, the always-current version.

## Delete a game (a tombstone, restorable for 30 days). Body { confirmName } = the game's name.

**`DELETE https://crossly.net/api/v1/worlds/experiences/{experienceId}`** — Delete a game (a tombstone, restorable for 30 days). Body { confirmName } = the game's name.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `confirmName` | string | yes |  |

```json
{
  "confirmName": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.experience` | object | yes |  |
| `data.experience.id` | string | yes |  |
| `data.experience.slug` | string | yes |  |
| `data.experience.name` | string | yes |  |
| `data.experience.description` | string | yes |  |
| `data.experience.genre` | string | yes |  |
| `data.experience.rating` | string | yes |  |
| `data.experience.ratingDescriptors` | string[] | yes | Content descriptors + interactive elements from the rating questionnaire (0860). |
| `data.experience.visibility` | string | yes |  |
| `data.experience.status` | string | yes |  |
| `data.experience.iconUrl` | string | no |  |
| `data.experience.tags` | string[] | yes |  |
| `data.experience.devices` | string[] | yes |  |
| `data.experience.languages` | string[] | yes | 1170: Details (shared/carnival). |
| `data.experience.socialLinks` | KindUrl[] | yes |  |
| `data.experience.chatSettings` | object | yes |  |
| `data.experience.template` | string | no |  |
| `data.experience.reviewed` | boolean | yes | A person has approved a publish of it (needed before it may be opened to the public). |
| `data.experience.createdAt` | string | yes |  |
| `data.experience.updatedAt` | string | yes |  |
| `data.deletedAt` | string | yes |  |
| `data.restorableUntil` | string | yes |  |
| `data.subscriptionsStopped` | number | yes |  |

```json
{
  "data": {
    "experience": {
      "id": "string",
      "slug": "string",
      "name": "string",
      "description": "string",
      "genre": "string",
      "rating": "string",
      "ratingDescriptors": [
        "string"
      ],
      "visibility": "string",
      "status": "string",
      "iconUrl": "string",
      "tags": [
        "string"
      ],
      "devices": [
        "string"
      ],
      "languages": [
        "string"
      ],
      "socialLinks": [
        {
          "kind": "string",
          "url": "string"
        }
      ],
      "chatSettings": {
        "textChat": true,
        "filter": "standard"
      },
      "template": "string",
      "reviewed": true,
      "createdAt": "string",
      "updatedAt": "string"
    },
    "deletedAt": "string",
    "restorableUntil": "string",
    "subscriptionsStopped": 0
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
curl -X DELETE "https://crossly.net/api/v1/worlds/experiences/{experienceId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"confirmName":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}', {
  method: 'DELETE',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"confirmName":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "DELETE",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"confirmName": "string"},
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
	req, _ := http.NewRequest("DELETE", "https://crossly.net/api/v1/worlds/experiences/{experienceId}", strings.NewReader(`{"confirmName":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'DELETE');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"confirmName":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}')
req = Net::HTTP::Delete.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"confirmName":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("DELETE", BodyPublishers.ofString("{\"confirmName\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-deleteworldexperience](https://crossly.net/docs/ref-deleteworldexperience). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
