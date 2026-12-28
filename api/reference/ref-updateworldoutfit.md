<!-- Synced from https://crossly.net/docs/ref-updateworldoutfit.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Rename a saved look: { name (1-32 chars) }. 404 when it is not yours.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateworldoutfit](https://crossly.net/docs/ref-updateworldoutfit)**, the always-current version.

## Rename a saved look: { name (1-32 chars) }. 404 when it is not yours.

**`PATCH https://crossly.net/api/v1/world/outfits/{id}`** — Rename a saved look: { name (1-32 chars) }. 404 when it is not yours.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |

```json
{
  "name": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.appearance` | object | yes | The look to put on your character (the client stores it, as the creator does). |
| `data.appearance.skin` | string | yes |  |
| `data.appearance.hair` | string | yes |  |
| `data.appearance.hairColour` | string | yes |  |
| `data.appearance.eyes` | string | yes |  |
| `data.appearance.build` | string | yes |  |
| `data.appearance.brows` | string | no | Face presets (BROW_STYLES, MOUTH_RESTS). Optional: a look saved before they existed is the defaults. |
| `data.appearance.mouth` | string | no |  |
| `data.appearance.shape` | string | no | A body shape (BODY_SHAPES). Optional, like the face presets. |
| `data.appearance.outfit` | object | no | The basic outfit (basic-wardrobe.ts): what this person wears in every slot nothing they own fills. Absent means never chosen -- the client seeds one (`outfitFor`) and keeps it, so nobody stands bare and a crowd of newcomers is not one outfit repeated. |
| `data.items` | ListWorldOutfitsItemItems[] | yes |  |
| `data.items.slot` | string | yes | avatar_head \| avatar_body \| avatar_legs \| avatar_feet \| avatar_back |
| `data.items.door` | string | yes | One of: `receipt` \| `stock` \| `cosmetic`. |
| `data.items.id` | string | yes | cosmeticId, receiptId or inventoryItemId, by door. |
| `data.items.label` | string | yes | What it was called when saved, for "skipped: <label>". |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "name": "string",
    "appearance": {
      "skin": "string",
      "hair": "string",
      "hairColour": "string",
      "eyes": "string",
      "build": "string",
      "brows": "string",
      "mouth": "string",
      "shape": "string",
      "outfit": {
        "top": "string",
        "outer": "string",
        "bottom": "string",
        "shoes": "string",
        "hat": "string"
      }
    },
    "items": [
      {
        "slot": "string",
        "door": "receipt",
        "id": "string",
        "label": "string"
      }
    ],
    "createdAt": "string",
    "updatedAt": "string"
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
curl -X PATCH "https://crossly.net/api/v1/world/outfits/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/outfits/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/world/outfits/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/world/outfits/{id}", strings.NewReader(`{"name":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/outfits/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/world/outfits/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/world/outfits/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"name\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateworldoutfit](https://crossly.net/docs/ref-updateworldoutfit). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
