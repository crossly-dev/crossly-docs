<!-- Synced from https://crossly.net/docs/ref-getstorefrontsite.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your store website: the draft design, what is live, when each changed, whether the site is switched on, and its custom domain.

> Read this page on crossly.net: **[crossly.net/docs/ref-getstorefrontsite](https://crossly.net/docs/ref-getstorefrontsite)**, the always-current version.

## Your store website: the draft design, what is live, when each changed, whether the site is switched on, and its custom domain.

**`GET https://crossly.net/api/v1/storefront/site`** — Your store website: the draft design, what is live, when each changed, whether the site is switched on, and its custom domain.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.audience` | string | no | W6: which of the store's two sites this is ('retail' = /site/:slug, 'trade' = /site/:slug/trade). One of: `retail` \| `trade`. |
| `data.gating` | string | no | The trade site's gating (trade audience only). One of: `public` \| `approved_only` \| `prices_private`. |
| `data.storefrontId` | string | yes |  |
| `data.slug` | string | yes |  |
| `data.storeName` | string | yes |  |
| `data.draft` | object | yes |  |
| `data.draft.version` | number | yes |  |
| `data.draft.theme` | object | yes |  |
| `data.draft.header` | object | yes |  |
| `data.draft.announcement` | object | yes |  |
| `data.draft.footer` | object | yes |  |
| `data.draft.popup` | object | yes |  |
| `data.draft.seo` | object | yes |  |
| `data.draft.tracking` | object | yes | The seller's pixels and the cookie banner (./tracking.ts). Versioned with the design: Publish makes it live. |
| `data.draft.pages` | StorefrontResponse3DataDraftPages[] | yes |  |
| `data.draft.templates` | object | yes |  |
| `data.published` | object | no |  |
| `data.published.version` | number | yes |  |
| `data.published.theme` | object | yes |  |
| `data.published.header` | object | yes |  |
| `data.published.announcement` | object | yes |  |
| `data.published.footer` | object | yes |  |
| `data.published.popup` | object | yes |  |
| `data.published.seo` | object | yes |  |
| `data.published.tracking` | object | yes | The seller's pixels and the cookie banner (./tracking.ts). Versioned with the design: Publish makes it live. |
| `data.published.pages` | StorefrontResponse3DataDraftPages[] | yes |  |
| `data.published.templates` | object | yes |  |
| `data.publishedAt` | string | no |  |
| `data.draftUpdatedAt` | string | no |  |
| `data.hasUnpublishedChanges` | boolean | yes | The draft differs from what is live. |
| `data.siteEnabled` | boolean | yes | Buyers can reach /site/:slug (and the custom domain). Off = the site 404s and the domain shows the profile. |
| `data.customDomain` | string | no |  |
| `data.customDomainVerified` | boolean | yes |  |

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
curl -X GET "https://crossly.net/api/v1/storefront/site" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront/site', {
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
    "https://crossly.net/api/v1/storefront/site",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/storefront/site", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront/site');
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

uri = URI('https://crossly.net/api/v1/storefront/site')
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
    .uri(URI.create("https://crossly.net/api/v1/storefront/site"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getstorefrontsite](https://crossly.net/docs/ref-getstorefrontsite). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
