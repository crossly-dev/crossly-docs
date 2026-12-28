<!-- Synced from https://crossly.net/docs/ref-updateprofiledocument.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Replace your profile DRAFT with a whole ProfileDocument (theme, hero, ordered sections, socials, sources, share card, privacy). Nothing public changes until you publish. Read the current draft from GET /v1/profile, change it, and send it back. A 400 lists every invalid field.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateprofiledocument](https://crossly.net/docs/ref-updateprofiledocument)**, the always-current version.

## Replace your profile DRAFT with a whole ProfileDocument (theme, hero, ordered sections, socials, sources, share card, privacy). Nothing public changes until you publish. Read the current draft from GET /v1/profile, change it, and send it back. A 400 lists every invalid field.

**`PUT https://crossly.net/api/v1/profile/document`** — Replace your profile DRAFT with a whole ProfileDocument (theme, hero, ordered sections, socials, sources, share card, privacy). Nothing public changes until you publish. Read the current draft from GET /v1/profile, change it, and send it back. A 400 lists every invalid field.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `document` | object | yes |  |

```json
{
  "document": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.handle` | string | yes |  |
| `data.draft` | object | yes |  |
| `data.draft.version` | number | yes |  |
| `data.draft.theme` | object | yes |  |
| `data.draft.hero` | object | yes |  |
| `data.draft.sections` | object[] | yes | Ordered, ≤ 40 (sections.ts limits per kind). |
| `data.draft.socials` | GetProfileResponseDataDraftSocials[] | yes | ≤ 20, ordered. |
| `data.draft.contact` | object | yes |  |
| `data.draft.sources` | object | yes |  |
| `data.draft.share` | object | yes |  |
| `data.draft.seo` | object | yes | ≤ 70 / ≤ 200. |
| `data.draft.privacy` | object | yes |  |
| `data.draftUpdatedAt` | string | no |  |
| `data.hasUnpublishedChanges` | boolean | yes |  |

```json
{
  "data": {
    "handle": "string",
    "draft": {
      "version": 0,
      "theme": {
        "preset": "string",
        "colors": {
          "background": "string",
          "surface": "string",
          "text": "string",
          "muted": "string",
          "border": "string",
          "primary": "string",
          "primaryText": "string",
          "accent": "string",
          "sale": "string",
          "headerBackground": "string",
          "headerText": "string",
          "footerBackground": "string",
          "footerText": "string"
        },
        "fonts": {
          "heading": "inter",
          "body": "inter",
          "headingUppercase": true
        },
        "radius": {
          "card": 0,
          "button": 0,
          "input": 0,
          "image": 0
        },
        "buttonStyle": "solid",
        "density": "compact",
        "mode": "auto",
        "cardStyle": "solid"
      },
      "hero": {
        "layout": "split",
        "avatar": {
          "shape": "square",
          "ring": true
        },
        "showHandle": true,
        "showMemberSince": true,
        "showVerifiedBadge": true,
        "headlineStats": [
          {}
        ],
        "buttons": [
          "message"
        ]
      },
      "sections": [
        {}
      ],
      "socials": [
        {
          "id": "string",
          "kind": "website",
          "handle": "string",
          "href": "string"
        }
      ],
      "contact": {
        "messageButton": true,
        "email": {
          "enabled": true,
          "address": "string"
        }
      },
      "sources": {
        "toggles": [
          {}
        ]
      },
      "share": {
        "template": "grid",
        "stats": [
          {}
        ],
        "accent": "string",
        "showVerified": true,
        "showPlatforms": true,
        "showTimeframe": true,
        "headline": "string"
      },
      "seo": {
        "title": "string",
        "description": "string"
      },
      "privacy": {
        "basis": "all",
        "hideZeroStats": true,
        "recentSalesShowPrice": true
      }
    },
    "draftUpdatedAt": "string",
    "hasUnpublishedChanges": true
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
curl -X PUT "https://crossly.net/api/v1/profile/document" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"document":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/profile/document', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"document":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/profile/document",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"document": {}},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/profile/document", strings.NewReader(`{"document":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/profile/document');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"document":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/profile/document')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"document":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/profile/document"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"document\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateprofiledocument](https://crossly.net/docs/ref-updateprofiledocument). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
