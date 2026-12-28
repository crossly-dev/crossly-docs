<!-- Synced from https://crossly.net/docs/ref-updatedeveloperappprofile.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit your app's directory profile: name, developerName ("Built by" on the consent screen, 1–80 chars, null = your store name; a name passing as Crossly is refused), slug, tagline, description, longDescription (markdown), category, audience (auto|seller|buyer|both), logoUrl, bannerUrl (4:1, 1600×400), screenshots (≤6), demoVideoUrl, homepageUrl, installUrl, support/privacy/terms links, docsLinks [{label,url}] and pricingNote. Absent keys are kept, null clears. Images not on Crossly's CDN are copied onto it. Renaming a listed app, or changing its developerName or audience, sends it back to review.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatedeveloperappprofile](https://crossly.net/docs/ref-updatedeveloperappprofile)**, the always-current version.

## Edit your app's directory profile: name, developerName ("Built by" on the consent screen, 1–80 chars, null = your store name; a name passing as Crossly is refused), slug, tagline, description, longDescription (markdown), category, audience (auto|seller|buyer|both), logoUrl, bannerUrl (4:1, 1600×400), screenshots (≤6), demoVideoUrl, homepageUrl, installUrl, support/privacy/terms links, docsLinks [{label,url}] and pricingNote. Absent keys are kept, null clears. Images not on Crossly's CDN are copied onto it. Renaming a listed app, or changing its developerName or audience, sends it back to review.

**`PATCH https://crossly.net/api/v1/developer/apps/{appId}/profile`** — Edit your app's directory profile: name, developerName ("Built by" on the consent screen, 1–80 chars, null = your store name; a name passing as Crossly is refused), slug, tagline, description, longDescription (markdown), category, audience (auto|seller|buyer|both), logoUrl, bannerUrl (4:1, 1600×400), screenshots (≤6), demoVideoUrl, homepageUrl, installUrl, support/privacy/terms links, docsLinks [{label,url}] and pricingNote. Absent keys are kept, null clears. Images not on Crossly's CDN are copied onto it. Renaming a listed app, or changing its developerName or audience, sends it back to review.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.appId` | string | yes |  |
| `data.listingStatus` | string | yes |  |
| `data.pendingReviewChanges` | string[] | yes | Material fields that differ from what Crossly approved — re-listing them needs review. |
| `data.audience` | string | yes | One of: `both` \| `seller` \| `buyer`. |
| `data.audienceOverride` | string | no | One of: `both` \| `seller` \| `buyer`. |
| `data.inferredAudience` | string | yes | What the scopes alone imply (shown as "Automatic (…)"). One of: `both` \| `seller` \| `buyer`. |
| `data.developerName` | string | no | The app's own developer or business name as set (null = not set). preview.developerName is the resolved one. |
| `data.developerNameFallback` | string | no | What "Built by" shows when developerName is not set: the store's name, else the owner's display name. |
| `data.preview` | object | yes |  |
| `data.preview.clientId` | string | yes |  |
| `data.preview.slug` | string | no |  |
| `data.preview.name` | string | yes |  |
| `data.preview.tagline` | string | no |  |
| `data.preview.description` | string | no | The one-line description the consent screen shows. |
| `data.preview.longDescription` | string | no | Markdown. Render it sanitized (no raw HTML). |
| `data.preview.category` | string | no |  |
| `data.preview.audience` | string | yes | One of: `both` \| `seller` \| `buyer`. |
| `data.preview.logoUrl` | string | no |  |
| `data.preview.bannerUrl` | string | no |  |
| `data.preview.screenshots` | string[] | yes |  |
| `data.preview.demoVideoUrl` | string | no |  |
| `data.preview.verified` | boolean | yes |  |
| `data.preview.featured` | boolean | yes |  |
| `data.preview.developerName` | string | no | "Built by" (api-kit lib/oauth-provider/developer-name.ts): the app's developer name, its store, its owner. |
| `data.preview.scopes` | string[] | yes |  |
| `data.preview.capabilities` | ListAppsItemCapabilities[] | yes | "What it can access": each scope in the consent screen's own words. |
| `data.preview.monetization` | string | yes |  |
| `data.preview.revShareBps` | number | no |  |
| `data.preview.revShareCapCents` | number | no |  |
| `data.preview.revShareMinOrderCents` | number | no |  |
| `data.preview.revShareSummary` | string | no | The consent screen's revenue-share line, or null for a free app. |
| `data.preview.pricingNote` | string | no |  |
| `data.preview.homepageUrl` | string | no |  |
| `data.preview.installUrl` | string | no | Where Install sends a person: the app's install URL, else its https homepage. Null = nowhere. |
| `data.preview.supportEmail` | string | no |  |
| `data.preview.supportUrl` | string | no |  |
| `data.preview.privacyUrl` | string | no |  |
| `data.preview.termsUrl` | string | no |  |
| `data.preview.docsLinks` | LabelUrl[] | yes |  |
| `data.preview.installCount` | number | yes | Live connections (grants not revoked). |
| `data.preview.listedAt` | string | no |  |
| `data.preview.profilePath` | string | yes | The canonical profile path, e.g. `/seller-apps/labelbot`. |
| `data.decision` | object | no |  |
| `data.decision.status` | string | yes | One of: `unlisted` \| `rejected` \| `listed` \| `pending_review`. |
| `data.decision.needsReview` | boolean | yes | True when the change needs Crossly's review before the app is public. |
| `data.decision.changed` | UpdateDeveloperAppProfileResponseDataDecisionChangedItem[] | yes | The material fields that triggered review (empty when none did). |

```json
{
  "data": {
    "appId": "string",
    "listingStatus": "string",
    "pendingReviewChanges": [
      "string"
    ],
    "audience": "both",
    "audienceOverride": "both",
    "inferredAudience": "both",
    "developerName": "string",
    "developerNameFallback": "string",
    "preview": {
      "clientId": "string",
      "slug": "string",
      "name": "string",
      "tagline": "string",
      "description": "string",
      "longDescription": "string",
      "category": "string",
      "audience": "both",
      "logoUrl": "string",
      "bannerUrl": "string",
      "screenshots": [
        "string"
      ],
      "demoVideoUrl": "string",
      "verified": true,
      "featured": true,
      "developerName": "string",
      "scopes": [
        "string"
      ],
      "capabilities": [
        {
          "id": "string",
          "label": "string",
          "description": "string"
        }
      ],
      "monetization": "string",
      "revShareBps": 0,
      "revShareCapCents": 0,
      "revShareMinOrderCents": 0,
      "revShareSummary": "string",
      "pricingNote": "string",
      "homepageUrl": "string",
      "installUrl": "string",
      "supportEmail": "string",
      "supportUrl": "string",
      "privacyUrl": "string",
      "termsUrl": "string",
      "docsLinks": [
        {
          "label": "string",
          "url": "string"
        }
      ],
      "installCount": 0,
      "listedAt": "string",
      "profilePath": "string"
    },
    "decision": {
      "status": "unlisted",
      "needsReview": true,
      "changed": [
        "name"
      ]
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
curl -X PATCH "https://crossly.net/api/v1/developer/apps/{appId}/profile" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/profile', {
  method: 'PATCH',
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
    "PATCH",
    "https://crossly.net/api/v1/developer/apps/{appId}/profile",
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/developer/apps/{appId}/profile", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/profile');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/profile')
req = Net::HTTP::Patch.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/profile"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("PATCH", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatedeveloperappprofile](https://crossly.net/docs/ref-updatedeveloperappprofile). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
