<!-- Synced from https://crossly.net/docs/ref-activity.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Activity

> Read this page on crossly.net: **[crossly.net/docs/ref-activity](https://crossly.net/docs/ref-activity)**, the always-current version.

## List action-log events — the semantic "what happened" record of every user + platform action. Filter by platform / action / category / status / source / target, and a since/until created_at window.

**`GET https://crossly.net/api/v1/action-log`** — List action-log events — the semantic "what happened" record of every user + platform action. Filter by platform / action / category / status / source / target, and a since/until created_at window.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `platform` | query | string | no |  |
| `action` | query | string | no |  |
| `category` | query | string | no |  |
| `status` | query | string | no |  |
| `source` | query | string | no |  |
| `targetType` | query | string | no |  |
| `targetId` | query | string | no |  |
| `since` | query | string | no | ISO lower bound (inclusive) on created_at. |
| `until` | query | string | no | ISO upper bound (exclusive) on created_at. |
| `limit` | query | integer | no |  |
| `offset` | query | integer | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListActionLogItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.userId` | string | no |  |
| `data.userAgent` | string | no |  |
| `data.ipAddress` | string | no |  |
| `data.platform` | string | no |  |
| `data.status` | string | yes |  |
| `data.correlationId` | string | yes |  |
| `data.subjectUserId` | string | no |  |
| `data.actorUserId` | string | no |  |
| `data.source` | string | yes |  |
| `data.category` | string | yes |  |
| `data.action` | string | yes |  |
| `data.track` | string | no |  |
| `data.targetType` | string | no |  |
| `data.targetId` | string | no |  |
| `data.httpStatus` | number | no |  |
| `data.errorClass` | string | no |  |
| `data.errorMessage` | string | no |  |
| `data.latencyMs` | number | no |  |
| `data.oauthAppId` | string | no |  |
| `data.finishedAt` | string | no |  |
| `data.actorEmail` | string | no | Resolved from actorUserId so the UI can say "Jane relisted this" rather than printing a UUID. Null for worker/system actions, which genuinely had no human actor. |
| `data.actorDisplayName` | string | no |  |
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
      "createdAt": "2024-01-01T00:00:00Z",
      "userId": "string",
      "userAgent": "string",
      "ipAddress": "string",
      "platform": "string",
      "status": "string",
      "correlationId": "string",
      "subjectUserId": "string",
      "actorUserId": "string",
      "source": "string",
      "category": "string",
      "action": "string",
      "track": "string",
      "targetType": "string",
      "targetId": "string",
      "httpStatus": 0,
      "errorClass": "string",
      "errorMessage": "string",
      "latencyMs": 0,
      "oauthAppId": "string",
      "finishedAt": "2024-01-01T00:00:00Z",
      "actorEmail": "string",
      "actorDisplayName": "string"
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
curl -X GET "https://crossly.net/api/v1/action-log" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/action-log', {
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
    "https://crossly.net/api/v1/action-log",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/action-log", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/action-log');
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

uri = URI('https://crossly.net/api/v1/action-log')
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
    .uri(URI.create("https://crossly.net/api/v1/action-log"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Distinct platforms / actions / categories present in the caller's action log (last 90 days) — powers filter dropdowns before you query.

**`GET https://crossly.net/api/v1/action-log/facets`** — Distinct platforms / actions / categories present in the caller's action log (last 90 days) — powers filter dropdowns before you query.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `platforms` | string[] | yes |  |
| `actions` | string[] | yes |  |
| `categories` | string[] | yes |  |

```json
{
  "platforms": [
    "string"
  ],
  "actions": [
    "string"
  ],
  "categories": [
    "string"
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
curl -X GET "https://crossly.net/api/v1/action-log/facets" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/action-log/facets', {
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
    "https://crossly.net/api/v1/action-log/facets",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/action-log/facets", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/action-log/facets');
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

uri = URI('https://crossly.net/api/v1/action-log/facets')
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
    .uri(URI.create("https://crossly.net/api/v1/action-log/facets"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Get one action-log event by id (ownership-checked).

**`GET https://crossly.net/api/v1/action-log/{id}`** — Get one action-log event by id (ownership-checked).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `createdAt` | string | yes |  |
| `userId` | string | no |  |
| `userAgent` | string | no |  |
| `ipAddress` | string | no |  |
| `platform` | string | no |  |
| `status` | string | yes |  |
| `correlationId` | string | yes |  |
| `subjectUserId` | string | no |  |
| `actorUserId` | string | no |  |
| `source` | string | yes |  |
| `category` | string | yes |  |
| `action` | string | yes |  |
| `track` | string | no |  |
| `targetType` | string | no |  |
| `targetId` | string | no |  |
| `httpStatus` | number | no |  |
| `errorClass` | string | no |  |
| `errorMessage` | string | no |  |
| `latencyMs` | number | no |  |
| `oauthAppId` | string | no |  |
| `finishedAt` | string | no |  |
| `actorEmail` | string | no | Resolved from actorUserId so the UI can say "Jane relisted this" rather than printing a UUID. Null for worker/system actions, which genuinely had no human actor. |
| `actorDisplayName` | string | no |  |

```json
{
  "id": "string",
  "createdAt": "2024-01-01T00:00:00Z",
  "userId": "string",
  "userAgent": "string",
  "ipAddress": "string",
  "platform": "string",
  "status": "string",
  "correlationId": "string",
  "subjectUserId": "string",
  "actorUserId": "string",
  "source": "string",
  "category": "string",
  "action": "string",
  "track": "string",
  "targetType": "string",
  "targetId": "string",
  "httpStatus": 0,
  "errorClass": "string",
  "errorMessage": "string",
  "latencyMs": 0,
  "oauthAppId": "string",
  "finishedAt": "2024-01-01T00:00:00Z",
  "actorEmail": "string",
  "actorDisplayName": "string"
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
curl -X GET "https://crossly.net/api/v1/action-log/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/action-log/{id}', {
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
    "https://crossly.net/api/v1/action-log/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/action-log/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/action-log/{id}');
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

uri = URI('https://crossly.net/api/v1/action-log/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/action-log/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## The outbound platform HTTP calls under an event (oldest first) — platform, operation, method, host, status, latency, error class/message, proxy + recipe id. Answers "what was sent / what went wrong". The URL path, request/response bodies and persisted-query hash are never returned.

**`GET https://crossly.net/api/v1/action-log/{id}/calls`** — The outbound platform HTTP calls under an event (oldest first) — platform, operation, method, host, status, latency, error class/message, proxy + recipe id. Answers "what was sent / what went wrong". The URL path, request/response bodies and persisted-query hash are never returned.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListActionLogCallsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.correlationId` | string | yes |  |
| `data.actionEventId` | string | no |  |
| `data.userId` | string | no |  |
| `data.platform` | string | yes |  |
| `data.action` | string | yes |  |
| `data.step` | number | no |  |
| `data.method` | string | yes |  |
| `data.host` | string | no | Platform HOST only — never the path. |
| `data.statusCode` | number | no |  |
| `data.ok` | boolean | yes |  |
| `data.latencyMs` | number | no |  |
| `data.errorClass` | string | no |  |
| `data.errorMessage` | string | no |  |
| `data.proxyId` | string | no |  |
| `data.recipeId` | string | no |  |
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
      "correlationId": "string",
      "actionEventId": "string",
      "userId": "string",
      "platform": "string",
      "action": "string",
      "step": 0,
      "method": "string",
      "host": "string",
      "statusCode": 0,
      "ok": true,
      "latencyMs": 0,
      "errorClass": "string",
      "errorMessage": "string",
      "proxyId": "string",
      "recipeId": "string",
      "createdAt": "2024-01-01T00:00:00Z"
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
curl -X GET "https://crossly.net/api/v1/action-log/{id}/calls" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/action-log/{id}/calls', {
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
    "https://crossly.net/api/v1/action-log/{id}/calls",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/action-log/{id}/calls", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/action-log/{id}/calls');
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

uri = URI('https://crossly.net/api/v1/action-log/{id}/calls')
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
    .uri(URI.create("https://crossly.net/api/v1/action-log/{id}/calls"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## List email-detected events waiting for the seller (status=needs_review): a possible sale, ended listing, cancellation or other event an email reported that was not certain enough to act on automatically.

**`GET https://crossly.net/api/v1/email-events`** — List email-detected events waiting for the seller (status=needs_review): a possible sale, ended listing, cancellation or other event an email reported that was not certain enough to act on automatically.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `status` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListEmailEventsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.platform` | string | no |  |
| `data.event` | string | no |  |
| `data.title` | string | no | What the email said, for the card line ("Possible sale on Grailed: <title>, $15"). |
| `data.price` | object | no |  |
| `data.price.amount` | number | yes |  |
| `data.price.currency` | string | yes |  |
| `data.detail` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.candidates` | ListEmailEventsItemCandidates[] | yes | The seller's listings it could be about. One = obvious; several = the seller picks. |
| `data.candidates.platformListingDbId` | string | yes |  |
| `data.candidates.title` | string | yes |  |
| `data.candidates.accountSlot` | number | yes |  |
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
      "platform": "string",
      "event": "string",
      "title": "string",
      "price": {
        "amount": 0,
        "currency": "string"
      },
      "detail": "string",
      "createdAt": "string",
      "candidates": [
        {
          "platformListingDbId": "string",
          "title": "string",
          "accountSlot": 0
        }
      ]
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
curl -X GET "https://crossly.net/api/v1/email-events" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/email-events', {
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
    "https://crossly.net/api/v1/email-events",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/email-events", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/email-events');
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

uri = URI('https://crossly.net/api/v1/email-events')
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
    .uri(URI.create("https://crossly.net/api/v1/email-events"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## The seller's detection rules, top-down in the order they are evaluated (first match wins unless a rule says continue): the seller's own rules, translations of their event-policy rules (source legacy), then the shipped default set (source default, ids default:<key>; a stored edit of a default replaces it). Each rule has a filter (event kinds, platforms, accounts, apps, tags, items), an optional condition over any event axis, the actions it runs (then / else) and its guard loosenings.

**`GET https://crossly.net/api/v1/detected-events/rules`** — The seller's detection rules, top-down in the order they are evaluated (first match wins unless a rule says continue): the seller's own rules, translations of their event-policy rules (source legacy), then the shipped default set (source default, ids default:<key>; a stored edit of a default replaces it). Each rule has a filter (event kinds, platforms, accounts, apps, tags, items), an optional condition over any event axis, the actions it runs (then / else) and its guard loosenings.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListDetectedEventRulesItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.enabled` | boolean | yes |  |
| `data.order` | number | yes |  |
| `data.filter` | object | yes |  |
| `data.filter.kinds` | ListDetectedEventRulesItemFilterKindsItem[] | yes |  |
| `data.filter.platforms` | string[] | no |  |
| `data.filter.accounts` | string[] | no |  |
| `data.filter.apps` | string[] | no |  |
| `data.filter.tags` | string[] | no |  |
| `data.filter.itemIds` | string[] | no |  |
| `data.then` | object[] | yes |  |
| `data.else` | object[] | no |  |
| `data.continue` | boolean | no |  |
| `data.allowWeakEvidence` | boolean | no | Guard 1 grant: destructive actions may run on a similarity match / fuzzy correlation / bare email. |
| `data.loosen` | object | no | Guard 2/3 loosening: act on backfill events; act on a stale catch-up as written. |
| `data.loosen.backfill` | boolean | no |  |
| `data.loosen.staleCatchUp` | boolean | no |  |
| `data.candidatePool` | object | no |  |
| `data.candidatePool.statuses` | ListDetectedEventRulesItemCandidatePoolStatusesItem[] | yes |  |
| `data.candidatePool.minStock` | number | yes |  |
| `data.candidatePool.platforms` | string[] | no |  |
| `data.candidatePool.imagePass` | boolean | no | Request the image (CLIP) pass, not only on ambiguous pairs. |
| `data.source` | string | no |  |
| `data.defaultKey` | string | no | Default rules: the default this rule restores on "reset". |
| `data.meta` | object | no | Client-owned passthrough (the grid's `meta.grid` split state); stored with the rule, ignored by the resolver. |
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
      "enabled": true,
      "order": 0,
      "filter": {
        "kinds": [
          "sale"
        ],
        "platforms": [
          "string"
        ],
        "accounts": [
          "string"
        ],
        "apps": [
          "string"
        ],
        "tags": [
          "string"
        ],
        "itemIds": [
          "string"
        ]
      },
      "then": [
        {}
      ],
      "else": [
        {}
      ],
      "continue": true,
      "allowWeakEvidence": true,
      "loosen": {
        "backfill": true,
        "staleCatchUp": true
      },
      "candidatePool": {
        "statuses": [
          "active"
        ],
        "minStock": 0,
        "platforms": [
          "string"
        ],
        "imagePass": true
      },
      "source": "default",
      "defaultKey": "string",
      "meta": {}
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
curl -X GET "https://crossly.net/api/v1/detected-events/rules" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/rules', {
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
    "https://crossly.net/api/v1/detected-events/rules",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/detected-events/rules", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/rules');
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

uri = URI('https://crossly.net/api/v1/detected-events/rules')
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/rules"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Create a detection rule: which detected events it applies to (filter + optional condition over any event axis) and what Crossly does then (and else). Without order it is placed most-specific-first, above the default set. Returns the stored rule with its id.

**`POST https://crossly.net/api/v1/detected-events/rules`** — Create a detection rule: which detected events it applies to (filter + optional condition over any event axis) and what Crossly does then (and else). Without order it is placed most-specific-first, above the default set. Returns the stored rule with its id.

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `enabled` | boolean | no |  |
| `order` | integer | no | Evaluation position, lowest first; omit on create to auto-place. |
| `filter` | object | yes | { kinds: DetectedEventKind[], platforms?, accounts?, apps?, tags?, itemIds? } |
| `when` | object | no | Condition AST: { and } \| { or } \| { not } \| { const } \| { field, op, value? } |
| `then` | object[] | yes | Actions: { type, params? } |
| `else` | object[] | no |  |
| `continue` | boolean | no |  |
| `allowWeakEvidence` | boolean | no |  |
| `loosen` | object | no |  |
| `target` | object | no |  |
| `candidatePool` | object | no |  |
| `meta` | object | no | Client-owned data stored with the rule as is (ignored by evaluation). |

```json
{
  "name": "string",
  "enabled": true,
  "order": 0,
  "filter": {},
  "when": {},
  "then": [
    {}
  ],
  "else": [
    {}
  ],
  "continue": true,
  "allowWeakEvidence": true,
  "loosen": {},
  "target": {},
  "candidatePool": {},
  "meta": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.enabled` | boolean | yes |  |
| `data.order` | number | yes |  |
| `data.filter` | object | yes |  |
| `data.filter.kinds` | ListDetectedEventRulesItemFilterKindsItem[] | yes |  |
| `data.filter.platforms` | string[] | no |  |
| `data.filter.accounts` | string[] | no |  |
| `data.filter.apps` | string[] | no |  |
| `data.filter.tags` | string[] | no |  |
| `data.filter.itemIds` | string[] | no |  |
| `data.then` | object[] | yes |  |
| `data.else` | object[] | no |  |
| `data.continue` | boolean | no |  |
| `data.allowWeakEvidence` | boolean | no | Guard 1 grant: destructive actions may run on a similarity match / fuzzy correlation / bare email. |
| `data.loosen` | object | no | Guard 2/3 loosening: act on backfill events; act on a stale catch-up as written. |
| `data.loosen.backfill` | boolean | no |  |
| `data.loosen.staleCatchUp` | boolean | no |  |
| `data.candidatePool` | object | no |  |
| `data.candidatePool.statuses` | ListDetectedEventRulesItemCandidatePoolStatusesItem[] | yes |  |
| `data.candidatePool.minStock` | number | yes |  |
| `data.candidatePool.platforms` | string[] | no |  |
| `data.candidatePool.imagePass` | boolean | no | Request the image (CLIP) pass, not only on ambiguous pairs. |
| `data.source` | string | no |  |
| `data.defaultKey` | string | no | Default rules: the default this rule restores on "reset". |
| `data.meta` | object | no | Client-owned passthrough (the grid's `meta.grid` split state); stored with the rule, ignored by the resolver. |

```json
{
  "data": {
    "id": "string",
    "name": "string",
    "enabled": true,
    "order": 0,
    "filter": {
      "kinds": [
        "sale"
      ],
      "platforms": [
        "string"
      ],
      "accounts": [
        "string"
      ],
      "apps": [
        "string"
      ],
      "tags": [
        "string"
      ],
      "itemIds": [
        "string"
      ]
    },
    "then": [
      {}
    ],
    "else": [
      {}
    ],
    "continue": true,
    "allowWeakEvidence": true,
    "loosen": {
      "backfill": true,
      "staleCatchUp": true
    },
    "candidatePool": {
      "statuses": [
        "active"
      ],
      "minStock": 0,
      "platforms": [
        "string"
      ],
      "imagePass": true
    },
    "source": "default",
    "defaultKey": "string",
    "meta": {}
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
curl -X POST "https://crossly.net/api/v1/detected-events/rules" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/rules', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/detected-events/rules",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "enabled": True, "order": 0, "filter": {}, "when": {}, "then": [{}], "else": [{}], "continue": True, "allowWeakEvidence": True, "loosen": {}, "target": {}, "candidatePool": {}, "meta": {}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/detected-events/rules", strings.NewReader(`{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/rules');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/detected-events/rules')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/rules"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"enabled\":true,\"order\":0,\"filter\":{},\"when\":{},\"then\":[{}],\"else\":[{}],\"continue\":true,\"allowWeakEvidence\":true,\"loosen\":{},\"target\":{},\"candidatePool\":{},\"meta\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Every event Crossly detected (sales, order changes, listing changes, offers, messages, account notices), newest first: all its axes, the rule that decided it, its corroborating reports, the plan per target and how each action went, with canConfirm (an open ask) and canUndo. Cursor-paged; filter by kinds, platforms statuses and accounts (comma-separated) and since (ISO time).

**`GET https://crossly.net/api/v1/detected-events/events`** — Every event Crossly detected (sales, order changes, listing changes, offers, messages, account notices), newest first: all its axes, the rule that decided it, its corroborating reports, the plan per target and how each action went, with canConfirm (an open ask) and canUndo. Cursor-paged; filter by kinds, platforms statuses and accounts (comma-separated) and since (ISO time).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `kinds` | query | string | no |  |
| `platforms` | query | string | no |  |
| `accounts` | query | string | no | Comma-separated platform account ids (scope.account). |
| `statuses` | query | string | no | Comma-separated: acted, held, asked, confirmed, ignored, undone, failed, received, corrected |
| `since` | query | string | no |  |
| `cursor` | query | string | no |  |
| `limit` | query | integer | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListDetectedEventEventsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.status` | string | yes |  |
| `data.ruleId` | string | no |  |
| `data.ruleName` | string | no |  |
| `data.reports` | ListDetectedEventEventsItemReports[] | yes |  |
| `data.reports.id` | string | yes |  |
| `data.reports.channel` | string | yes |  |
| `data.reports.receivedAt` | string | yes |  |
| `data.reports.correlation` | string | yes |  |
| `data.reports.score` | number | no |  |
| `data.reports.enriched` | string[] | no |  |
| `data.reports.contradicts` | boolean | yes |  |
| `data.guards` | ListDetectedEventEventsItemGuards[] | yes |  |
| `data.guards.guard` | string | yes |  |
| `data.guards.message` | string | yes |  |
| `data.guards.held` | ListDetectedEventEventsItemGuardsHeldItem[] | yes | Actions the guard held back (moved into an ask, or dropped). |
| `data.guards.loosen` | string | no | The rule field that loosens it; null when it never loosens. |
| `data.plan` | ListDetectedEventEventsItemPlan[] | yes |  |
| `data.plan.action` | string | yes |  |
| `data.plan.target` | string | yes |  |
| `data.plan.targetLabel` | string | yes |  |
| `data.plan.verb` | string | no |  |
| `data.plan.mode` | string | no |  |
| `data.plan.subRuleIndex` | number | no |  |
| `data.actions` | ListDetectedEventEventsItemActions[] | yes |  |
| `data.actions.id` | string | yes |  |
| `data.actions.type` | string | yes |  |
| `data.actions.targetLabel` | string | yes |  |
| `data.actions.mode` | string | no |  |
| `data.actions.outcome` | string | yes |  |
| `data.actions.detail` | string | no |  |
| `data.actions.reversible` | boolean | yes |  |
| `data.canConfirm` | boolean | yes |  |
| `data.canUndo` | boolean | yes |  |
| `data.candidateTitles` | object | no |  |
| `data.title` | string | no |  |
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
      "status": "confirmed",
      "ruleId": "string",
      "ruleName": "string",
      "reports": [
        {
          "id": "string",
          "channel": "email",
          "receivedAt": "string",
          "correlation": "exact",
          "score": 0,
          "enriched": [
            "string"
          ],
          "contradicts": true
        }
      ],
      "guards": [
        {
          "guard": "backfill",
          "message": "string",
          "held": [
            "share"
          ],
          "loosen": "allowWeakEvidence"
        }
      ],
      "plan": [
        {
          "action": "share",
          "target": "string",
          "targetLabel": "string",
          "verb": "update",
          "mode": "direct",
          "subRuleIndex": 0
        }
      ],
      "actions": [
        {
          "id": "string",
          "type": "share",
          "targetLabel": "string",
          "mode": "direct",
          "outcome": "pending",
          "detail": "string",
          "reversible": true
        }
      ],
      "canConfirm": true,
      "canUndo": true,
      "candidateTitles": {},
      "title": "string",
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
curl -X GET "https://crossly.net/api/v1/detected-events/events" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/events', {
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
    "https://crossly.net/api/v1/detected-events/events",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/detected-events/events", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/events');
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

uri = URI('https://crossly.net/api/v1/detected-events/events')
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/events"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## One detected event with every report of it (first + corroborations, with correlation and contradiction), the guards that held actions back, the plan and each executed action's outcome and reversibility.

**`GET https://crossly.net/api/v1/detected-events/events/{id}`** — One detected event with every report of it (first + corroborations, with correlation and contradiction), the guards that held actions back, the plan and each executed action's outcome and reversibility.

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
| `data.id` | string | yes |  |
| `data.status` | string | yes |  |
| `data.ruleId` | string | no |  |
| `data.ruleName` | string | no |  |
| `data.reports` | ListDetectedEventEventsItemReports[] | yes |  |
| `data.reports.id` | string | yes |  |
| `data.reports.channel` | string | yes |  |
| `data.reports.receivedAt` | string | yes |  |
| `data.reports.correlation` | string | yes |  |
| `data.reports.score` | number | no |  |
| `data.reports.enriched` | string[] | no |  |
| `data.reports.contradicts` | boolean | yes |  |
| `data.guards` | ListDetectedEventEventsItemGuards[] | yes |  |
| `data.guards.guard` | string | yes |  |
| `data.guards.message` | string | yes |  |
| `data.guards.held` | ListDetectedEventEventsItemGuardsHeldItem[] | yes | Actions the guard held back (moved into an ask, or dropped). |
| `data.guards.loosen` | string | no | The rule field that loosens it; null when it never loosens. |
| `data.plan` | ListDetectedEventEventsItemPlan[] | yes |  |
| `data.plan.action` | string | yes |  |
| `data.plan.target` | string | yes |  |
| `data.plan.targetLabel` | string | yes |  |
| `data.plan.verb` | string | no |  |
| `data.plan.mode` | string | no |  |
| `data.plan.subRuleIndex` | number | no |  |
| `data.actions` | ListDetectedEventEventsItemActions[] | yes |  |
| `data.actions.id` | string | yes |  |
| `data.actions.type` | string | yes |  |
| `data.actions.targetLabel` | string | yes |  |
| `data.actions.mode` | string | no |  |
| `data.actions.outcome` | string | yes |  |
| `data.actions.detail` | string | no |  |
| `data.actions.reversible` | boolean | yes |  |
| `data.canConfirm` | boolean | yes |  |
| `data.canUndo` | boolean | yes |  |
| `data.candidateTitles` | object | no |  |
| `data.title` | string | no |  |
| `data.createdAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "status": "confirmed",
    "ruleId": "string",
    "ruleName": "string",
    "reports": [
      {
        "id": "string",
        "channel": "email",
        "receivedAt": "string",
        "correlation": "exact",
        "score": 0,
        "enriched": [
          "string"
        ],
        "contradicts": true
      }
    ],
    "guards": [
      {
        "guard": "backfill",
        "message": "string",
        "held": [
          "share"
        ],
        "loosen": "allowWeakEvidence"
      }
    ],
    "plan": [
      {
        "action": "share",
        "target": "string",
        "targetLabel": "string",
        "verb": "update",
        "mode": "direct",
        "subRuleIndex": 0
      }
    ],
    "actions": [
      {
        "id": "string",
        "type": "share",
        "targetLabel": "string",
        "mode": "direct",
        "outcome": "pending",
        "detail": "string",
        "reversible": true
      }
    ],
    "canConfirm": true,
    "canUndo": true,
    "candidateTitles": {},
    "title": "string",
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
curl -X GET "https://crossly.net/api/v1/detected-events/events/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/events/{id}', {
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
    "https://crossly.net/api/v1/detected-events/events/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/detected-events/events/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/events/{id}');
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

uri = URI('https://crossly.net/api/v1/detected-events/events/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/events/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## What Crossly does with each detected marketplace event (sale, listing ended, offer, cancellation, label, shipped, delivered, refund, return, payout, message), per who owns the item (crossly, imported, app_managed, other_tool, untracked). Each matrix cell lists the allowed actions and the effective one, with the scope it comes from (app > platform > global > default). Pass platform (or appId) to see the matrix as that platform's (or app's) items see it. Also returns the rules, platforms and connected apps.

**`GET https://crossly.net/api/v1/event-policies`** — What Crossly does with each detected marketplace event (sale, listing ended, offer, cancellation, label, shipped, delivered, refund, return, payout, message), per who owns the item (crossly, imported, app_managed, other_tool, untracked). Each matrix cell lists the allowed actions and the effective one, with the scope it comes from (app > platform > global > default). Pass platform (or appId) to see the matrix as that platform's (or app's) items see it. Also returns the rules, platforms and connected apps.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `platform` | query | string | no |  |
| `appId` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.matrix` | GetEventPolicyResponseDataMatrix[] | yes |  |
| `data.matrix.event` | string | yes |  |
| `data.matrix.ownership` | string | yes |  |
| `data.matrix.allowed` | GetEventPolicyResponseDataMatrixAllowedItem[] | yes |  |
| `data.matrix.effective` | object | yes |  |
| `data.rules` | GetEventPolicyResponseDataRules[] | yes |  |
| `data.rules.id` | string | yes |  |
| `data.rules.scope` | string | yes |  |
| `data.rules.scopeValue` | string | no | Platform id (scope `platform`) or OAuth app id (scope `app`); null for `global`. |
| `data.rules.event` | string | yes |  |
| `data.rules.ownership` | string | yes |  |
| `data.rules.action` | string | yes |  |
| `data.rules.updatedAt` | string | yes |  |
| `data.platforms` | GetEventPolicyResponseDataPlatforms[] | yes |  |
| `data.platforms.id` | string | yes |  |
| `data.platforms.name` | string | yes |  |
| `data.platforms.kind` | string | yes |  |
| `data.platforms.canImportSingle` | boolean | yes |  |
| `data.apps` | IdName[] | yes |  |
| `data.apps.id` | string | yes |  |
| `data.apps.name` | string | yes |  |

```json
{
  "data": {
    "matrix": [
      {
        "event": "message",
        "ownership": "imported",
        "allowed": [
          "ignore"
        ],
        "effective": {
          "action": "ignore",
          "requested": "ignore",
          "scope": "default",
          "ruleId": "string",
          "fallbackReason": "string"
        }
      }
    ],
    "rules": [
      {
        "id": "string",
        "scope": "platform",
        "scopeValue": "string",
        "event": "message",
        "ownership": "imported",
        "action": "ignore",
        "updatedAt": "string"
      }
    ],
    "platforms": [
      {
        "id": "string",
        "name": "string",
        "kind": "crossly",
        "canImportSingle": true
      }
    ],
    "apps": [
      {
        "id": "string",
        "name": "string"
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/event-policies" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/event-policies', {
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
    "https://crossly.net/api/v1/event-policies",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/event-policies", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/event-policies');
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

uri = URI('https://crossly.net/api/v1/event-policies')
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
    .uri(URI.create("https://crossly.net/api/v1/event-policies"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## The decision log, newest first: for each detected event, what the rule or default asked for, what was done (after capability fallback and the email confidence ceiling), the rule that decided it, and the outcome (done / skipped / failed / review). Cursor-paged; filter by event, ownership, platform or outcome (outcome=review: still waiting for the seller). Kept 90 days.

**`GET https://crossly.net/api/v1/event-policies/decisions`** — The decision log, newest first: for each detected event, what the rule or default asked for, what was done (after capability fallback and the email confidence ceiling), the rule that decided it, and the outcome (done / skipped / failed / review). Cursor-paged; filter by event, ownership, platform or outcome (outcome=review: still waiting for the seller). Kept 90 days.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `cursor` | query | string | no |  |
| `limit` | query | integer | no |  |
| `event` | query | string | no |  |
| `ownership` | query | string | no |  |
| `platform` | query | string | no |  |
| `outcome` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListEventPolicyDecisionsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.source` | string | yes |  |
| `data.sourceRef` | string | no |  |
| `data.platform` | string | yes |  |
| `data.externalId` | string | no |  |
| `data.platformListingId` | string | no |  |
| `data.listingId` | string | no |  |
| `data.event` | string | yes |  |
| `data.ownership` | string | yes |  |
| `data.action` | string | yes |  |
| `data.requestedAction` | string | yes |  |
| `data.scope` | string | yes |  |
| `data.ruleId` | string | no |  |
| `data.outcome` | string | yes |  |
| `data.detail` | object | yes |  |
| `data.title` | string | no | The item's name for the feed: its listing's title, else the title the event carried (detail.title), else null. |
| `data.canConfirm` | boolean | yes | A non-email 'review' decision the seller can still confirm (POST /api/event-policies/decisions/:id/confirm). |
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
      "source": "email",
      "sourceRef": "string",
      "platform": "string",
      "externalId": "string",
      "platformListingId": "string",
      "listingId": "string",
      "event": "message",
      "ownership": "imported",
      "action": "ignore",
      "requestedAction": "ignore",
      "scope": "default",
      "ruleId": "string",
      "outcome": "failed",
      "detail": {},
      "title": "string",
      "canConfirm": true,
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
curl -X GET "https://crossly.net/api/v1/event-policies/decisions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/event-policies/decisions', {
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
    "https://crossly.net/api/v1/event-policies/decisions",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/event-policies/decisions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/event-policies/decisions');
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

uri = URI('https://crossly.net/api/v1/event-policies/decisions')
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
    .uri(URI.create("https://crossly.net/api/v1/event-policies/decisions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Confirm an email-detected event: re-run it as certain (a possible sale records the sale and delists the item elsewhere). When several listings could be meant, pass platformListingDbId to choose one.

**`POST https://crossly.net/api/v1/email-events/{id}/confirm`** — Confirm an email-detected event: re-run it as certain (a possible sale records the sale and delists the item elsewhere). When several listings could be meant, pass platformListingDbId to choose one.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `platformListingDbId` | string | no |  |

```json
{
  "platformListingDbId": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `status` | string | yes |  |
| `detail` | string | no |  |

```json
{
  "id": "string",
  "status": "string",
  "detail": "string"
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
curl -X POST "https://crossly.net/api/v1/email-events/{id}/confirm" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"platformListingDbId":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/email-events/{id}/confirm', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"platformListingDbId":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/email-events/{id}/confirm",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"platformListingDbId": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/email-events/{id}/confirm", strings.NewReader(`{"platformListingDbId":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/email-events/{id}/confirm');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"platformListingDbId":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/email-events/{id}/confirm')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"platformListingDbId":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/email-events/{id}/confirm"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"platformListingDbId\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Dismiss an email-detected event ("not a sale"): closes the card without acting.

**`POST https://crossly.net/api/v1/email-events/{id}/dismiss`** — Dismiss an email-detected event ("not a sale"): closes the card without acting.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `status` | string | yes |  |

```json
{
  "id": "string",
  "status": "string"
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
curl -X POST "https://crossly.net/api/v1/email-events/{id}/dismiss" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/email-events/{id}/dismiss', {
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
    "https://crossly.net/api/v1/email-events/{id}/dismiss",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/email-events/{id}/dismiss", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/email-events/{id}/dismiss');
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

uri = URI('https://crossly.net/api/v1/email-events/{id}/dismiss')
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
    .uri(URI.create("https://crossly.net/api/v1/email-events/{id}/dismiss"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Replace a detection rule. An id default:<key> stores your edit of that shipped default (delete it, or reset-defaults, to go back to the shipped one).

**`PUT https://crossly.net/api/v1/detected-events/rules/{id}`** — Replace a detection rule. An id default:<key> stores your edit of that shipped default (delete it, or reset-defaults, to go back to the shipped one).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `enabled` | boolean | no |  |
| `order` | integer | no | Evaluation position, lowest first; omit on create to auto-place. |
| `filter` | object | yes | { kinds: DetectedEventKind[], platforms?, accounts?, apps?, tags?, itemIds? } |
| `when` | object | no | Condition AST: { and } \| { or } \| { not } \| { const } \| { field, op, value? } |
| `then` | object[] | yes | Actions: { type, params? } |
| `else` | object[] | no |  |
| `continue` | boolean | no |  |
| `allowWeakEvidence` | boolean | no |  |
| `loosen` | object | no |  |
| `target` | object | no |  |
| `candidatePool` | object | no |  |
| `meta` | object | no | Client-owned data stored with the rule as is (ignored by evaluation). |

```json
{
  "name": "string",
  "enabled": true,
  "order": 0,
  "filter": {},
  "when": {},
  "then": [
    {}
  ],
  "else": [
    {}
  ],
  "continue": true,
  "allowWeakEvidence": true,
  "loosen": {},
  "target": {},
  "candidatePool": {},
  "meta": {}
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/detected-events/rules`.

```json
{
  "data": {
    "id": "string",
    "name": "string",
    "enabled": true,
    "order": 0,
    "filter": {
      "kinds": [
        "sale"
      ],
      "platforms": [
        "string"
      ],
      "accounts": [
        "string"
      ],
      "apps": [
        "string"
      ],
      "tags": [
        "string"
      ],
      "itemIds": [
        "string"
      ]
    },
    "then": [
      {}
    ],
    "else": [
      {}
    ],
    "continue": true,
    "allowWeakEvidence": true,
    "loosen": {
      "backfill": true,
      "staleCatchUp": true
    },
    "candidatePool": {
      "statuses": [
        "active"
      ],
      "minStock": 0,
      "platforms": [
        "string"
      ],
      "imagePass": true
    },
    "source": "default",
    "defaultKey": "string",
    "meta": {}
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
curl -X PUT "https://crossly.net/api/v1/detected-events/rules/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/rules/{id}', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/detected-events/rules/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "enabled": True, "order": 0, "filter": {}, "when": {}, "then": [{}], "else": [{}], "continue": True, "allowWeakEvidence": True, "loosen": {}, "target": {}, "candidatePool": {}, "meta": {}},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/detected-events/rules/{id}", strings.NewReader(`{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/rules/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/detected-events/rules/{id}')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/rules/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"name\":\"string\",\"enabled\":true,\"order\":0,\"filter\":{},\"when\":{},\"then\":[{}],\"else\":[{}],\"continue\":true,\"allowWeakEvidence\":true,\"loosen\":{},\"target\":{},\"candidatePool\":{},\"meta\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Delete a detection rule. Deleting your edit of a default (its id, or default:<key>) brings the shipped default back; deleting a translated event-policy rule deletes that policy rule too.

**`DELETE https://crossly.net/api/v1/detected-events/rules/{id}`** — Delete a detection rule. Deleting your edit of a default (its id, or default:<key>) brings the shipped default back; deleting a translated event-policy rule deletes that policy rule too.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `DELETE /v1/stories/{id}`.

```json
{
  "data": {
    "id": "string",
    "deleted": true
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
curl -X DELETE "https://crossly.net/api/v1/detected-events/rules/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/rules/{id}', {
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
    "https://crossly.net/api/v1/detected-events/rules/{id}",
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
	req, _ := http.NewRequest("DELETE", "https://crossly.net/api/v1/detected-events/rules/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/rules/{id}');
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

uri = URI('https://crossly.net/api/v1/detected-events/rules/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/rules/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("DELETE", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Set the evaluation order: ids top-down, defaults included (ids from the rules list). Rules are re-numbered 10, 20, 30…; a default moved above one of your rules is stored as your edit. Returns the list.

**`POST https://crossly.net/api/v1/detected-events/rules/reorder`** — Set the evaluation order: ids top-down, defaults included (ids from the rules list). Rules are re-numbered 10, 20, 30…; a default moved above one of your rules is stored as your edit. Returns the list.

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `ids` | string[] | yes |  |

```json
{
  "ids": [
    "string"
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListDetectedEventRulesItem[] | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.enabled` | boolean | yes |  |
| `data.order` | number | yes |  |
| `data.filter` | object | yes |  |
| `data.filter.kinds` | ListDetectedEventRulesItemFilterKindsItem[] | yes |  |
| `data.filter.platforms` | string[] | no |  |
| `data.filter.accounts` | string[] | no |  |
| `data.filter.apps` | string[] | no |  |
| `data.filter.tags` | string[] | no |  |
| `data.filter.itemIds` | string[] | no |  |
| `data.then` | object[] | yes |  |
| `data.else` | object[] | no |  |
| `data.continue` | boolean | no |  |
| `data.allowWeakEvidence` | boolean | no | Guard 1 grant: destructive actions may run on a similarity match / fuzzy correlation / bare email. |
| `data.loosen` | object | no | Guard 2/3 loosening: act on backfill events; act on a stale catch-up as written. |
| `data.loosen.backfill` | boolean | no |  |
| `data.loosen.staleCatchUp` | boolean | no |  |
| `data.candidatePool` | object | no |  |
| `data.candidatePool.statuses` | ListDetectedEventRulesItemCandidatePoolStatusesItem[] | yes |  |
| `data.candidatePool.minStock` | number | yes |  |
| `data.candidatePool.platforms` | string[] | no |  |
| `data.candidatePool.imagePass` | boolean | no | Request the image (CLIP) pass, not only on ambiguous pairs. |
| `data.source` | string | no |  |
| `data.defaultKey` | string | no | Default rules: the default this rule restores on "reset". |
| `data.meta` | object | no | Client-owned passthrough (the grid's `meta.grid` split state); stored with the rule, ignored by the resolver. |
| `pagination` | object | yes |  |
| `pagination.limit` | number | yes |  |
| `pagination.nextCursor` |  | yes |  |
| `pagination.hasMore` | boolean | yes |  |

```json
{
  "data": [
    {
      "id": "string",
      "name": "string",
      "enabled": true,
      "order": 0,
      "filter": {
        "kinds": [
          "sale"
        ],
        "platforms": [
          "string"
        ],
        "accounts": [
          "string"
        ],
        "apps": [
          "string"
        ],
        "tags": [
          "string"
        ],
        "itemIds": [
          "string"
        ]
      },
      "then": [
        {}
      ],
      "else": [
        {}
      ],
      "continue": true,
      "allowWeakEvidence": true,
      "loosen": {
        "backfill": true,
        "staleCatchUp": true
      },
      "candidatePool": {
        "statuses": [
          "active"
        ],
        "minStock": 0,
        "platforms": [
          "string"
        ],
        "imagePass": true
      },
      "source": "default",
      "defaultKey": "string",
      "meta": {}
    }
  ],
  "pagination": {
    "limit": 0,
    "nextCursor": {},
    "hasMore": true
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
curl -X POST "https://crossly.net/api/v1/detected-events/rules/reorder" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"ids":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/rules/reorder', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"ids":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/detected-events/rules/reorder",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"ids": ["string"]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/detected-events/rules/reorder", strings.NewReader(`{"ids":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/rules/reorder');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"ids":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/detected-events/rules/reorder')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"ids":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/rules/reorder"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"ids\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Drop your edits of the shipped default rules (keys, or all when omitted). Returns the list.

**`POST https://crossly.net/api/v1/detected-events/rules/reset-defaults`** — Drop your edits of the shipped default rules (keys, or all when omitted). Returns the list.

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `keys` | string[] | no |  |

```json
{
  "keys": [
    "string"
  ]
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/detected-events/rules/reorder`.

```json
{
  "data": [
    {
      "id": "string",
      "name": "string",
      "enabled": true,
      "order": 0,
      "filter": {
        "kinds": [
          "sale"
        ],
        "platforms": [
          "string"
        ],
        "accounts": [
          "string"
        ],
        "apps": [
          "string"
        ],
        "tags": [
          "string"
        ],
        "itemIds": [
          "string"
        ]
      },
      "then": [
        {}
      ],
      "else": [
        {}
      ],
      "continue": true,
      "allowWeakEvidence": true,
      "loosen": {
        "backfill": true,
        "staleCatchUp": true
      },
      "candidatePool": {
        "statuses": [
          "active"
        ],
        "minStock": 0,
        "platforms": [
          "string"
        ],
        "imagePass": true
      },
      "source": "default",
      "defaultKey": "string",
      "meta": {}
    }
  ],
  "pagination": {
    "limit": 0,
    "nextCursor": {},
    "hasMore": true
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
curl -X POST "https://crossly.net/api/v1/detected-events/rules/reset-defaults" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"keys":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/rules/reset-defaults', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"keys":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/detected-events/rules/reset-defaults",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"keys": ["string"]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/detected-events/rules/reset-defaults", strings.NewReader(`{"keys":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/rules/reset-defaults');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"keys":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/detected-events/rules/reset-defaults')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"keys":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/rules/reset-defaults"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"keys\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Save one rule and the whole evaluation order in one transaction: rule.id is an existing id (replace) or any new client id (create); ids is every rule id top-down, naming the rule by that id. Returns the stored rule and the list.

**`POST https://crossly.net/api/v1/detected-events/rules/place`** — Save one rule and the whole evaluation order in one transaction: rule.id is an existing id (replace) or any new client id (create); ids is every rule id top-down, naming the rule by that id. Returns the stored rule and the list.

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `rule` | object | yes |  |
| `rule.name` | string | yes |  |
| `rule.enabled` | boolean | no |  |
| `rule.order` | integer | no | Evaluation position, lowest first; omit on create to auto-place. |
| `rule.filter` | object | yes | { kinds: DetectedEventKind[], platforms?, accounts?, apps?, tags?, itemIds? } |
| `rule.when` | object | no | Condition AST: { and } \| { or } \| { not } \| { const } \| { field, op, value? } |
| `rule.then` | object[] | yes | Actions: { type, params? } |
| `rule.else` | object[] | no |  |
| `rule.continue` | boolean | no |  |
| `rule.allowWeakEvidence` | boolean | no |  |
| `rule.loosen` | object | no |  |
| `rule.target` | object | no |  |
| `rule.candidatePool` | object | no |  |
| `rule.meta` | object | no | Client-owned data stored with the rule as is (ignored by evaluation). |
| `ids` | string[] | yes |  |

```json
{
  "rule": {
    "name": "string",
    "enabled": true,
    "order": 0,
    "filter": {},
    "when": {},
    "then": [
      {}
    ],
    "else": [
      {}
    ],
    "continue": true,
    "allowWeakEvidence": true,
    "loosen": {},
    "target": {},
    "candidatePool": {},
    "meta": {}
  },
  "ids": [
    "string"
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.rule` | object | yes |  |
| `data.rule.id` | string | yes |  |
| `data.rule.name` | string | yes |  |
| `data.rule.enabled` | boolean | yes |  |
| `data.rule.order` | number | yes |  |
| `data.rule.filter` | object | yes |  |
| `data.rule.then` | object[] | yes |  |
| `data.rule.else` | object[] | no |  |
| `data.rule.continue` | boolean | no |  |
| `data.rule.allowWeakEvidence` | boolean | no | Guard 1 grant: destructive actions may run on a similarity match / fuzzy correlation / bare email. |
| `data.rule.loosen` | object | no | Guard 2/3 loosening: act on backfill events; act on a stale catch-up as written. |
| `data.rule.candidatePool` | object | no |  |
| `data.rule.source` | string | no |  |
| `data.rule.defaultKey` | string | no | Default rules: the default this rule restores on "reset". |
| `data.rule.meta` | object | no | Client-owned passthrough (the grid's `meta.grid` split state); stored with the rule, ignored by the resolver. |
| `data.items` | CreateDetectedEventRulePlaceResponseDataItems[] | yes |  |
| `data.items.id` | string | yes |  |
| `data.items.name` | string | yes |  |
| `data.items.enabled` | boolean | yes |  |
| `data.items.order` | number | yes |  |
| `data.items.filter` | object | yes |  |
| `data.items.then` | object[] | yes |  |
| `data.items.else` | object[] | no |  |
| `data.items.continue` | boolean | no |  |
| `data.items.allowWeakEvidence` | boolean | no | Guard 1 grant: destructive actions may run on a similarity match / fuzzy correlation / bare email. |
| `data.items.loosen` | object | no | Guard 2/3 loosening: act on backfill events; act on a stale catch-up as written. |
| `data.items.candidatePool` | object | no |  |
| `data.items.source` | string | no |  |
| `data.items.defaultKey` | string | no | Default rules: the default this rule restores on "reset". |
| `data.items.meta` | object | no | Client-owned passthrough (the grid's `meta.grid` split state); stored with the rule, ignored by the resolver. |

```json
{
  "data": {
    "rule": {
      "id": "string",
      "name": "string",
      "enabled": true,
      "order": 0,
      "filter": {
        "kinds": [
          "sale"
        ],
        "platforms": [
          "string"
        ],
        "accounts": [
          "string"
        ],
        "apps": [
          "string"
        ],
        "tags": [
          "string"
        ],
        "itemIds": [
          "string"
        ]
      },
      "then": [
        {}
      ],
      "else": [
        {}
      ],
      "continue": true,
      "allowWeakEvidence": true,
      "loosen": {
        "backfill": true,
        "staleCatchUp": true
      },
      "candidatePool": {
        "statuses": [
          "active"
        ],
        "minStock": 0,
        "platforms": [
          "string"
        ],
        "imagePass": true
      },
      "source": "default",
      "defaultKey": "string",
      "meta": {}
    },
    "items": [
      {
        "id": "string",
        "name": "string",
        "enabled": true,
        "order": 0,
        "filter": {},
        "then": [
          {}
        ],
        "else": [
          {}
        ],
        "continue": true,
        "allowWeakEvidence": true,
        "loosen": {},
        "candidatePool": {},
        "source": "default",
        "defaultKey": "string",
        "meta": {}
      }
    ]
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
curl -X POST "https://crossly.net/api/v1/detected-events/rules/place" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"rule":{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}},"ids":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/rules/place', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"rule":{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}},"ids":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/detected-events/rules/place",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"rule": {"name": "string", "enabled": True, "order": 0, "filter": {}, "when": {}, "then": [{}], "else": [{}], "continue": True, "allowWeakEvidence": True, "loosen": {}, "target": {}, "candidatePool": {}, "meta": {}}, "ids": ["string"]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/detected-events/rules/place", strings.NewReader(`{"rule":{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}},"ids":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/rules/place');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"rule":{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}},"ids":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/detected-events/rules/place')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"rule":{"name":"string","enabled":true,"order":0,"filter":{},"when":{},"then":[{}],"else":[{}],"continue":true,"allowWeakEvidence":true,"loosen":{},"target":{},"candidatePool":{},"meta":{}},"ids":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/rules/place"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"rule\":{\"name\":\"string\",\"enabled\":true,\"order\":0,\"filter\":{},\"when\":{},\"then\":[{}],\"else\":[{}],\"continue\":true,\"allowWeakEvidence\":true,\"loosen\":{},\"target\":{},\"candidatePool\":{},\"meta\":{}},\"ids\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## What a rule edit would change: your detected events of the last days (default 30, at most 500) re-resolved against the draft rules and against the stored ones. Per event: winning rule and actions before and after, and whether it changed. Nothing runs.

**`POST https://crossly.net/api/v1/detected-events/simulate/impact`** — What a rule edit would change: your detected events of the last days (default 30, at most 500) re-resolved against the draft rules and against the stored ones. Per event: winning rule and actions before and after, and whether it changed. Nothing runs.

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `rules` | object[] | yes |  |
| `days` | integer | no |  |

```json
{
  "rules": [
    {}
  ],
  "days": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.since` | string | yes |  |
| `data.scanned` | number | yes |  |
| `data.changed` | number | yes |  |
| `data.truncated` | boolean | yes | More events exist in the window than were scanned. |
| `data.items` | CreateDetectedEventSimulateImpactResponseDataItems[] | yes |  |
| `data.items.eventId` | string | yes |  |
| `data.items.kind` | string | yes |  |
| `data.items.platform` | string | yes |  |
| `data.items.title` | string | no |  |
| `data.items.createdAt` | string | yes |  |
| `data.items.recorded` | object | yes | What the engine decided when it happened. |
| `data.items.before` | object | yes |  |
| `data.items.after` | object | yes |  |
| `data.items.changed` | boolean | yes |  |

```json
{
  "data": {
    "since": "string",
    "scanned": 0,
    "changed": 0,
    "truncated": true,
    "items": [
      {
        "eventId": "string",
        "kind": "string",
        "platform": "string",
        "title": "string",
        "createdAt": "string",
        "recorded": {
          "ruleId": "string",
          "status": "string"
        },
        "before": {
          "ruleId": "string",
          "actions": [
            "string"
          ]
        },
        "after": {
          "ruleId": "string",
          "actions": [
            "string"
          ]
        },
        "changed": true
      }
    ]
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
curl -X POST "https://crossly.net/api/v1/detected-events/simulate/impact" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"rules":[{}],"days":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/simulate/impact', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"rules":[{}],"days":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/detected-events/simulate/impact",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"rules": [{}], "days": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/detected-events/simulate/impact", strings.NewReader(`{"rules":[{}],"days":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/simulate/impact');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"rules":[{}],"days":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/detected-events/simulate/impact')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"rules":[{}],"days":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/simulate/impact"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"rules\":[{}],\"days\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Run one event through the rules without acting: the winning rule, rules it shadowed, the trace, the guards that held actions back and the plan per target with how it would run (direct / relay / ask / skip). event needs only kind; every axis left out takes its default. rules = an unsaved draft list.

**`POST https://crossly.net/api/v1/detected-events/simulate`** — Run one event through the rules without acting: the winning rule, rules it shadowed, the trace, the guards that held actions back and the plan per target with how it would run (direct / relay / ask / skip). event needs only kind; every axis left out takes its default. rules = an unsaved draft list.

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `event` | object | yes |  |
| `rules` | object[] | no |  |

```json
{
  "event": {},
  "rules": [
    {}
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.resolution` | object | yes |  |
| `data.resolution.matched` | CreateDetectedEventSimulateResponseDataResolutionMatched[] | yes |  |
| `data.resolution.winnerId` | string | no |  |
| `data.resolution.shadowed` | CreateDetectedEventSimulateResponseDataResolutionShadowed[] | yes |  |
| `data.resolution.trace` | CreateDetectedEventSimulateResponseDataResolutionTrace[] | yes |  |
| `data.guards` | object | yes |  |
| `data.guards.actions` | object[] | yes |  |
| `data.guards.notes` | ListDetectedEventEventsItemGuards[] | yes |  |
| `data.plan` | ListDetectedEventEventsItemPlan[] | yes |  |
| `data.plan.action` | string | yes |  |
| `data.plan.target` | string | yes |  |
| `data.plan.targetLabel` | string | yes |  |
| `data.plan.verb` | string | no |  |
| `data.plan.mode` | string | no |  |
| `data.plan.subRuleIndex` | number | no |  |

```json
{
  "data": {
    "resolution": {
      "matched": [
        {
          "ruleId": "string",
          "branch": "then",
          "actions": [
            {}
          ]
        }
      ],
      "winnerId": "string",
      "shadowed": [
        {
          "ruleId": "string",
          "by": "string"
        }
      ],
      "trace": [
        {
          "ruleId": "string",
          "outcome": "then"
        }
      ]
    },
    "guards": {
      "actions": [
        {}
      ],
      "notes": [
        {
          "guard": "backfill",
          "message": "string",
          "held": [
            "share"
          ],
          "loosen": "allowWeakEvidence"
        }
      ]
    },
    "plan": [
      {
        "action": "share",
        "target": "string",
        "targetLabel": "string",
        "verb": "update",
        "mode": "direct",
        "subRuleIndex": 0
      }
    ]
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
curl -X POST "https://crossly.net/api/v1/detected-events/simulate" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"event":{},"rules":[{}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/simulate', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"event":{},"rules":[{}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/detected-events/simulate",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"event": {}, "rules": [{}]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/detected-events/simulate", strings.NewReader(`{"event":{},"rules":[{}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/simulate');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"event":{},"rules":[{}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/detected-events/simulate')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"event":{},"rules":[{}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/simulate"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"event\":{},\"rules\":[{}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Answer an open ask (canConfirm true): optionally which item it is (itemId, one of the match candidates) and which actions to run instead of the ask's preselected ones. Returns the event. 409 ask_not_open when the event is not waiting.

**`POST https://crossly.net/api/v1/detected-events/events/{id}/confirm`** — Answer an open ask (canConfirm true): optionally which item it is (itemId, one of the match candidates) and which actions to run instead of the ask's preselected ones. Returns the event. 409 ask_not_open when the event is not waiting.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `itemId` | string | no |  |
| `actions` | object[] | no |  |

```json
{
  "itemId": "string",
  "actions": [
    {}
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.event` | object | yes |  |
| `data.event.id` | string | yes |  |
| `data.event.status` | string | yes |  |
| `data.event.ruleId` | string | no |  |
| `data.event.ruleName` | string | no |  |
| `data.event.reports` | object[] | yes |  |
| `data.event.guards` | object[] | yes |  |
| `data.event.plan` | object[] | yes |  |
| `data.event.actions` | object[] | yes |  |
| `data.event.canConfirm` | boolean | yes |  |
| `data.event.canUndo` | boolean | yes |  |
| `data.event.candidateTitles` | object | no |  |
| `data.event.title` | string | no |  |
| `data.event.createdAt` | string | yes |  |

```json
{
  "data": {
    "event": {
      "id": "string",
      "status": "confirmed",
      "ruleId": "string",
      "ruleName": "string",
      "reports": [
        {}
      ],
      "guards": [
        {}
      ],
      "plan": [
        {}
      ],
      "actions": [
        {}
      ],
      "canConfirm": true,
      "canUndo": true,
      "candidateTitles": {},
      "title": "string",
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
curl -X POST "https://crossly.net/api/v1/detected-events/events/{id}/confirm" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"itemId":"string","actions":[{}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/events/{id}/confirm', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"itemId":"string","actions":[{}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/detected-events/events/{id}/confirm",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"itemId": "string", "actions": [{}]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/detected-events/events/{id}/confirm", strings.NewReader(`{"itemId":"string","actions":[{}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/events/{id}/confirm');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"itemId":"string","actions":[{}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/detected-events/events/{id}/confirm')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"itemId":"string","actions":[{}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/events/{id}/confirm"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"itemId\":\"string\",\"actions\":[{}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Undo what Crossly did for an event (canUndo true): every executed action's stored inverse runs, newest first (restore stock, relist, unlink…). Returns the event. 409 nothing_to_undo when nothing is reversible.

**`POST https://crossly.net/api/v1/detected-events/events/{id}/undo`** — Undo what Crossly did for an event (canUndo true): every executed action's stored inverse runs, newest first (restore stock, relist, unlink…). Returns the event. 409 nothing_to_undo when nothing is reversible.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/detected-events/events/{id}/confirm`.

```json
{
  "data": {
    "event": {
      "id": "string",
      "status": "confirmed",
      "ruleId": "string",
      "ruleName": "string",
      "reports": [
        {}
      ],
      "guards": [
        {}
      ],
      "plan": [
        {}
      ],
      "actions": [
        {}
      ],
      "canConfirm": true,
      "canUndo": true,
      "candidateTitles": {},
      "title": "string",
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
curl -X POST "https://crossly.net/api/v1/detected-events/events/{id}/undo" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/events/{id}/undo', {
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
    "https://crossly.net/api/v1/detected-events/events/{id}/undo",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/detected-events/events/{id}/undo", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/events/{id}/undo');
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

uri = URI('https://crossly.net/api/v1/detected-events/events/{id}/undo')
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/events/{id}/undo"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Set what Crossly does with one kind of detected event for one kind of item: scope global (scopeValue null), platform (scopeValue = platform id) or app (scopeValue = OAuth app id, app_managed items only). Replaces the rule for the same cell and scope. The action must be one the matrix allows for that cell; import actions exist only for untracked items.

**`PUT https://crossly.net/api/v1/event-policies/rules`** — Set what Crossly does with one kind of detected event for one kind of item: scope global (scopeValue null), platform (scopeValue = platform id) or app (scopeValue = OAuth app id, app_managed items only). Replaces the rule for the same cell and scope. The action must be one the matrix allows for that cell; import actions exist only for untracked items.

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `scope` | string | yes |  |
| `scopeValue` | string | no |  |
| `event` | string | yes |  |
| `ownership` | string | yes |  |
| `action` | string | yes |  |

```json
{
  "scope": "global",
  "scopeValue": "string",
  "event": "sale",
  "ownership": "crossly",
  "action": "ignore"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.scope` | string | yes |  |
| `data.scopeValue` | string | no | Platform id (scope `platform`) or OAuth app id (scope `app`); null for `global`. |
| `data.event` | string | yes |  |
| `data.ownership` | string | yes |  |
| `data.action` | string | yes |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "scope": "platform",
    "scopeValue": "string",
    "event": "message",
    "ownership": "imported",
    "action": "ignore",
    "updatedAt": "string"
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
curl -X PUT "https://crossly.net/api/v1/event-policies/rules" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"scope":"global","scopeValue":"string","event":"sale","ownership":"crossly","action":"ignore"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/event-policies/rules', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"scope":"global","scopeValue":"string","event":"sale","ownership":"crossly","action":"ignore"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/event-policies/rules",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"scope": "global", "scopeValue": "string", "event": "sale", "ownership": "crossly", "action": "ignore"},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/event-policies/rules", strings.NewReader(`{"scope":"global","scopeValue":"string","event":"sale","ownership":"crossly","action":"ignore"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/event-policies/rules');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"scope":"global","scopeValue":"string","event":"sale","ownership":"crossly","action":"ignore"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/event-policies/rules')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"scope":"global","scopeValue":"string","event":"sale","ownership":"crossly","action":"ignore"}'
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
    .uri(URI.create("https://crossly.net/api/v1/event-policies/rules"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"scope\":\"global\",\"scopeValue\":\"string\",\"event\":\"sale\",\"ownership\":\"crossly\",\"action\":\"ignore\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Delete a rule: its cell falls back to the next scope (platform → global → the built-in default).

**`DELETE https://crossly.net/api/v1/event-policies/rules/{id}`** — Delete a rule: its cell falls back to the next scope (platform → global → the built-in default).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `DELETE /v1/stories/{id}`.

```json
{
  "data": {
    "id": "string",
    "deleted": true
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
curl -X DELETE "https://crossly.net/api/v1/event-policies/rules/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/event-policies/rules/{id}', {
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
    "https://crossly.net/api/v1/event-policies/rules/{id}",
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
	req, _ := http.NewRequest("DELETE", "https://crossly.net/api/v1/event-policies/rules/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/event-policies/rules/{id}');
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

uri = URI('https://crossly.net/api/v1/event-policies/rules/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/event-policies/rules/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("DELETE", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Confirm a review decision from a webhook, order poller or app relay (canConfirm true): the event runs again with the seller confirmed, so a review rule runs the strongest allowed non-review action for that cell. Returns the new decision. 409 when the decision was already confirmed or is not confirmable (email review decisions are confirmed on their review card).

**`POST https://crossly.net/api/v1/event-policies/decisions/{id}/confirm`** — Confirm a review decision from a webhook, order poller or app relay (canConfirm true): the event runs again with the seller confirmed, so a review rule runs the strongest allowed non-review action for that cell. Returns the new decision. 409 when the decision was already confirmed or is not confirmable (email review decisions are confirmed on their review card).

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
| `data.decision` | object | yes |  |
| `data.decision.id` | string | yes |  |
| `data.decision.source` | string | yes |  |
| `data.decision.sourceRef` | string | no |  |
| `data.decision.platform` | string | yes |  |
| `data.decision.externalId` | string | no |  |
| `data.decision.platformListingId` | string | no |  |
| `data.decision.listingId` | string | no |  |
| `data.decision.event` | string | yes |  |
| `data.decision.ownership` | string | yes |  |
| `data.decision.action` | string | yes |  |
| `data.decision.requestedAction` | string | yes |  |
| `data.decision.scope` | string | yes |  |
| `data.decision.ruleId` | string | no |  |
| `data.decision.outcome` | string | yes |  |
| `data.decision.detail` | object | yes |  |
| `data.decision.title` | string | no | The item's name for the feed: its listing's title, else the title the event carried (detail.title), else null. |
| `data.decision.canConfirm` | boolean | yes | A non-email 'review' decision the seller can still confirm (POST /api/event-policies/decisions/:id/confirm). |
| `data.decision.createdAt` | string | yes |  |

```json
{
  "data": {
    "decision": {
      "id": "string",
      "source": "email",
      "sourceRef": "string",
      "platform": "string",
      "externalId": "string",
      "platformListingId": "string",
      "listingId": "string",
      "event": "message",
      "ownership": "imported",
      "action": "ignore",
      "requestedAction": "ignore",
      "scope": "default",
      "ruleId": "string",
      "outcome": "failed",
      "detail": {},
      "title": "string",
      "canConfirm": true,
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
curl -X POST "https://crossly.net/api/v1/event-policies/decisions/{id}/confirm" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/event-policies/decisions/{id}/confirm', {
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
    "https://crossly.net/api/v1/event-policies/decisions/{id}/confirm",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/event-policies/decisions/{id}/confirm", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/event-policies/decisions/{id}/confirm');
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

uri = URI('https://crossly.net/api/v1/event-policies/decisions/{id}/confirm')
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
    .uri(URI.create("https://crossly.net/api/v1/event-policies/decisions/{id}/confirm"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-activity](https://crossly.net/docs/ref-activity). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
