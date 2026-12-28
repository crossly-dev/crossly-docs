<!-- Synced from https://crossly.net/docs/ref-getprofile.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your seller profile: the @handle, the PUBLISHED document (what crossly.net/seller/<handle> shows), the DRAFT the editor is working on, when it was last published and whether the draft has unpublished changes. A profile never edited reads as the default profile built from your account.

> Read this page on crossly.net: **[crossly.net/docs/ref-getprofile](https://crossly.net/docs/ref-getprofile)**, the always-current version.

## Your seller profile: the @handle, the PUBLISHED document (what crossly.net/seller/<handle> shows), the DRAFT the editor is working on, when it was last published and whether the draft has unpublished changes. A profile never edited reads as the default profile built from your account.

**`GET https://crossly.net/api/v1/profile`** — Your seller profile: the @handle, the PUBLISHED document (what crossly.net/seller/<handle> shows), the DRAFT the editor is working on, when it was last published and whether the draft has unpublished changes. A profile never edited reads as the default profile built from your account.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.handle` | string | yes |  |
| `data.document` | object | no |  |
| `data.document.version` | number | yes |  |
| `data.document.theme` | object | yes |  |
| `data.document.hero` | object | yes |  |
| `data.document.sections` | object[] | yes | Ordered, ≤ 40 (sections.ts limits per kind). |
| `data.document.socials` | GetProfileResponseDataDraftSocials[] | yes | ≤ 20, ordered. |
| `data.document.contact` | object | yes |  |
| `data.document.sources` | object | yes |  |
| `data.document.share` | object | yes |  |
| `data.document.seo` | object | yes | ≤ 70 / ≤ 200. |
| `data.document.privacy` | object | yes |  |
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
| `data.publishedAt` | string | no |  |
| `data.draftUpdatedAt` | string | no |  |
| `data.hasUnpublishedChanges` | boolean | yes |  |

```json
{
  "data": {
    "handle": "string",
    "document": {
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
    "publishedAt": "string",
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
curl -X GET "https://crossly.net/api/v1/profile" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/profile', {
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
    "https://crossly.net/api/v1/profile",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/profile", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/profile');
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

uri = URI('https://crossly.net/api/v1/profile')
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
    .uri(URI.create("https://crossly.net/api/v1/profile"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getprofile](https://crossly.net/docs/ref-getprofile). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
