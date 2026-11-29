<!-- Synced from https://crossly.net/docs/ref-neighbourhoods.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Neighbourhoods

> Read this page on crossly.net: **[crossly.net/docs/ref-neighbourhoods](https://crossly.net/docs/ref-neighbourhoods)**, the always-current version.

## Every neighbourhood street (Sneaker Row, Card District, Vintage Alley, Vinyl Lane): open or "opening soon" (6 shops + open stalls, or a live street event), shops, stalls today, the next street event and its /c/<slug> URL.

**`GET https://crossly.net/api/v1/neighbourhoods`** — Every neighbourhood street (Sneaker Row, Card District, Vintage Alley, Vinyl Lane): open or "opening soon" (6 shops + open stalls, or a live street event), shops, stalls today, the next street event and its /c/<slug> URL.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListNeighbourhoodsItem[] | yes | The rows. |
| `data.slug` | string | yes |  |
| `data.name` | string | yes |  |
| `data.tagline` | string | yes |  |
| `data.who` | string | yes |  |
| `data.anchor` | object | yes |  |
| `data.anchor.kind` | string | yes |  |
| `data.anchor.label` | string | yes |  |
| `data.accent` | string | yes |  |
| `data.open` | boolean | yes | Open by the shared rule: NEIGHBOURHOOD_MIN_SHOPS businesses, or a street event on now. |
| `data.status` | string | yes | "Open - 7 shops" / "Opening soon - 2 of 6 shops". |
| `data.shops` | number | yes |  |
| `data.stallsToday` | number | yes |  |
| `data.openStalls` | number | yes |  |
| `data.minShops` | number | yes |  |
| `data.nextEvent` | object | no |  |
| `data.nextEvent.id` | string | yes |  |
| `data.nextEvent.title` | string | yes |  |
| `data.nextEvent.live` | boolean | yes |  |
| `data.nextEvent.endsAt` | string | yes |  |
| `data.nextEvent.kind` | string | yes |  |
| `data.nextEvent.startsAt` | string | yes |  |
| `data.url` | string | yes | Where it is on the web (`/c/<slug>`); the app opens crossly.net + this. |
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
      "slug": "sneaker-row",
      "name": "string",
      "tagline": "string",
      "who": "string",
      "anchor": {
        "kind": "string",
        "label": "string"
      },
      "accent": "string",
      "open": true,
      "status": "string",
      "shops": 0,
      "stallsToday": 0,
      "openStalls": 0,
      "minShops": 0,
      "nextEvent": {
        "id": "string",
        "title": "string",
        "live": true,
        "endsAt": "string",
        "kind": "night_market",
        "startsAt": "string"
      },
      "url": "string"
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
curl -X GET "https://crossly.net/api/v1/neighbourhoods" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/neighbourhoods', {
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
    "https://crossly.net/api/v1/neighbourhoods",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/neighbourhoods", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/neighbourhoods');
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

uri = URI('https://crossly.net/api/v1/neighbourhoods')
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
    .uri(URI.create("https://crossly.net/api/v1/neighbourhoods"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## One neighbourhood street by slug.

**`GET https://crossly.net/api/v1/neighbourhoods/{slug}`** — One neighbourhood street by slug.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.slug` | string | yes |  |
| `data.name` | string | yes |  |
| `data.tagline` | string | yes |  |
| `data.who` | string | yes |  |
| `data.anchor` | object | yes |  |
| `data.anchor.kind` | string | yes |  |
| `data.anchor.label` | string | yes |  |
| `data.accent` | string | yes |  |
| `data.open` | boolean | yes | Open by the shared rule: NEIGHBOURHOOD_MIN_SHOPS businesses, or a street event on now. |
| `data.status` | string | yes | "Open - 7 shops" / "Opening soon - 2 of 6 shops". |
| `data.shops` | number | yes |  |
| `data.stallsToday` | number | yes |  |
| `data.openStalls` | number | yes |  |
| `data.minShops` | number | yes |  |
| `data.nextEvent` | object | no |  |
| `data.nextEvent.id` | string | yes |  |
| `data.nextEvent.title` | string | yes |  |
| `data.nextEvent.live` | boolean | yes |  |
| `data.nextEvent.endsAt` | string | yes |  |
| `data.nextEvent.kind` | string | yes |  |
| `data.nextEvent.startsAt` | string | yes |  |
| `data.url` | string | yes | Where it is on the web (`/c/<slug>`); the app opens crossly.net + this. |

```json
{
  "data": {
    "slug": "sneaker-row",
    "name": "string",
    "tagline": "string",
    "who": "string",
    "anchor": {
      "kind": "string",
      "label": "string"
    },
    "accent": "string",
    "open": true,
    "status": "string",
    "shops": 0,
    "stallsToday": 0,
    "openStalls": 0,
    "minShops": 0,
    "nextEvent": {
      "id": "string",
      "title": "string",
      "live": true,
      "endsAt": "string",
      "kind": "night_market",
      "startsAt": "string"
    },
    "url": "string"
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
curl -X GET "https://crossly.net/api/v1/neighbourhoods/{slug}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/neighbourhoods/{slug}', {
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
    "https://crossly.net/api/v1/neighbourhoods/{slug}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/neighbourhoods/{slug}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/neighbourhoods/{slug}');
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

uri = URI('https://crossly.net/api/v1/neighbourhoods/{slug}')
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
    .uri(URI.create("https://crossly.net/api/v1/neighbourhoods/{slug}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-neighbourhoods](https://crossly.net/docs/ref-neighbourhoods). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
