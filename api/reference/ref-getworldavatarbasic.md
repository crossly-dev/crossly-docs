<!-- Synced from https://crossly.net/docs/ref-getworldavatarbasic.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The free basic wardrobe every account owns: 25 garments (tees, hoodie, overshirt, polo, jacket, vest, jeans, shorts, skirt, sneakers, boots, loafers, caps...) by slot, each with its colourways. Wear one by saving appearance.outfit = { top, outer, bottom, shoes, hat } as "garment:colour" (outer and hat may be "none") with PUT /v1/world/avatar/look.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldavatarbasic](https://crossly.net/docs/ref-getworldavatarbasic)**, the always-current version.

## The free basic wardrobe every account owns: 25 garments (tees, hoodie, overshirt, polo, jacket, vest, jeans, shorts, skirt, sneakers, boots, loafers, caps...) by slot, each with its colourways. Wear one by saving appearance.outfit = { top, outer, bottom, shoes, hat } as "garment:colour" (outer and hat may be "none") with PUT /v1/world/avatar/look.

**`GET https://crossly.net/api/v1/world/avatar/basics`** — The free basic wardrobe every account owns: 25 garments (tees, hoodie, overshirt, polo, jacket, vest, jeans, shorts, skirt, sneakers, boots, loafers, caps...) by slot, each with its colourways. Wear one by saving appearance.outfit = { top, outer, bottom, shoes, hat } as "garment:colour" (outer and hat may be "none") with PUT /v1/world/avatar/look.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.colours` | GetWorldAvatarBasicResponseDataColours[] | yes |  |
| `data.colours.key` | string | yes |  |
| `data.colours.label` | string | yes |  |
| `data.colours.hex` | string | yes |  |
| `data.garments` | GetWorldAvatarBasicResponseDataGarments[] | yes |  |
| `data.garments.key` | string | yes |  |
| `data.garments.label` | string | yes |  |
| `data.garments.model` | string | yes | The kit mesh it is drawn with -- the same rigged garment a listing of one wears. |
| `data.garments.slot` | string | yes | One of: `top` \| `bottom` \| `shoes` \| `outer` \| `hat`. |
| `data.garments.colours` | string[] | yes | The colourways it comes in, first is its default. |
| `data.slots` | string[] | yes |  |
| `data.optional` | GetWorldAvatarBasicResponseDataOptionalItem[] | yes |  |
| `data.wornSlot` | object | yes |  |
| `data.wornSlot.top` | string | yes | One of: `avatar_head` \| `avatar_body` \| `avatar_outer` \| `avatar_legs` \| `avatar_feet` \| `avatar_back`. |
| `data.wornSlot.bottom` | string | yes | One of: `avatar_head` \| `avatar_body` \| `avatar_outer` \| `avatar_legs` \| `avatar_feet` \| `avatar_back`. |
| `data.wornSlot.shoes` | string | yes | One of: `avatar_head` \| `avatar_body` \| `avatar_outer` \| `avatar_legs` \| `avatar_feet` \| `avatar_back`. |
| `data.wornSlot.outer` | string | yes | One of: `avatar_head` \| `avatar_body` \| `avatar_outer` \| `avatar_legs` \| `avatar_feet` \| `avatar_back`. |
| `data.wornSlot.hat` | string | yes | One of: `avatar_head` \| `avatar_body` \| `avatar_outer` \| `avatar_legs` \| `avatar_feet` \| `avatar_back`. |
| `data.soles` | object | yes |  |
| `data.noHat` | string | yes |  |
| `data.default` | object | yes |  |
| `data.default.top` | string | yes |  |
| `data.default.outer` | string | no |  |
| `data.default.bottom` | string | yes |  |
| `data.default.shoes` | string | yes |  |
| `data.default.hat` | string | yes |  |

```json
{
  "data": {
    "colours": [
      {
        "key": "string",
        "label": "string",
        "hex": "string"
      }
    ],
    "garments": [
      {
        "key": "string",
        "label": "string",
        "model": "string",
        "slot": "top",
        "colours": [
          "string"
        ]
      }
    ],
    "slots": [
      "string"
    ],
    "optional": [
      "top"
    ],
    "wornSlot": {
      "top": "avatar_head",
      "bottom": "avatar_head",
      "shoes": "avatar_head",
      "outer": "avatar_head",
      "hat": "avatar_head"
    },
    "soles": {},
    "noHat": "string",
    "default": {
      "top": "string",
      "outer": "string",
      "bottom": "string",
      "shoes": "string",
      "hat": "string"
    }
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
curl -X GET "https://crossly.net/api/v1/world/avatar/basics" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/avatar/basics', {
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
    "https://crossly.net/api/v1/world/avatar/basics",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/avatar/basics", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/avatar/basics');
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

uri = URI('https://crossly.net/api/v1/world/avatar/basics')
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
    .uri(URI.create("https://crossly.net/api/v1/world/avatar/basics"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldavatarbasic](https://crossly.net/docs/ref-getworldavatarbasic). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
