<!-- Synced from https://crossly.net/docs/ref-apps.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Apps

> Read this page on crossly.net: **[crossly.net/docs/ref-apps](https://crossly.net/docs/ref-apps)**, the always-current version.

## Browse the public Crossly app directories: seller apps, buyer apps or both (search, category, sort, featured, paging).

**`GET https://crossly.net/api/v1/apps`** — Browse the public Crossly app directories: seller apps, buyer apps or both (search, category, sort, featured, paging).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `directory` | query | string | no |  |
| `sort` | query | string | no |  |
| `featured` | query | string | no |  |
| `category` | query | string | no |  |
| `q` | query | string | no |  |
| `limit` | query | integer | no |  |
| `cursor` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListAppsItem[] | yes | The rows. |
| `data.clientId` | string | yes |  |
| `data.slug` | string | no |  |
| `data.name` | string | yes |  |
| `data.tagline` | string | no |  |
| `data.description` | string | no | The one-line description the consent screen shows. |
| `data.longDescription` | string | no | Markdown. Render it sanitized (no raw HTML). |
| `data.category` | string | no |  |
| `data.audience` | string | yes |  |
| `data.logoUrl` | string | no |  |
| `data.bannerUrl` | string | no |  |
| `data.screenshots` | string[] | yes |  |
| `data.demoVideoUrl` | string | no |  |
| `data.verified` | boolean | yes |  |
| `data.featured` | boolean | yes |  |
| `data.developerName` | string | no |  |
| `data.scopes` | string[] | yes |  |
| `data.capabilities` | ListAppsItemCapabilities[] | yes | "What it can access": each scope in the consent screen's own words. |
| `data.capabilities.id` | string | yes |  |
| `data.capabilities.label` | string | yes |  |
| `data.capabilities.description` | string | yes |  |
| `data.monetization` | string | yes |  |
| `data.revShareBps` | number | no |  |
| `data.revShareCapCents` | number | no |  |
| `data.revShareMinOrderCents` | number | no |  |
| `data.revShareSummary` | string | no | The consent screen's revenue-share line, or null for a free app. |
| `data.pricingNote` | string | no |  |
| `data.homepageUrl` | string | no |  |
| `data.installUrl` | string | no | Where Install sends a person: the app's install URL, else its https homepage. Null = nowhere. |
| `data.supportEmail` | string | no |  |
| `data.supportUrl` | string | no |  |
| `data.privacyUrl` | string | no |  |
| `data.termsUrl` | string | no |  |
| `data.docsLinks` | ListAppsItemDocsLinks[] | yes |  |
| `data.docsLinks.label` | string | yes |  |
| `data.docsLinks.url` | string | yes |  |
| `data.installCount` | number | yes | Live connections (grants not revoked). |
| `data.listedAt` | string | no |  |
| `data.profilePath` | string | yes | The canonical profile path, e.g. `/seller-apps/labelbot`. |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "clientId": "string",
      "slug": "string",
      "name": "string",
      "tagline": "string",
      "description": "string",
      "longDescription": "string",
      "category": "string",
      "audience": "seller",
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
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/apps" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/apps', {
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
    "https://crossly.net/api/v1/apps",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/apps", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/apps');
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

uri = URI('https://crossly.net/api/v1/apps')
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
    .uri(URI.create("https://crossly.net/api/v1/apps"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Get one listed app by client id or profile slug. 404 if it is not in the directory.

**`GET https://crossly.net/api/v1/apps/{clientId}`** — Get one listed app by client id or profile slug. 404 if it is not in the directory.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `clientId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `clientId` | string | yes |  |
| `slug` | string | no |  |
| `name` | string | yes |  |
| `tagline` | string | no |  |
| `description` | string | no | The one-line description the consent screen shows. |
| `longDescription` | string | no | Markdown. Render it sanitized (no raw HTML). |
| `category` | string | no |  |
| `audience` | string | yes |  |
| `logoUrl` | string | no |  |
| `bannerUrl` | string | no |  |
| `screenshots` | string[] | yes |  |
| `demoVideoUrl` | string | no |  |
| `verified` | boolean | yes |  |
| `featured` | boolean | yes |  |
| `developerName` | string | no |  |
| `scopes` | string[] | yes |  |
| `capabilities` | ListAppsItemCapabilities[] | yes | "What it can access": each scope in the consent screen's own words. |
| `capabilities.id` | string | yes |  |
| `capabilities.label` | string | yes |  |
| `capabilities.description` | string | yes |  |
| `monetization` | string | yes |  |
| `revShareBps` | number | no |  |
| `revShareCapCents` | number | no |  |
| `revShareMinOrderCents` | number | no |  |
| `revShareSummary` | string | no | The consent screen's revenue-share line, or null for a free app. |
| `pricingNote` | string | no |  |
| `homepageUrl` | string | no |  |
| `installUrl` | string | no | Where Install sends a person: the app's install URL, else its https homepage. Null = nowhere. |
| `supportEmail` | string | no |  |
| `supportUrl` | string | no |  |
| `privacyUrl` | string | no |  |
| `termsUrl` | string | no |  |
| `docsLinks` | ListAppsItemDocsLinks[] | yes |  |
| `docsLinks.label` | string | yes |  |
| `docsLinks.url` | string | yes |  |
| `installCount` | number | yes | Live connections (grants not revoked). |
| `listedAt` | string | no |  |
| `profilePath` | string | yes | The canonical profile path, e.g. `/seller-apps/labelbot`. |

```json
{
  "clientId": "string",
  "slug": "string",
  "name": "string",
  "tagline": "string",
  "description": "string",
  "longDescription": "string",
  "category": "string",
  "audience": "seller",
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
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/apps/{clientId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/apps/{clientId}', {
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
    "https://crossly.net/api/v1/apps/{clientId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/apps/{clientId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/apps/{clientId}');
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

uri = URI('https://crossly.net/api/v1/apps/{clientId}')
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
    .uri(URI.create("https://crossly.net/api/v1/apps/{clientId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Your OAuth app's revenue-share earnings: summary + ledger. Owner only.

**`GET https://crossly.net/api/v1/apps/{id}/earnings`** — Your OAuth app's revenue-share earnings: summary + ledger. Owner only.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `summary` | object | yes |  |
| `summary.availableCents` | number | yes |  |
| `summary.pendingCents` | number | yes |  |
| `summary.paidCents` | number | yes |  |
| `summary.lifetimeCents` | number | yes |  |
| `ledger` | GetAppEarningResponseLedger[] | yes |  |
| `ledger.id` | string | yes |  |
| `ledger.kind` | string | yes |  |
| `ledger.amountCents` | number | yes |  |
| `ledger.basisCents` | number | no |  |
| `ledger.bps` | number | no |  |
| `ledger.status` | string | yes |  |
| `ledger.saleId` | string | no |  |
| `ledger.createdAt` | string | yes |  |

```json
{
  "summary": {
    "availableCents": 0,
    "pendingCents": 0,
    "paidCents": 0,
    "lifetimeCents": 0
  },
  "ledger": [
    {
      "id": "string",
      "kind": "string",
      "amountCents": 0,
      "basisCents": 0,
      "bps": 0,
      "status": "string",
      "saleId": "string",
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ]
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/apps/{id}/earnings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/apps/{id}/earnings', {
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
    "https://crossly.net/api/v1/apps/{id}/earnings",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/apps/{id}/earnings", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/apps/{id}/earnings');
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

uri = URI('https://crossly.net/api/v1/apps/{id}/earnings')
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
    .uri(URI.create("https://crossly.net/api/v1/apps/{id}/earnings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Your OAuth app's listing allowance (read-only): whether staff let sellers list above their plan through it, its limitMode (separate pool or shared with the plan), limitPeriod (total or monthly), the per-seller limit and the platform scope. Owner only.

**`GET https://crossly.net/api/v1/apps/{id}/listing-allowance`** — Your OAuth app's listing allowance (read-only): whether staff let sellers list above their plan through it, its limitMode (separate pool or shared with the plan), limitPeriod (total or monthly), the per-seller limit and the platform scope. Owner only.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.granted` | boolean | yes |  |
| `data.enabled` | boolean | yes |  |
| `data.limitMode` | string | yes | 'separate' = own pool; 'shared' = counts toward the seller's plan. Staff-set, read-only here. |
| `data.limitPeriod` | string | yes | Separate mode: 'total' live managed listings, or 'monthly' admitted this month. |
| `data.perSellerListingLimit` | number | yes |  |
| `data.platforms` | string[] | yes |  |
| `data.note` | string | no |  |
| `data.trustedForShopSpace` | boolean | yes | Staff marked the app trusted for Crossly Shop space: its listings sit on top of the seller's selling limit. |

```json
{
  "data": {
    "granted": true,
    "enabled": true,
    "limitMode": "separate",
    "limitPeriod": "total",
    "perSellerListingLimit": 0,
    "platforms": [
      "string"
    ],
    "note": "string",
    "trustedForShopSpace": true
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/apps/{id}/listing-allowance" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/apps/{id}/listing-allowance', {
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
    "https://crossly.net/api/v1/apps/{id}/listing-allowance",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/apps/{id}/listing-allowance", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/apps/{id}/listing-allowance');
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

uri = URI('https://crossly.net/api/v1/apps/{id}/listing-allowance')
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
    .uri(URI.create("https://crossly.net/api/v1/apps/{id}/listing-allowance"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-apps](https://crossly.net/docs/ref-apps). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
