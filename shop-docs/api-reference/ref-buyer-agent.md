<!-- Synced from https://crossly.net/shop/docs/ref-buyer-agent.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Buyer Agent

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-buyer-agent](https://crossly.net/shop/docs/ref-buyer-agent)**, the always-current version.

## Your shopping agent conversations, newest first.

**`GET https://crossly.net/api/v1/buyer/agent/sessions`** — Your shopping agent conversations, newest first.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListBuyerAgentSessionsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.title` | string | no |  |
| `data.turnCount` | number | yes |  |
| `data.updatedAt` | string | yes |  |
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
      "title": "string",
      "turnCount": 0,
      "updatedAt": "2024-01-01T00:00:00Z"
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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X GET "https://crossly.net/api/v1/buyer/agent/sessions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/agent/sessions', {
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
    "https://crossly.net/api/v1/buyer/agent/sessions",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/agent/sessions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/agent/sessions');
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

uri = URI('https://crossly.net/api/v1/buyer/agent/sessions')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/agent/sessions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Start a shopping agent conversation.

**`POST https://crossly.net/api/v1/buyer/agent/sessions`** — Start a shopping agent conversation.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `title` | string | no |  |
| `brief` | object | yes |  |
| `brief.want` | string | no | What the item is, in a few words: "chunky cream knit sweater". |
| `brief.category` | string | no |  |
| `brief.brands` | string[] | no |  |
| `brief.avoidBrands` | string[] | no |  |
| `brief.minPrice` | number | no | Dollars. |
| `brief.maxPrice` | number | no |  |
| `brief.sizes` | string[] | no |  |
| `brief.colors` | string[] | no |  |
| `brief.conditions` | string[] | no | Allowed conditions (new \| like_new \| good \| fair). |
| `brief.include` | string[] | no | Words a match should have ("waterproof", "leather"). |
| `brief.exclude` | string[] | no | Words to stay away from ("logo", "cropped"). |
| `brief.freeShipping` | boolean | no |  |
| `brief.anchors` | string[] | no | Liked listings (slugs): "more like these". |
| `brief.rejected` | string[] | no | Rejected listings (slugs): never again this session, and less like them. |
| `brief.photo` | boolean | no | The buyer sent a photo ("find me this"): search near it. The vector is on the session (photo_vec). |
| `brief.gift` | object | no | The brief is a gift: the card offers "send as a gift" (recipient's name and email). |
| `brief.gift.for` | string | no |  |
| `brief.gift.occasion` | string | no |  |
| `brief.parts` | string[] | no | Several things bought together ("a jacket and boots"): each is searched on its own (outfit.ts). |
| `brief.totalMax` | number | no | Dollars for ALL the parts together ("under $200 total"). |
| `brief.pending` | object | no | An action waiting on the buyer's "yes" (a return, a dispute, a cancel request) — orders.ts. |
| `brief.pending.kind` | string | yes |  |
| `brief.pending.purchaseId` | string | yes |  |
| `brief.pending.title` | string | yes |  |
| `brief.pending.reason` | string | yes |  |
| `brief.pending.note` | string | yes |  |
| `brief.pending.sellerHandle` | string | no |  |
| `brief.digest` | boolean | no | "Send me new picks every day" — sweep.ts posts new matches here once a day. |
| `brief.digestAt` | string | no | ISO time of the last daily picks / price-drop check (the sweep's claim). |
| `brief.dropsSeen` | object | no | slug -> the price (cents) a drop was last reported at, so one drop is told once. |
| `turnCount` | number | yes |  |

```json
{
  "id": "string",
  "title": "string",
  "brief": {
    "want": "string",
    "category": "string",
    "brands": [
      "string"
    ],
    "avoidBrands": [
      "string"
    ],
    "minPrice": 0,
    "maxPrice": 0,
    "sizes": [
      "string"
    ],
    "colors": [
      "string"
    ],
    "conditions": [
      "string"
    ],
    "include": [
      "string"
    ],
    "exclude": [
      "string"
    ],
    "freeShipping": true,
    "anchors": [
      "string"
    ],
    "rejected": [
      "string"
    ],
    "photo": true,
    "gift": {
      "for": "string",
      "occasion": "string"
    },
    "parts": [
      "string"
    ],
    "totalMax": 0,
    "pending": {
      "kind": "return",
      "purchaseId": "string",
      "title": "string",
      "reason": "string",
      "note": "string",
      "sellerHandle": "string"
    },
    "digest": true,
    "digestAt": "string",
    "dropsSeen": {}
  },
  "turnCount": 0
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X POST "https://crossly.net/api/v1/buyer/agent/sessions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/agent/sessions', {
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
    "https://crossly.net/api/v1/buyer/agent/sessions",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/agent/sessions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/agent/sessions');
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

uri = URI('https://crossly.net/api/v1/buyer/agent/sessions')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/agent/sessions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## A conversation: its brief and turns, with each turn’s options re-read live.

**`GET https://crossly.net/api/v1/buyer/agent/sessions/{id}`** — A conversation: its brief and turns, with each turn’s options re-read live.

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
| `title` | string | no |  |
| `brief` | object | yes |  |
| `brief.want` | string | no | What the item is, in a few words: "chunky cream knit sweater". |
| `brief.category` | string | no |  |
| `brief.brands` | string[] | no |  |
| `brief.avoidBrands` | string[] | no |  |
| `brief.minPrice` | number | no | Dollars. |
| `brief.maxPrice` | number | no |  |
| `brief.sizes` | string[] | no |  |
| `brief.colors` | string[] | no |  |
| `brief.conditions` | string[] | no | Allowed conditions (new \| like_new \| good \| fair). |
| `brief.include` | string[] | no | Words a match should have ("waterproof", "leather"). |
| `brief.exclude` | string[] | no | Words to stay away from ("logo", "cropped"). |
| `brief.freeShipping` | boolean | no |  |
| `brief.anchors` | string[] | no | Liked listings (slugs): "more like these". |
| `brief.rejected` | string[] | no | Rejected listings (slugs): never again this session, and less like them. |
| `brief.photo` | boolean | no | The buyer sent a photo ("find me this"): search near it. The vector is on the session (photo_vec). |
| `brief.gift` | object | no | The brief is a gift: the card offers "send as a gift" (recipient's name and email). |
| `brief.gift.for` | string | no |  |
| `brief.gift.occasion` | string | no |  |
| `brief.parts` | string[] | no | Several things bought together ("a jacket and boots"): each is searched on its own (outfit.ts). |
| `brief.totalMax` | number | no | Dollars for ALL the parts together ("under $200 total"). |
| `brief.pending` | object | no | An action waiting on the buyer's "yes" (a return, a dispute, a cancel request) — orders.ts. |
| `brief.pending.kind` | string | yes |  |
| `brief.pending.purchaseId` | string | yes |  |
| `brief.pending.title` | string | yes |  |
| `brief.pending.reason` | string | yes |  |
| `brief.pending.note` | string | yes |  |
| `brief.pending.sellerHandle` | string | no |  |
| `brief.digest` | boolean | no | "Send me new picks every day" — sweep.ts posts new matches here once a day. |
| `brief.digestAt` | string | no | ISO time of the last daily picks / price-drop check (the sweep's claim). |
| `brief.dropsSeen` | object | no | slug -> the price (cents) a drop was last reported at, so one drop is told once. |
| `summary` | string | yes |  |
| `turnCount` | number | yes |  |
| `turns` | GetBuyerAgentSessionResponseTurns[] | yes |  |
| `turns.role` | string | yes |  |
| `turns.content` | string | yes |  |
| `turns.action` | object | no |  |
| `turns.createdAt` | string | yes |  |
| `turns.options` | object[] | yes |  |

```json
{
  "id": "string",
  "title": "string",
  "brief": {
    "want": "string",
    "category": "string",
    "brands": [
      "string"
    ],
    "avoidBrands": [
      "string"
    ],
    "minPrice": 0,
    "maxPrice": 0,
    "sizes": [
      "string"
    ],
    "colors": [
      "string"
    ],
    "conditions": [
      "string"
    ],
    "include": [
      "string"
    ],
    "exclude": [
      "string"
    ],
    "freeShipping": true,
    "anchors": [
      "string"
    ],
    "rejected": [
      "string"
    ],
    "photo": true,
    "gift": {
      "for": "string",
      "occasion": "string"
    },
    "parts": [
      "string"
    ],
    "totalMax": 0,
    "pending": {
      "kind": "return",
      "purchaseId": "string",
      "title": "string",
      "reason": "string",
      "note": "string",
      "sellerHandle": "string"
    },
    "digest": true,
    "digestAt": "string",
    "dropsSeen": {}
  },
  "summary": "string",
  "turnCount": 0,
  "turns": [
    {
      "role": "user",
      "content": "string",
      "action": {},
      "createdAt": "2024-01-01T00:00:00Z",
      "options": [
        {}
      ]
    }
  ]
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X GET "https://crossly.net/api/v1/buyer/agent/sessions/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/agent/sessions/{id}', {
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
    "https://crossly.net/api/v1/buyer/agent/sessions/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/agent/sessions/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/agent/sessions/{id}');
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

uri = URI('https://crossly.net/api/v1/buyer/agent/sessions/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/agent/sessions/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Delete a conversation.

**`DELETE https://crossly.net/api/v1/buyer/agent/sessions/{id}`** — Delete a conversation.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `ok` | boolean | yes |  |

```json
{
  "ok": true
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X DELETE "https://crossly.net/api/v1/buyer/agent/sessions/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/agent/sessions/{id}', {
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
    "https://crossly.net/api/v1/buyer/agent/sessions/{id}",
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
	req, _ := http.NewRequest("DELETE", "https://crossly.net/api/v1/buyer/agent/sessions/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/agent/sessions/{id}');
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

uri = URI('https://crossly.net/api/v1/buyer/agent/sessions/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/agent/sessions/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("DELETE", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Say something to the agent: what you want, a critique of the options ("cheaper", "more like #2"), or send a photo (imageBase64) to find things like it. Returns its reply and the new numbered options.

**`POST https://crossly.net/api/v1/buyer/agent/sessions/{id}/turns`** — Say something to the agent: what you want, a critique of the options ("cheaper", "more like #2"), or send a photo (imageBase64) to find things like it. Returns its reply and the new numbered options.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `reply` | string | yes |  |
| `options` | CreateBuyerAgentSessionTurnResponseOptions[] | yes |  |
| `options.n` | number | yes |  |
| `options.slug` | string | yes |  |
| `options.title` | string | yes |  |
| `options.priceCents` | number | yes |  |
| `options.salePriceCents` | number | no |  |
| `options.compareAtCents` | number | no |  |
| `options.thumbnail` | string | no |  |
| `options.brand` | string | no |  |
| `options.condition` | string | no |  |
| `options.size` | string | no |  |
| `options.sellerDisplayName` | string | no |  |
| `options.facts` | string[] | yes |  |
| `options.reason` | string | yes |  |
| `options.priceCheck` | object | no |  |
| `options.priceCheck.verdict` | string | yes |  |
| `options.priceCheck.medianCents` | number | yes |  |
| `options.priceCheck.lowCents` | number | yes |  |
| `options.priceCheck.highCents` | number | yes |  |
| `options.priceCheck.sales` | number | yes |  |
| `options.priceCheck.days` | number | yes |  |
| `options.model` | string | no | The world object it stands as, and the seller's public shop room (world-picks.ts). |
| `options.shopSlug` | string | no |  |
| `action` | object | no |  |
| `action.completeWith` | string | no |  |
| `action.ok` | boolean | yes |  |
| `action.message` | string | yes |  |
| `action.quote` | object | no |  |
| `action.quote.kind` | string | yes |  |
| `action.quote.slug` | string | yes |  |
| `action.quote.title` | string | yes |  |
| `action.quote.thumbnail` | string | no |  |
| `action.quote.totalCents` | number | yes | Buy: the quoted delivered total; offer: the amount offered. |
| `action.quote.itemsCents` | number | no |  |
| `action.quote.shippingCents` | number | no |  |
| `action.quote.taxCents` | number | no |  |
| `action.quote.cardLabel` | string | no | "Visa •••• 4242" — the saved card that will be charged. |
| `action.quote.paymentMethodId` | string | no |  |
| `action.quote.shipTo` | string | no | "Jane Doe, Austin TX" — where it ships. |
| `action.quote.checkoutPath` | string | no | No saved card / address: finish at the normal checkout instead. |
| `action.quote.bucksCents` | number | no | Crossly Bucks this purchase earns (base rate plus the buyer's boosts; card-paid cents only). |
| `action.quote.priceProtectionDays` | number | no | Price protection: a drop within this many days comes back as Bucks, automatically. |
| `action.quote.protectionPlans` | object[] | no | Optional protection plans the insurer offers for this item (pick one at confirm). |
| `action.quote.layaway` | object | no | Pay over time instead (layaway at the normal checkout): deposit + installments. |
| `action.quote.gift` | object | no | The brief is a gift: the card offers "send as a gift" (recipient's name and email). |
| `action.quote.suggested` | boolean | no | Offer: the amount was suggested from real sales, not typed by the buyer. |
| `action.quote.priceCheck` | object | no |  |
| `action.type` | string | yes |  |
| `action.option` | number | no |  |
| `action.amountDollars` | number | no |  |
| `brief` | object | no |  |
| `brief.want` | string | no | What the item is, in a few words: "chunky cream knit sweater". |
| `brief.category` | string | no |  |
| `brief.brands` | string[] | no |  |
| `brief.avoidBrands` | string[] | no |  |
| `brief.minPrice` | number | no | Dollars. |
| `brief.maxPrice` | number | no |  |
| `brief.sizes` | string[] | no |  |
| `brief.colors` | string[] | no |  |
| `brief.conditions` | string[] | no | Allowed conditions (new \| like_new \| good \| fair). |
| `brief.include` | string[] | no | Words a match should have ("waterproof", "leather"). |
| `brief.exclude` | string[] | no | Words to stay away from ("logo", "cropped"). |
| `brief.freeShipping` | boolean | no |  |
| `brief.anchors` | string[] | no | Liked listings (slugs): "more like these". |
| `brief.rejected` | string[] | no | Rejected listings (slugs): never again this session, and less like them. |
| `brief.photo` | boolean | no | The buyer sent a photo ("find me this"): search near it. The vector is on the session (photo_vec). |
| `brief.gift` | object | no | The brief is a gift: the card offers "send as a gift" (recipient's name and email). |
| `brief.gift.for` | string | no |  |
| `brief.gift.occasion` | string | no |  |
| `brief.parts` | string[] | no | Several things bought together ("a jacket and boots"): each is searched on its own (outfit.ts). |
| `brief.totalMax` | number | no | Dollars for ALL the parts together ("under $200 total"). |
| `brief.pending` | object | no | An action waiting on the buyer's "yes" (a return, a dispute, a cancel request) — orders.ts. |
| `brief.pending.kind` | string | yes |  |
| `brief.pending.purchaseId` | string | yes |  |
| `brief.pending.title` | string | yes |  |
| `brief.pending.reason` | string | yes |  |
| `brief.pending.note` | string | yes |  |
| `brief.pending.sellerHandle` | string | no |  |
| `brief.digest` | boolean | no | "Send me new picks every day" — sweep.ts posts new matches here once a day. |
| `brief.digestAt` | string | no | ISO time of the last daily picks / price-drop check (the sweep's claim). |
| `brief.dropsSeen` | object | no | slug -> the price (cents) a drop was last reported at, so one drop is told once. |
| `summary` | string | yes |  |

```json
{
  "reply": "string",
  "options": [
    {
      "n": 0,
      "slug": "string",
      "title": "string",
      "priceCents": 0,
      "salePriceCents": 0,
      "compareAtCents": 0,
      "thumbnail": "string",
      "brand": "string",
      "condition": "string",
      "size": "string",
      "sellerDisplayName": "string",
      "facts": [
        "string"
      ],
      "reason": "string",
      "priceCheck": {
        "verdict": "good",
        "medianCents": 0,
        "lowCents": 0,
        "highCents": 0,
        "sales": 0,
        "days": 0
      },
      "model": "string",
      "shopSlug": "string"
    }
  ],
  "action": {
    "completeWith": "string",
    "ok": true,
    "message": "string",
    "quote": {
      "kind": "offer",
      "slug": "string",
      "title": "string",
      "thumbnail": "string",
      "totalCents": 0,
      "itemsCents": 0,
      "shippingCents": 0,
      "taxCents": 0,
      "cardLabel": "string",
      "paymentMethodId": "string",
      "shipTo": "string",
      "checkoutPath": "string",
      "bucksCents": 0,
      "priceProtectionDays": 0,
      "protectionPlans": [
        {}
      ],
      "layaway": {
        "depositCents": 0,
        "installmentCents": 0,
        "installments": 0,
        "days": 0
      },
      "gift": {
        "for": "string",
        "occasion": "string"
      },
      "suggested": true,
      "priceCheck": {
        "verdict": "good",
        "medianCents": 0,
        "lowCents": 0,
        "highCents": 0,
        "sales": 0,
        "days": 0
      }
    },
    "type": "string",
    "option": 0,
    "amountDollars": 0
  },
  "brief": {
    "want": "string",
    "category": "string",
    "brands": [
      "string"
    ],
    "avoidBrands": [
      "string"
    ],
    "minPrice": 0,
    "maxPrice": 0,
    "sizes": [
      "string"
    ],
    "colors": [
      "string"
    ],
    "conditions": [
      "string"
    ],
    "include": [
      "string"
    ],
    "exclude": [
      "string"
    ],
    "freeShipping": true,
    "anchors": [
      "string"
    ],
    "rejected": [
      "string"
    ],
    "photo": true,
    "gift": {
      "for": "string",
      "occasion": "string"
    },
    "parts": [
      "string"
    ],
    "totalMax": 0,
    "pending": {
      "kind": "return",
      "purchaseId": "string",
      "title": "string",
      "reason": "string",
      "note": "string",
      "sellerHandle": "string"
    },
    "digest": true,
    "digestAt": "string",
    "dropsSeen": {}
  },
  "summary": "string"
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X POST "https://crossly.net/api/v1/buyer/agent/sessions/{id}/turns" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/agent/sessions/{id}/turns', {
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
    "https://crossly.net/api/v1/buyer/agent/sessions/{id}/turns",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/agent/sessions/{id}/turns", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/agent/sessions/{id}/turns');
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

uri = URI('https://crossly.net/api/v1/buyer/agent/sessions/{id}/turns')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/agent/sessions/{id}/turns"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Like or dislike an option; the next search leans toward likes and drops dislikes.

**`POST https://crossly.net/api/v1/buyer/agent/sessions/{id}/react`** — Like or dislike an option; the next search leans toward likes and drops dislikes.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `DELETE /v1/buyer/agent/sessions/{id}`.

```json
{
  "ok": true
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X POST "https://crossly.net/api/v1/buyer/agent/sessions/{id}/react" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/agent/sessions/{id}/react', {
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
    "https://crossly.net/api/v1/buyer/agent/sessions/{id}/react",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/agent/sessions/{id}/react", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/agent/sessions/{id}/react');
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

uri = URI('https://crossly.net/api/v1/buyer/agent/sessions/{id}/react')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/agent/sessions/{id}/react"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Act on an option: save, cart, alert, registry, price (real-sales check), offer (prepare / confirm), or buy (quote — complete with POST /api/v1/buyer/checkout). Needs the action’s own scope too.

**`POST https://crossly.net/api/v1/buyer/agent/sessions/{id}/act`** — Act on an option: save, cart, alert, registry, price (real-sales check), offer (prepare / confirm), or buy (quote — complete with POST /api/v1/buyer/checkout). Needs the action’s own scope too.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `quote` | object | no |  |
| `quote.kind` | string | yes |  |
| `quote.slug` | string | yes |  |
| `quote.title` | string | yes |  |
| `quote.thumbnail` | string | no |  |
| `quote.totalCents` | number | yes | Buy: the quoted delivered total; offer: the amount offered. |
| `quote.itemsCents` | number | no |  |
| `quote.shippingCents` | number | no |  |
| `quote.taxCents` | number | no |  |
| `quote.cardLabel` | string | no | "Visa •••• 4242" — the saved card that will be charged. |
| `quote.paymentMethodId` | string | no |  |
| `quote.shipTo` | string | no | "Jane Doe, Austin TX" — where it ships. |
| `quote.checkoutPath` | string | no | No saved card / address: finish at the normal checkout instead. |
| `quote.bucksCents` | number | no | Crossly Bucks this purchase earns (base rate plus the buyer's boosts; card-paid cents only). |
| `quote.priceProtectionDays` | number | no | Price protection: a drop within this many days comes back as Bucks, automatically. |
| `quote.protectionPlans` | CreateBuyerAgentSessionActResponseQuoteProtectionPlans[] | no | Optional protection plans the insurer offers for this item (pick one at confirm). |
| `quote.protectionPlans.planId` | string | yes |  |
| `quote.protectionPlans.title` | string | yes |  |
| `quote.protectionPlans.priceCents` | number | yes |  |
| `quote.protectionPlans.termMonths` | number | no |  |
| `quote.layaway` | object | no | Pay over time instead (layaway at the normal checkout): deposit + installments. |
| `quote.layaway.depositCents` | number | yes |  |
| `quote.layaway.installmentCents` | number | yes |  |
| `quote.layaway.installments` | number | yes |  |
| `quote.layaway.days` | number | yes |  |
| `quote.gift` | object | no | The brief is a gift: the card offers "send as a gift" (recipient's name and email). |
| `quote.gift.for` | string | no |  |
| `quote.gift.occasion` | string | no |  |
| `quote.suggested` | boolean | no | Offer: the amount was suggested from real sales, not typed by the buyer. |
| `quote.priceCheck` | object | no |  |
| `quote.priceCheck.verdict` | string | yes |  |
| `quote.priceCheck.medianCents` | number | yes |  |
| `quote.priceCheck.lowCents` | number | yes |  |
| `quote.priceCheck.highCents` | number | yes |  |
| `quote.priceCheck.sales` | number | yes |  |
| `quote.priceCheck.days` | number | yes |  |
| `completeWith` | string | no |  |
| `ok` | boolean | yes |  |
| `message` | string | yes |  |
| `card` | object | no |  |
| `card.kind` | string | yes |  |
| `card.slug` | string | yes |  |
| `card.title` | string | yes |  |
| `card.thumbnail` | string | no |  |
| `card.totalCents` | number | yes | Buy: the quoted delivered total; offer: the amount offered. |
| `card.itemsCents` | number | no |  |
| `card.shippingCents` | number | no |  |
| `card.taxCents` | number | no |  |
| `card.cardLabel` | string | no | "Visa •••• 4242" — the saved card that will be charged. |
| `card.paymentMethodId` | string | no |  |
| `card.shipTo` | string | no | "Jane Doe, Austin TX" — where it ships. |
| `card.checkoutPath` | string | no | No saved card / address: finish at the normal checkout instead. |
| `card.bucksCents` | number | no | Crossly Bucks this purchase earns (base rate plus the buyer's boosts; card-paid cents only). |
| `card.priceProtectionDays` | number | no | Price protection: a drop within this many days comes back as Bucks, automatically. |
| `card.protectionPlans` | CreateBuyerAgentSessionActResponseQuoteProtectionPlans[] | no | Optional protection plans the insurer offers for this item (pick one at confirm). |
| `card.protectionPlans.planId` | string | yes |  |
| `card.protectionPlans.title` | string | yes |  |
| `card.protectionPlans.priceCents` | number | yes |  |
| `card.protectionPlans.termMonths` | number | no |  |
| `card.layaway` | object | no | Pay over time instead (layaway at the normal checkout): deposit + installments. |
| `card.layaway.depositCents` | number | yes |  |
| `card.layaway.installmentCents` | number | yes |  |
| `card.layaway.installments` | number | yes |  |
| `card.layaway.days` | number | yes |  |
| `card.gift` | object | no | The brief is a gift: the card offers "send as a gift" (recipient's name and email). |
| `card.gift.for` | string | no |  |
| `card.gift.occasion` | string | no |  |
| `card.suggested` | boolean | no | Offer: the amount was suggested from real sales, not typed by the buyer. |
| `card.priceCheck` | object | no |  |
| `card.priceCheck.verdict` | string | yes |  |
| `card.priceCheck.medianCents` | number | yes |  |
| `card.priceCheck.lowCents` | number | yes |  |
| `card.priceCheck.highCents` | number | yes |  |
| `card.priceCheck.sales` | number | yes |  |
| `card.priceCheck.days` | number | yes |  |
| `payment` | object | no |  |
| `payment.status` | string | yes |  |
| `payment.clientSecret` | string | no |  |
| `payment.paymentIntentId` | string | no |  |
| `links` | CreateBuyerAgentSessionActResponseLinks[] | no | Buttons to shop pages (an order, the cart, a seller's shop) — paths inside /shop only. |
| `links.label` | string | yes |  |
| `links.href` | string | yes |  |
| `navigate` | object | no | "Take me to …": the page the client opens now. |
| `navigate.href` | string | yes |  |
| `navigate.label` | string | yes |  |

```json
{
  "quote": {
    "kind": "offer",
    "slug": "string",
    "title": "string",
    "thumbnail": "string",
    "totalCents": 0,
    "itemsCents": 0,
    "shippingCents": 0,
    "taxCents": 0,
    "cardLabel": "string",
    "paymentMethodId": "string",
    "shipTo": "string",
    "checkoutPath": "string",
    "bucksCents": 0,
    "priceProtectionDays": 0,
    "protectionPlans": [
      {
        "planId": "string",
        "title": "string",
        "priceCents": 0,
        "termMonths": 0
      }
    ],
    "layaway": {
      "depositCents": 0,
      "installmentCents": 0,
      "installments": 0,
      "days": 0
    },
    "gift": {
      "for": "string",
      "occasion": "string"
    },
    "suggested": true,
    "priceCheck": {
      "verdict": "good",
      "medianCents": 0,
      "lowCents": 0,
      "highCents": 0,
      "sales": 0,
      "days": 0
    }
  },
  "completeWith": "string",
  "ok": true,
  "message": "string",
  "card": {
    "kind": "offer",
    "slug": "string",
    "title": "string",
    "thumbnail": "string",
    "totalCents": 0,
    "itemsCents": 0,
    "shippingCents": 0,
    "taxCents": 0,
    "cardLabel": "string",
    "paymentMethodId": "string",
    "shipTo": "string",
    "checkoutPath": "string",
    "bucksCents": 0,
    "priceProtectionDays": 0,
    "protectionPlans": [
      {
        "planId": "string",
        "title": "string",
        "priceCents": 0,
        "termMonths": 0
      }
    ],
    "layaway": {
      "depositCents": 0,
      "installmentCents": 0,
      "installments": 0,
      "days": 0
    },
    "gift": {
      "for": "string",
      "occasion": "string"
    },
    "suggested": true,
    "priceCheck": {
      "verdict": "good",
      "medianCents": 0,
      "lowCents": 0,
      "highCents": 0,
      "sales": 0,
      "days": 0
    }
  },
  "payment": {
    "status": "string",
    "clientSecret": "string",
    "paymentIntentId": "string"
  },
  "links": [
    {
      "label": "string",
      "href": "string"
    }
  ],
  "navigate": {
    "href": "string",
    "label": "string"
  }
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X POST "https://crossly.net/api/v1/buyer/agent/sessions/{id}/act" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/agent/sessions/{id}/act', {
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
    "https://crossly.net/api/v1/buyer/agent/sessions/{id}/act",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/agent/sessions/{id}/act", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/agent/sessions/{id}/act');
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

uri = URI('https://crossly.net/api/v1/buyer/agent/sessions/{id}/act')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/agent/sessions/{id}/act"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-buyer-agent](https://crossly.net/shop/docs/ref-buyer-agent). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
