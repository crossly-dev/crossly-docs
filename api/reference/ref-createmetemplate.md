<!-- Synced from https://crossly.net/docs/ref-createmetemplate.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a template.

> Read this page on crossly.net: **[crossly.net/docs/ref-createmetemplate](https://crossly.net/docs/ref-createmetemplate)**, the always-current version.

## Create a template.

**`POST https://crossly.net/api/v1/me/templates`** — Create a template.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `scope` | string | no | One of: `description` \| `listing`. |
| `name` | string | no |  |
| `notes` | string | no |  |
| `description` | string | no |  |
| `descriptionVariants` | string[] | no |  |
| `title` | string | no |  |
| `titleVariants` | string[] | no |  |
| `brand` | string | no |  |
| `condition` | string | no | One of: `new` \| `fair` \| `good` \| `like_new` \| `poor`. |
| `color` | string | no |  |
| `material` | string | no |  |
| `size` | string | no |  |
| `sizeSystem` | string | no |  |
| `weightOz` | number | no |  |
| `dimensions` | object | no |  |
| `dimensions.lengthIn` | number | no |  |
| `dimensions.widthIn` | number | no |  |
| `dimensions.heightIn` | number | no |  |
| `categoryPath` | object | no | Category path — split into [main, sub, sub2] when present. eBay categoryPath is the cleanest source. |
| `categoryPath.main` | string | no |  |
| `categoryPath.sub` | string | no |  |
| `categoryPath.sub2` | string | no |  |
| `department` | string | no |  |
| `gender` | string | no |  |
| `style` | string | no |  |
| `pattern` | string | no |  |
| `itemType` | string | no |  |
| `tags` | string[] | no |  |
| `platformOverrides` | object | no |  |
| `defaultForCategory` | string | no |  |
| `isDefault` | boolean | no |  |
| `defaultForAll` | boolean | no | Apply this template to the empty fields of every new listing. Setting it clears the seller's previous one. |
| `extras` | object | no |  |
| `sortOrder` | number | no |  |

```json
{
  "scope": "description",
  "name": "string",
  "notes": "string",
  "description": "string",
  "descriptionVariants": [
    "string"
  ],
  "title": "string",
  "titleVariants": [
    "string"
  ],
  "brand": "string",
  "condition": "new",
  "color": "string",
  "material": "string",
  "size": "string",
  "sizeSystem": "string",
  "weightOz": 0,
  "dimensions": {
    "lengthIn": 0,
    "widthIn": 0,
    "heightIn": 0
  },
  "categoryPath": {
    "main": "string",
    "sub": "string",
    "sub2": "string"
  },
  "department": "string",
  "gender": "string",
  "style": "string",
  "pattern": "string",
  "itemType": "string",
  "tags": [
    "string"
  ],
  "platformOverrides": {},
  "defaultForCategory": "string",
  "isDefault": true,
  "defaultForAll": true,
  "extras": {},
  "sortOrder": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `condition` | string | no |  |
| `tags` | string[] | no |  |
| `description` | string | no |  |
| `pattern` | string | no |  |
| `id` | string | yes |  |
| `brand` | string | no |  |
| `name` | string | yes |  |
| `createdAt` | string | yes |  |
| `updatedAt` | string | yes |  |
| `userId` | string | yes |  |
| `notes` | string | no |  |
| `isDefault` | boolean | yes |  |
| `title` | string | no |  |
| `size` | string | no |  |
| `department` | string | no |  |
| `material` | string | no |  |
| `style` | string | no |  |
| `gender` | string | no |  |
| `itemType` | string | no |  |
| `sizeSystem` | string | no |  |
| `color` | string | no |  |
| `sortOrder` | number | yes |  |
| `weightOz` | number | no |  |
| `scope` | string | yes |  |
| `descriptionVariants` | string[] | no |  |
| `titleVariants` | string[] | no |  |
| `defaultForCategory` | string | no |  |
| `defaultForAll` | boolean | yes |  |
| `shareToken` | string | no |  |

```json
{
  "condition": "string",
  "tags": [
    "string"
  ],
  "description": "string",
  "pattern": "string",
  "id": "string",
  "brand": "string",
  "name": "string",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z",
  "userId": "string",
  "notes": "string",
  "isDefault": true,
  "title": "string",
  "size": "string",
  "department": "string",
  "material": "string",
  "style": "string",
  "gender": "string",
  "itemType": "string",
  "sizeSystem": "string",
  "color": "string",
  "sortOrder": 0,
  "weightOz": 0,
  "scope": "string",
  "descriptionVariants": [
    "string"
  ],
  "titleVariants": [
    "string"
  ],
  "defaultForCategory": "string",
  "defaultForAll": true,
  "shareToken": "string"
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
curl -X POST "https://crossly.net/api/v1/me/templates" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"scope":"description","name":"string","notes":"string","description":"string","descriptionVariants":["string"],"title":"string","titleVariants":["string"],"brand":"string","condition":"new","color":"string","material":"string","size":"string","sizeSystem":"string","weightOz":0,"dimensions":{"lengthIn":0,"widthIn":0,"heightIn":0},"categoryPath":{"main":"string","sub":"string","sub2":"string"},"department":"string","gender":"string","style":"string","pattern":"string","itemType":"string","tags":["string"],"platformOverrides":{},"defaultForCategory":"string","isDefault":true,"defaultForAll":true,"extras":{},"sortOrder":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/me/templates', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"scope":"description","name":"string","notes":"string","description":"string","descriptionVariants":["string"],"title":"string","titleVariants":["string"],"brand":"string","condition":"new","color":"string","material":"string","size":"string","sizeSystem":"string","weightOz":0,"dimensions":{"lengthIn":0,"widthIn":0,"heightIn":0},"categoryPath":{"main":"string","sub":"string","sub2":"string"},"department":"string","gender":"string","style":"string","pattern":"string","itemType":"string","tags":["string"],"platformOverrides":{},"defaultForCategory":"string","isDefault":true,"defaultForAll":true,"extras":{},"sortOrder":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/me/templates",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"scope": "description", "name": "string", "notes": "string", "description": "string", "descriptionVariants": ["string"], "title": "string", "titleVariants": ["string"], "brand": "string", "condition": "new", "color": "string", "material": "string", "size": "string", "sizeSystem": "string", "weightOz": 0, "dimensions": {"lengthIn": 0, "widthIn": 0, "heightIn": 0}, "categoryPath": {"main": "string", "sub": "string", "sub2": "string"}, "department": "string", "gender": "string", "style": "string", "pattern": "string", "itemType": "string", "tags": ["string"], "platformOverrides": {}, "defaultForCategory": "string", "isDefault": True, "defaultForAll": True, "extras": {}, "sortOrder": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/me/templates", strings.NewReader(`{"scope":"description","name":"string","notes":"string","description":"string","descriptionVariants":["string"],"title":"string","titleVariants":["string"],"brand":"string","condition":"new","color":"string","material":"string","size":"string","sizeSystem":"string","weightOz":0,"dimensions":{"lengthIn":0,"widthIn":0,"heightIn":0},"categoryPath":{"main":"string","sub":"string","sub2":"string"},"department":"string","gender":"string","style":"string","pattern":"string","itemType":"string","tags":["string"],"platformOverrides":{},"defaultForCategory":"string","isDefault":true,"defaultForAll":true,"extras":{},"sortOrder":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/me/templates');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"scope":"description","name":"string","notes":"string","description":"string","descriptionVariants":["string"],"title":"string","titleVariants":["string"],"brand":"string","condition":"new","color":"string","material":"string","size":"string","sizeSystem":"string","weightOz":0,"dimensions":{"lengthIn":0,"widthIn":0,"heightIn":0},"categoryPath":{"main":"string","sub":"string","sub2":"string"},"department":"string","gender":"string","style":"string","pattern":"string","itemType":"string","tags":["string"],"platformOverrides":{},"defaultForCategory":"string","isDefault":true,"defaultForAll":true,"extras":{},"sortOrder":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/me/templates')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"scope":"description","name":"string","notes":"string","description":"string","descriptionVariants":["string"],"title":"string","titleVariants":["string"],"brand":"string","condition":"new","color":"string","material":"string","size":"string","sizeSystem":"string","weightOz":0,"dimensions":{"lengthIn":0,"widthIn":0,"heightIn":0},"categoryPath":{"main":"string","sub":"string","sub2":"string"},"department":"string","gender":"string","style":"string","pattern":"string","itemType":"string","tags":["string"],"platformOverrides":{},"defaultForCategory":"string","isDefault":true,"defaultForAll":true,"extras":{},"sortOrder":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/me/templates"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"scope\":\"description\",\"name\":\"string\",\"notes\":\"string\",\"description\":\"string\",\"descriptionVariants\":[\"string\"],\"title\":\"string\",\"titleVariants\":[\"string\"],\"brand\":\"string\",\"condition\":\"new\",\"color\":\"string\",\"material\":\"string\",\"size\":\"string\",\"sizeSystem\":\"string\",\"weightOz\":0,\"dimensions\":{\"lengthIn\":0,\"widthIn\":0,\"heightIn\":0},\"categoryPath\":{\"main\":\"string\",\"sub\":\"string\",\"sub2\":\"string\"},\"department\":\"string\",\"gender\":\"string\",\"style\":\"string\",\"pattern\":\"string\",\"itemType\":\"string\",\"tags\":[\"string\"],\"platformOverrides\":{},\"defaultForCategory\":\"string\",\"isDefault\":true,\"defaultForAll\":true,\"extras\":{},\"sortOrder\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createmetemplate](https://crossly.net/docs/ref-createmetemplate). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
