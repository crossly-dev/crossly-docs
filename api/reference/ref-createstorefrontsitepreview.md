<!-- Synced from https://crossly.net/docs/ref-createstorefrontsitepreview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Resolve an unsaved design page like the live site would: every section with its listings and extras (preview: true).

> Read this page on crossly.net: **[crossly.net/docs/ref-createstorefrontsitepreview](https://crossly.net/docs/ref-createstorefrontsitepreview)**, the always-current version.

## Resolve an unsaved design page like the live site would: every section with its listings and extras (preview: true).

**`POST https://crossly.net/api/v1/storefront/site/preview`** — Resolve an unsaved design page like the live site would: every section with its listings and extras (preview: true).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.store` | object | yes |  |
| `data.store.id` | string | yes |  |
| `data.store.slug` | string | yes |  |
| `data.store.name` | string | yes |  |
| `data.store.logoUrl` | string | no |  |
| `data.store.bio` | string | yes |  |
| `data.store.socialLinks` | object | yes |  |
| `data.store.ratingAverage` | number | no |  |
| `data.store.ratingCount` | number | yes |  |
| `data.store.policies` | object | yes |  |
| `data.store.freeShippingThresholdCents` | number | no |  |
| `data.store.offersLocalPickup` | boolean | yes |  |
| `data.design` | object | yes |  |
| `data.design.version` | number | yes |  |
| `data.design.theme` | object | yes |  |
| `data.design.header` | object | yes |  |
| `data.design.announcement` | object | yes |  |
| `data.design.footer` | object | yes |  |
| `data.design.popup` | object | yes |  |
| `data.design.seo` | object | yes |  |
| `data.design.tracking` | object | yes | The seller's pixels and the cookie banner (./tracking.ts). Versioned with the design: Publish makes it live. |
| `data.design.pages` | StorefrontResponse3DataDraftPages[] | yes |  |
| `data.design.templates` | object | yes |  |
| `data.page` | object | yes | The page asked for. |
| `data.page.id` | string | yes |  |
| `data.page.slug` | string | yes | '' = the home page (always present, first). Others: lowercase-kebab, served at /p/:slug. |
| `data.page.title` | string | yes |  |
| `data.page.visible` | boolean | yes | In the header nav automatically when no nav is set. |
| `data.page.seo` | object | no |  |
| `data.page.sections` | object[] | yes |  |
| `data.listings` | object | yes | section id → its resolved listings (product_rail, product_grid, featured_product). |
| `data.extras` | object | yes | section id → extra data (reviews, events, lookbooks, category tiles). |
| `data.preview` | boolean | yes | Draft preview (editor) vs the live site. |
| `data.trade` | object | no | W6: present on the trade site — its gating, what this viewer may see, the store's trade terms. |
| `data.trade.audience` | string | yes |  |
| `data.trade.gating` | string | yes | One of: `public` \| `approved_only` \| `prices_private`. |
| `data.trade.gate` | object | yes |  |
| `data.trade.viewer` | object | yes |  |
| `data.trade.terms` | object | no |  |

```json
{
  "data": {
    "store": {
      "id": "string",
      "slug": "string",
      "name": "string",
      "logoUrl": "string",
      "bio": "string",
      "socialLinks": {},
      "ratingAverage": 0,
      "ratingCount": 0,
      "policies": {
        "shipping": "string",
        "returns": "string",
        "payment": "string"
      },
      "freeShippingThresholdCents": 0,
      "offersLocalPickup": true
    },
    "design": {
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
    "page": {
      "id": "string",
      "slug": "string",
      "title": "string",
      "visible": true,
      "seo": {
        "title": "string",
        "description": "string"
      },
      "sections": [
        {}
      ]
    },
    "listings": {},
    "extras": {},
    "preview": true,
    "trade": {
      "audience": "string",
      "gating": "public",
      "gate": {
        "showSite": true,
        "showPrices": true,
        "reason": "ok"
      },
      "viewer": {
        "signedIn": true,
        "approved": true,
        "pending": true
      },
      "terms": {
        "storefrontId": "string",
        "storeSlug": "string",
        "companyName": "string",
        "orderMinCents": 0,
        "firstOrderMinCents": 0,
        "reorderMinCents": 0,
        "leadTimeDays": 0,
        "moqDefault": 0,
        "casePackDefault": 0,
        "backorders": "string",
        "shipsFrom": {
          "city": "string",
          "region": "string",
          "country": "string",
          "postalCode": "string"
        },
        "paymentMethods": [
          "string"
        ],
        "netDays": 0,
        "returnsSummary": "string",
        "brandsCarried": [
          "string"
        ],
        "categories": [
          "string"
        ],
        "verifiedOnly": true,
        "requiresResaleCert": true,
        "applyPath": "string"
      }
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
curl -X POST "https://crossly.net/api/v1/storefront/site/preview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront/site/preview', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/storefront/site/preview",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/storefront/site/preview", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront/site/preview');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/storefront/site/preview')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/storefront/site/preview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createstorefrontsitepreview](https://crossly.net/docs/ref-createstorefrontsitepreview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
