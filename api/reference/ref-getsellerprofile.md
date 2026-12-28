<!-- Synced from https://crossly.net/docs/ref-getsellerprofile.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Any seller's public profile: the person, the published document, resolved stats (a rounded or tier stat never carries its exact value), shown marketplaces, stores, milestones and the share card URLs. 404 when the handle does not exist or the profile is private.

> Read this page on crossly.net: **[crossly.net/docs/ref-getsellerprofile](https://crossly.net/docs/ref-getsellerprofile)**, the always-current version.

## Any seller's public profile: the person, the published document, resolved stats (a rounded or tier stat never carries its exact value), shown marketplaces, stores, milestones and the share card URLs. 404 when the handle does not exist or the profile is private.

**`GET https://crossly.net/api/v1/sellers/{handle}/profile`** — Any seller's public profile: the person, the published document, resolved stats (a rounded or tier stat never carries its exact value), shown marketplaces, stores, milestones and the share card URLs. 404 when the handle does not exist or the profile is private.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `handle` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.profile` | object | yes |  |
| `data.profile.username` | string | yes |  |
| `data.profile.displayName` | string | no |  |
| `data.profile.displayNameAuto` | boolean | yes | Still the generated default — the storefront nudge asks about it. |
| `data.profile.bio` | string | no |  |
| `data.profile.tagline` | string | no |  |
| `data.profile.bannerImageUrl` | string | no |  |
| `data.profile.avatarUrl` | string | no |  |
| `data.profile.accentColor` | string | yes |  |
| `data.profile.showStats` | boolean | yes |  |
| `data.profile.showInventory` | boolean | yes |  |
| `data.profile.instagramUrl` | string | no |  |
| `data.profile.tiktokUrl` | string | no |  |
| `data.profile.youtubeUrl` | string | no |  |
| `data.profile.websiteUrl` | string | no |  |
| `data.profile.totalItemsSold` | number | no |  |
| `data.profile.totalRevenueCents` | number | no |  |
| `data.profile.avgResponseTimeHours` | number | no |  |
| `data.profile.isVerified` | boolean | yes |  |
| `data.profile.isPublic` | boolean | yes |  |
| `data.profile.memberSince` | string | yes |  |
| `data.profile.vacationMode` | boolean | yes |  |
| `data.profile.vacationMessage` | string | no |  |
| `data.profile.vacationUntil` | string | no |  |
| `data.connections` | GetSellerProfileResponseDataConnections[] | yes |  |
| `data.connections.platform` | string | yes |  |
| `data.connections.username` | string | no |  |
| `data.inventory` | GetSellerProfileResponseDataInventory[] | no |  |
| `data.inventory.id` | string | yes |  |
| `data.inventory.title` | string | yes |  |
| `data.inventory.price` | number | no |  |
| `data.inventory.images` | string[] | yes |  |
| `data.stores` | GetSellerProfileResponseDataStores[] | yes |  |
| `data.stores.id` | string | yes |  |
| `data.stores.name` | string | yes |  |
| `data.stores.slug` | string | yes |  |
| `data.stores.isDefault` | boolean | yes |  |
| `data.stores.path` | string | yes |  |
| `data.stores.logoUrl` | string | no |  |
| `data.stores.bannerUrl` | string | no |  |
| `data.document` | object | yes |  |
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
| `data.resolved` | object | yes |  |
| `data.resolved.document` | object | yes |  |
| `data.resolved.person` | object | yes |  |
| `data.resolved.stats` | object | yes | statRefId (key\|timeframe\|display\|basis) → value. |
| `data.resolved.platforms` | GetSellerProfileResponseDataResolvedPlatforms[] | yes |  |
| `data.resolved.stores` | GetSellerProfileResponseDataResolvedStores[] | yes |  |
| `data.resolved.milestones` | GetSellerProfileResponseDataResolvedMilestones[] | yes |  |
| `data.resolved.vault` | object | no |  |
| `data.resolved.listings` | object | yes | section id → cards. |
| `data.resolved.recentSales` | object | yes | section id → sold comps. |
| `data.resolved.share` | object | yes |  |
| `data.resolved.preview` | boolean | yes | True in the editor canvas (owner view). |
| `data.share` | object | yes |  |
| `data.share.pageUrl` | string | yes |  |
| `data.share.imageUrl` | string | yes |  |

```json
{
  "data": {
    "profile": {
      "username": "string",
      "displayName": "string",
      "displayNameAuto": true,
      "bio": "string",
      "tagline": "string",
      "bannerImageUrl": "string",
      "avatarUrl": "string",
      "accentColor": "string",
      "showStats": true,
      "showInventory": true,
      "instagramUrl": "string",
      "tiktokUrl": "string",
      "youtubeUrl": "string",
      "websiteUrl": "string",
      "totalItemsSold": 0,
      "totalRevenueCents": 0,
      "avgResponseTimeHours": 0,
      "isVerified": true,
      "isPublic": true,
      "memberSince": "2024-01-01T00:00:00Z",
      "vacationMode": true,
      "vacationMessage": "string",
      "vacationUntil": "2024-01-01T00:00:00Z"
    },
    "connections": [
      {
        "platform": "string",
        "username": "string"
      }
    ],
    "inventory": [
      {
        "id": "string",
        "title": "string",
        "price": 0,
        "images": [
          "string"
        ]
      }
    ],
    "stores": [
      {
        "id": "string",
        "name": "string",
        "slug": "string",
        "isDefault": true,
        "path": "string",
        "logoUrl": "string",
        "bannerUrl": "string"
      }
    ],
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
    "resolved": {
      "document": {
        "version": 0,
        "theme": {
          "preset": "string",
          "colors": {},
          "fonts": {},
          "radius": {},
          "buttonStyle": "solid",
          "density": "compact",
          "mode": "auto",
          "cardStyle": "solid"
        },
        "hero": {
          "layout": "split",
          "avatar": {},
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
          {}
        ],
        "contact": {
          "messageButton": true,
          "email": {}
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
      "person": {
        "handle": "string",
        "displayName": "string",
        "avatarUrl": "string",
        "bannerUrl": "string",
        "bio": "string",
        "tagline": "string",
        "memberSince": "string",
        "isVerified": true,
        "vacation": {
          "on": true,
          "message": "string",
          "until": "string"
        }
      },
      "stats": {},
      "platforms": [
        {
          "platform": "string",
          "username": "string",
          "shopUrl": "string",
          "viaOwnerHandle": "string",
          "stats": {}
        }
      ],
      "stores": [
        {
          "id": "string",
          "name": "string",
          "slug": "string",
          "isDefault": true,
          "path": "string",
          "logoUrl": "string",
          "bannerUrl": "string"
        }
      ],
      "milestones": [
        {
          "key": "first_sale",
          "achievedAt": "string",
          "verified": true
        }
      ],
      "vault": {
        "items": [
          {}
        ]
      },
      "listings": {},
      "recentSales": {},
      "share": {
        "pageUrl": "string",
        "imageUrl": "string"
      },
      "preview": true
    },
    "share": {
      "pageUrl": "string",
      "imageUrl": "string"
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
curl -X GET "https://crossly.net/api/v1/sellers/{handle}/profile" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/sellers/{handle}/profile', {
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
    "https://crossly.net/api/v1/sellers/{handle}/profile",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/sellers/{handle}/profile", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/sellers/{handle}/profile');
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

uri = URI('https://crossly.net/api/v1/sellers/{handle}/profile')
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
    .uri(URI.create("https://crossly.net/api/v1/sellers/{handle}/profile"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getsellerprofile](https://crossly.net/docs/ref-getsellerprofile). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
