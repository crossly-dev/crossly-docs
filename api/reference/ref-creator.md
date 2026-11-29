<!-- Synced from https://crossly.net/docs/ref-creator.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Creator

> Read this page on crossly.net: **[crossly.net/docs/ref-creator](https://crossly.net/docs/ref-creator)**, the always-current version.

## What you can do in Creator Studio: your plan, whether you can author, grandfathering, and every limit with used and remaining. Read by web, apps, SDK and MCP alike.

**`GET https://crossly.net/api/v1/creator/entitlements`** — What you can do in Creator Studio: your plan, whether you can author, grandfathering, and every limit with used and remaining. Read by web, apps, SDK and MCP alike.

### Responses

**200** — Default Response

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | no |  |
| `data.tier` | string | no |  |
| `data.requiredTier` | string | no |  |
| `data.canAuthor` | boolean | no |  |
| `data.grandfathered` | boolean | no |  |
| `data.canReadAndGetPaid` | boolean | no |  |
| `data.toolboxPaidAssets` | boolean | no |  |
| `data.limits` | object | no |  |
| `data.limits.liveItems` | object | no |  |
| `data.limits.experiences` | object | no |  |
| `data.limits.cardGames` | object | no |  |
| `data.limits.collaboratorsPerExperience` | object | no |  |
| `data.limits.testServerMinutesPerMonth` | object | no |  |
| `data.upgradeTier` | string | no |  |
| `data.upgradeUrl` | string | no |  |

```json
{
  "data": {
    "tier": "string",
    "requiredTier": "string",
    "canAuthor": true,
    "grandfathered": true,
    "canReadAndGetPaid": true,
    "toolboxPaidAssets": true,
    "limits": {
      "liveItems": {
        "limit": 0,
        "used": 0,
        "remaining": 0
      },
      "experiences": {
        "limit": 0,
        "used": 0,
        "remaining": 0
      },
      "cardGames": {
        "limit": 0,
        "used": 0,
        "remaining": 0
      },
      "collaboratorsPerExperience": {
        "limit": 0,
        "used": 0,
        "remaining": 0
      },
      "testServerMinutesPerMonth": {
        "limit": 0,
        "used": 0,
        "remaining": 0
      }
    },
    "upgradeTier": "string",
    "upgradeUrl": "string"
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
curl -X GET "https://crossly.net/api/v1/creator/entitlements" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/entitlements', {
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
    "https://crossly.net/api/v1/creator/entitlements",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/creator/entitlements", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/entitlements');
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

uri = URI('https://crossly.net/api/v1/creator/entitlements')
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
    .uri(URI.create("https://crossly.net/api/v1/creator/entitlements"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Your experience API keys, newest first (never the secret). ?includeRevoked=true for the history. Cursor-paged: pass pagination.nextCursor back as ?cursor=.

**`GET https://crossly.net/api/v1/creator/experience-keys`** — Your experience API keys, newest first (never the secret). ?includeRevoked=true for the history. Cursor-paged: pass pagination.nextCursor back as ?cursor=.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListCreatorExperienceKeysItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.prefix` | string | yes |  |
| `data.environment` | string | yes |  |
| `data.scopes` | string[] | yes |  |
| `data.experienceIds` | string[] | yes |  |
| `data.ipAllowlist` | string[] | yes |  |
| `data.expiresAt` | string | no |  |
| `data.lastUsedAt` | string | no |  |
| `data.lastUsedIp` | string | no |  |
| `data.rotatedFromId` | string | no |  |
| `data.createdAt` | string | yes |  |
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
      "id": "string",
      "name": "string",
      "prefix": "string",
      "environment": "string",
      "scopes": [
        "string"
      ],
      "experienceIds": [
        "string"
      ],
      "ipAllowlist": [
        "string"
      ],
      "expiresAt": "string",
      "lastUsedAt": "string",
      "lastUsedIp": "string",
      "rotatedFromId": "string",
      "createdAt": "string"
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
curl -X GET "https://crossly.net/api/v1/creator/experience-keys" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/experience-keys', {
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
    "https://crossly.net/api/v1/creator/experience-keys",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/creator/experience-keys", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/experience-keys');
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

uri = URI('https://crossly.net/api/v1/creator/experience-keys')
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
    .uri(URI.create("https://crossly.net/api/v1/creator/experience-keys"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Issue an experience API key for a back-end or CI: name, creator scopes (worlds:*, items:write — only ones your token holds), an IP allowlist (CIDRs; 0.0.0.0/0 + ::/0 for anywhere), optional experienceIds and expiresInDays. The token is in the response ONCE.

**`POST https://crossly.net/api/v1/creator/experience-keys`** — Issue an experience API key for a back-end or CI: name, creator scopes (worlds:*, items:write — only ones your token holds), an IP allowlist (CIDRs; 0.0.0.0/0 + ::/0 for anywhere), optional experienceIds and expiresInDays. The token is in the response ONCE.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.key` | object | yes |  |
| `data.key.id` | string | yes |  |
| `data.key.name` | string | yes |  |
| `data.key.prefix` | string | yes |  |
| `data.key.environment` | string | yes |  |
| `data.key.scopes` | string[] | yes |  |
| `data.key.experienceIds` | string[] | yes |  |
| `data.key.ipAllowlist` | string[] | yes |  |
| `data.key.expiresAt` | string | no |  |
| `data.key.lastUsedAt` | string | no |  |
| `data.key.lastUsedIp` | string | no |  |
| `data.key.rotatedFromId` | string | no |  |
| `data.key.createdAt` | string | yes |  |
| `data.token` | string | yes |  |

```json
{
  "data": {
    "key": {
      "id": "string",
      "name": "string",
      "prefix": "string",
      "environment": "string",
      "scopes": [
        "string"
      ],
      "experienceIds": [
        "string"
      ],
      "ipAllowlist": [
        "string"
      ],
      "expiresAt": "string",
      "lastUsedAt": "string",
      "lastUsedIp": "string",
      "rotatedFromId": "string",
      "createdAt": "string"
    },
    "token": "string"
  }
}
```

**201** — Default Response

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | no |  |
| `data.key` | object | no |  |
| `data.key.id` | string | no |  |
| `data.key.name` | string | no |  |
| `data.key.prefix` | string | no |  |
| `data.key.environment` | string | no |  |
| `data.key.scopes` | string[] | no |  |
| `data.key.experienceIds` | string[] | no |  |
| `data.key.ipAllowlist` | string[] | no |  |
| `data.key.expiresAt` | string | no |  |
| `data.key.lastUsedAt` | string | no |  |
| `data.key.lastUsedIp` | string | no |  |
| `data.key.rotatedFromId` | string | no |  |
| `data.key.createdAt` | string | no |  |
| `data.token` | string | no |  |

```json
{
  "data": {
    "key": {
      "id": "string",
      "name": "string",
      "prefix": "string",
      "environment": "string",
      "scopes": [
        "string"
      ],
      "experienceIds": [
        "string"
      ],
      "ipAllowlist": [
        "string"
      ],
      "expiresAt": "string",
      "lastUsedAt": "string",
      "lastUsedIp": "string",
      "rotatedFromId": "string",
      "createdAt": "string"
    },
    "token": "string"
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
curl -X POST "https://crossly.net/api/v1/creator/experience-keys" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/experience-keys', {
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
    "https://crossly.net/api/v1/creator/experience-keys",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/creator/experience-keys", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/experience-keys');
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

uri = URI('https://crossly.net/api/v1/creator/experience-keys')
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
    .uri(URI.create("https://crossly.net/api/v1/creator/experience-keys"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Rotate a key: a replacement with the same settings (its token shown ONCE); the old key keeps working for overlapHours (default 24, 0 = revoke now, max 168).

**`POST https://crossly.net/api/v1/creator/experience-keys/{id}/rotate`** — Rotate a key: a replacement with the same settings (its token shown ONCE); the old key keeps working for overlapHours (default 24, 0 = revoke now, max 168).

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
| `data.key` | object | yes |  |
| `data.key.id` | string | yes |  |
| `data.key.name` | string | yes |  |
| `data.key.prefix` | string | yes |  |
| `data.key.environment` | string | yes |  |
| `data.key.scopes` | string[] | yes |  |
| `data.key.experienceIds` | string[] | yes |  |
| `data.key.ipAllowlist` | string[] | yes |  |
| `data.key.expiresAt` | string | no |  |
| `data.key.lastUsedAt` | string | no |  |
| `data.key.lastUsedIp` | string | no |  |
| `data.key.rotatedFromId` | string | no |  |
| `data.key.createdAt` | string | yes |  |
| `data.token` | string | yes |  |
| `data.previous` | object | yes |  |
| `data.previous.id` | string | yes |  |
| `data.previous.name` | string | yes |  |
| `data.previous.prefix` | string | yes |  |
| `data.previous.environment` | string | yes |  |
| `data.previous.scopes` | string[] | yes |  |
| `data.previous.experienceIds` | string[] | yes |  |
| `data.previous.ipAllowlist` | string[] | yes |  |
| `data.previous.expiresAt` | string | no |  |
| `data.previous.lastUsedAt` | string | no |  |
| `data.previous.lastUsedIp` | string | no |  |
| `data.previous.rotatedFromId` | string | no |  |
| `data.previous.createdAt` | string | yes |  |

```json
{
  "data": {
    "key": {
      "id": "string",
      "name": "string",
      "prefix": "string",
      "environment": "string",
      "scopes": [
        "string"
      ],
      "experienceIds": [
        "string"
      ],
      "ipAllowlist": [
        "string"
      ],
      "expiresAt": "string",
      "lastUsedAt": "string",
      "lastUsedIp": "string",
      "rotatedFromId": "string",
      "createdAt": "string"
    },
    "token": "string",
    "previous": {
      "id": "string",
      "name": "string",
      "prefix": "string",
      "environment": "string",
      "scopes": [
        "string"
      ],
      "experienceIds": [
        "string"
      ],
      "ipAllowlist": [
        "string"
      ],
      "expiresAt": "string",
      "lastUsedAt": "string",
      "lastUsedIp": "string",
      "rotatedFromId": "string",
      "createdAt": "string"
    }
  }
}
```

**201** — Default Response

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | no |  |
| `data.key` | object | no |  |
| `data.key.id` | string | no |  |
| `data.key.name` | string | no |  |
| `data.key.prefix` | string | no |  |
| `data.key.environment` | string | no |  |
| `data.key.scopes` | string[] | no |  |
| `data.key.experienceIds` | string[] | no |  |
| `data.key.ipAllowlist` | string[] | no |  |
| `data.key.expiresAt` | string | no |  |
| `data.key.lastUsedAt` | string | no |  |
| `data.key.lastUsedIp` | string | no |  |
| `data.key.rotatedFromId` | string | no |  |
| `data.key.createdAt` | string | no |  |
| `data.token` | string | no |  |
| `data.previous` | object | no |  |
| `data.previous.id` | string | no |  |
| `data.previous.name` | string | no |  |
| `data.previous.prefix` | string | no |  |
| `data.previous.environment` | string | no |  |
| `data.previous.scopes` | string[] | no |  |
| `data.previous.experienceIds` | string[] | no |  |
| `data.previous.ipAllowlist` | string[] | no |  |
| `data.previous.expiresAt` | string | no |  |
| `data.previous.lastUsedAt` | string | no |  |
| `data.previous.lastUsedIp` | string | no |  |
| `data.previous.rotatedFromId` | string | no |  |
| `data.previous.createdAt` | string | no |  |

```json
{
  "data": {
    "key": {
      "id": "string",
      "name": "string",
      "prefix": "string",
      "environment": "string",
      "scopes": [
        "string"
      ],
      "experienceIds": [
        "string"
      ],
      "ipAllowlist": [
        "string"
      ],
      "expiresAt": "string",
      "lastUsedAt": "string",
      "lastUsedIp": "string",
      "rotatedFromId": "string",
      "createdAt": "string"
    },
    "token": "string",
    "previous": {
      "id": "string",
      "name": "string",
      "prefix": "string",
      "environment": "string",
      "scopes": [
        "string"
      ],
      "experienceIds": [
        "string"
      ],
      "ipAllowlist": [
        "string"
      ],
      "expiresAt": "string",
      "lastUsedAt": "string",
      "lastUsedIp": "string",
      "rotatedFromId": "string",
      "createdAt": "string"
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
curl -X POST "https://crossly.net/api/v1/creator/experience-keys/{id}/rotate" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/experience-keys/{id}/rotate', {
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
    "https://crossly.net/api/v1/creator/experience-keys/{id}/rotate",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/creator/experience-keys/{id}/rotate", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/experience-keys/{id}/rotate');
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

uri = URI('https://crossly.net/api/v1/creator/experience-keys/{id}/rotate')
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
    .uri(URI.create("https://crossly.net/api/v1/creator/experience-keys/{id}/rotate"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Revoke an experience key now. Never needs a plan: a credential must always be revocable.

**`DELETE https://crossly.net/api/v1/creator/experience-keys/{id}`** — Revoke an experience key now. Never needs a plan: a credential must always be revocable.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — Default Response

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | no |  |
| `data.id` | string | no |  |
| `data.name` | string | no |  |
| `data.prefix` | string | no |  |
| `data.environment` | string | no |  |
| `data.scopes` | string[] | no |  |
| `data.experienceIds` | string[] | no |  |
| `data.ipAllowlist` | string[] | no |  |
| `data.expiresAt` | string | no |  |
| `data.lastUsedAt` | string | no |  |
| `data.lastUsedIp` | string | no |  |
| `data.rotatedFromId` | string | no |  |
| `data.createdAt` | string | no |  |

```json
{
  "data": {
    "id": "string",
    "name": "string",
    "prefix": "string",
    "environment": "string",
    "scopes": [
      "string"
    ],
    "experienceIds": [
      "string"
    ],
    "ipAllowlist": [
      "string"
    ],
    "expiresAt": "string",
    "lastUsedAt": "string",
    "lastUsedIp": "string",
    "rotatedFromId": "string",
    "createdAt": "string"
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
curl -X DELETE "https://crossly.net/api/v1/creator/experience-keys/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/experience-keys/{id}', {
  method: 'DELETE',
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
    "DELETE",
    "https://crossly.net/api/v1/creator/experience-keys/{id}",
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
	req, _ := http.NewRequest("DELETE", "https://crossly.net/api/v1/creator/experience-keys/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/experience-keys/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'DELETE');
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

uri = URI('https://crossly.net/api/v1/creator/experience-keys/{id}')
req = Net::HTTP::Delete.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/creator/experience-keys/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("DELETE", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-creator](https://crossly.net/docs/ref-creator). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
