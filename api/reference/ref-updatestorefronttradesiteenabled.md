<!-- Synced from https://crossly.net/docs/ref-updatestorefronttradesiteenabled.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Switch the trade site on (needs a publish first) or off.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatestorefronttradesiteenabled](https://crossly.net/docs/ref-updatestorefronttradesiteenabled)**, the always-current version.

## Switch the trade site on (needs a publish first) or off.

**`PUT https://crossly.net/api/v1/storefront/trade-site/enabled`** — Switch the trade site on (needs a publish first) or off.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `enabled` | boolean | yes |  |

```json
{
  "enabled": true
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/storefront/site`.

```json
{
  "data": {
    "audience": "retail",
    "gating": "public",
    "storefrontId": "string",
    "slug": "string",
    "storeName": "string",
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
        "baseSize": 0,
        "radius": {
          "card": 0,
          "button": 0,
          "input": 0,
          "image": 0
        },
        "buttonStyle": "solid",
        "density": "compact",
        "productCard": {
          "style": "standard",
          "imageRatio": "1:1",
          "imageFit": "cover",
          "hover": "none",
          "showBrand": true,
          "showSize": true,
          "showCondition": true,
          "showCompareAt": true,
          "showSaleBadge": true,
          "showSoldOut": true,
          "quickAdd": true,
          "align": "left"
        },
        "customCss": "string"
      },
      "header": {
        "layout": "split",
        "sticky": true,
        "transparentOverHero": true,
        "showSearch": true,
        "showCart": true,
        "showAccount": true,
        "logoHeight": 0,
        "showStoreName": true,
        "nav": [
          {}
        ]
      },
      "announcement": {
        "enabled": true,
        "messages": [
          {}
        ],
        "rotateSeconds": 0,
        "background": "string",
        "text": "string",
        "dismissible": true,
        "position": "top"
      },
      "footer": {
        "layout": "columns",
        "columns": [
          {}
        ],
        "showNewsletter": true,
        "newsletterTitle": "string",
        "newsletterBody": "string",
        "showSocial": true,
        "showPaymentIcons": true,
        "showPolicies": true,
        "showPoweredBy": true,
        "copyright": "string"
      },
      "popup": {
        "enabled": true,
        "kind": "announcement",
        "trigger": "delay",
        "delaySeconds": 0,
        "scrollPercent": 0,
        "title": "string",
        "body": "string",
        "imageUrl": "string",
        "ctaLabel": "string",
        "ctaHref": "string",
        "discountCode": "string",
        "showOncePerVisitor": true
      },
      "seo": {
        "title": "string",
        "description": "string",
        "ogImageUrl": "string",
        "faviconUrl": "string"
      },
      "tracking": {
        "ga4Id": "string",
        "metaPixelId": "string",
        "tiktokPixelId": "string",
        "pinterestTagId": "string",
        "googleAdsId": "string",
        "googleAdsConversionLabel": "string",
        "consentMode": "off",
        "consentCopy": {
          "message": "string",
          "acceptLabel": "string",
          "declineLabel": "string"
        }
      },
      "pages": [
        {
          "id": "string",
          "slug": "string",
          "title": "string",
          "visible": true,
          "seo": {},
          "sections": [
            {}
          ]
        }
      ],
      "templates": {
        "product": {
          "showRelated": true,
          "relatedSource": {},
          "showReviews": true,
          "showPolicies": true,
          "showShareButtons": true,
          "galleryLayout": "thumbnails-left"
        },
        "catalog": {
          "showFilters": true,
          "showSort": true
        }
      }
    },
    "published": {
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
        "baseSize": 0,
        "radius": {
          "card": 0,
          "button": 0,
          "input": 0,
          "image": 0
        },
        "buttonStyle": "solid",
        "density": "compact",
        "productCard": {
          "style": "standard",
          "imageRatio": "1:1",
          "imageFit": "cover",
          "hover": "none",
          "showBrand": true,
          "showSize": true,
          "showCondition": true,
          "showCompareAt": true,
          "showSaleBadge": true,
          "showSoldOut": true,
          "quickAdd": true,
          "align": "left"
        },
        "customCss": "string"
      },
      "header": {
        "layout": "split",
        "sticky": true,
        "transparentOverHero": true,
        "showSearch": true,
        "showCart": true,
        "showAccount": true,
        "logoHeight": 0,
        "showStoreName": true,
        "nav": [
          {}
        ]
      },
      "announcement": {
        "enabled": true,
        "messages": [
          {}
        ],
        "rotateSeconds": 0,
        "background": "string",
        "text": "string",
        "dismissible": true,
        "position": "top"
      },
      "footer": {
        "layout": "columns",
        "columns": [
          {}
        ],
        "showNewsletter": true,
        "newsletterTitle": "string",
        "newsletterBody": "string",
        "showSocial": true,
        "showPaymentIcons": true,
        "showPolicies": true,
        "showPoweredBy": true,
        "copyright": "string"
      },
      "popup": {
        "enabled": true,
        "kind": "announcement",
        "trigger": "delay",
        "delaySeconds": 0,
        "scrollPercent": 0,
        "title": "string",
        "body": "string",
        "imageUrl": "string",
        "ctaLabel": "string",
        "ctaHref": "string",
        "discountCode": "string",
        "showOncePerVisitor": true
      },
      "seo": {
        "title": "string",
        "description": "string",
        "ogImageUrl": "string",
        "faviconUrl": "string"
      },
      "tracking": {
        "ga4Id": "string",
        "metaPixelId": "string",
        "tiktokPixelId": "string",
        "pinterestTagId": "string",
        "googleAdsId": "string",
        "googleAdsConversionLabel": "string",
        "consentMode": "off",
        "consentCopy": {
          "message": "string",
          "acceptLabel": "string",
          "declineLabel": "string"
        }
      },
      "pages": [
        {
          "id": "string",
          "slug": "string",
          "title": "string",
          "visible": true,
          "seo": {},
          "sections": [
            {}
          ]
        }
      ],
      "templates": {
        "product": {
          "showRelated": true,
          "relatedSource": {},
          "showReviews": true,
          "showPolicies": true,
          "showShareButtons": true,
          "galleryLayout": "thumbnails-left"
        },
        "catalog": {
          "showFilters": true,
          "showSort": true
        }
      }
    },
    "publishedAt": "string",
    "draftUpdatedAt": "string",
    "hasUnpublishedChanges": true,
    "siteEnabled": true,
    "customDomain": "string",
    "customDomainVerified": true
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
curl -X PUT "https://crossly.net/api/v1/storefront/trade-site/enabled" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"enabled":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront/trade-site/enabled', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"enabled":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/storefront/trade-site/enabled",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"enabled": True},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/storefront/trade-site/enabled", strings.NewReader(`{"enabled":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront/trade-site/enabled');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"enabled":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/storefront/trade-site/enabled')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"enabled":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/storefront/trade-site/enabled"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"enabled\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatestorefronttradesiteenabled](https://crossly.net/docs/ref-updatestorefronttradesiteenabled). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
