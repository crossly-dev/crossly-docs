<!-- Synced from https://crossly.net/shop/docs/ref-buyer-catalog.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Buyer Catalog

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-buyer-catalog](https://crossly.net/shop/docs/ref-buyer-catalog)**, the always-current version.

## Search the Crossly catalogue.

**`GET https://crossly.net/api/v1/buyer/catalog/search`** — Search the Crossly catalogue.

Keyset-paginated. Pass the `nextCursor` you were given back as `cursor`; page 500 costs the same as page 1. Cursors are opaque — do not parse them. Responses carry an ETag: send it back as If-None-Match and an unchanged page answers 304, which is free. `sort=popular` is deliberately unavailable, because a cursor into a continuously-reordering list silently skips rows.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListBuyerCatalogSearchItem[] | yes | The rows. |
| `data.slug` | string | yes |  |
| `data.title` | string | yes |  |
| `data.priceCents` | number | yes |  |
| `data.compareAtCents` | number | no | MSRP above the ask, or null. Never fabricated from a stale value. |
| `data.currency` | string | yes |  |
| `data.condition` | string | no |  |
| `data.brand` | string | no |  |
| `data.categoryMain` | string | no |  |
| `data.categorySub` | string | no |  |
| `data.thumbnail` | string | no |  |
| `data.images` | string[] | yes |  |
| `data.sellerUsername` | string | no |  |
| `data.sellerDisplayName` | string | no |  |
| `data.quantityAvailable` | number | yes | Units a buyer can actually take right now. Reserved units are excluded. |
| `data.listedAt` | string | no |  |
| `data.url` | string | yes | Canonical buyer-facing URL, so a client never has to build one. |
| `data.aiMedia` | boolean | yes | The listing's media include AI-generated images/video (or the seller declared it). |
| `data.aiMediaDetected` | boolean | yes | The AI tag is there only because Crossly's detector flagged an image (0507). |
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
      "slug": "string",
      "title": "string",
      "priceCents": 0,
      "compareAtCents": 0,
      "currency": "string",
      "condition": "string",
      "brand": "string",
      "categoryMain": "string",
      "categorySub": "string",
      "thumbnail": "string",
      "images": [
        "string"
      ],
      "sellerUsername": "string",
      "sellerDisplayName": "string",
      "quantityAvailable": 0,
      "listedAt": "string",
      "url": "string",
      "aiMedia": true,
      "aiMediaDetected": true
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
curl -X GET "https://crossly.net/api/v1/buyer/catalog/search" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/catalog/search', {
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
    "https://crossly.net/api/v1/buyer/catalog/search",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/catalog/search", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/catalog/search');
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

uri = URI('https://crossly.net/api/v1/buyer/catalog/search')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/catalog/search"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## One listing, in full.

**`GET https://crossly.net/api/v1/buyer/catalog/listings/{slug}`** — One listing, in full.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `slug` | string | yes |  |
| `title` | string | yes |  |
| `description` | string | no |  |
| `descriptionBlocks` | object[] | yes |  |
| `priceCents` | number | yes |  |
| `compareAtCents` | number | no |  |
| `currency` | string | yes |  |
| `status` | string | yes |  |
| `available` | boolean | yes |  |
| `quantityAvailable` | number | yes |  |
| `condition` | string | no |  |
| `brand` | string | no |  |
| `size` | string | no |  |
| `color` | string[] | no |  |
| `categoryMain` | string | no |  |
| `categorySub` | string | no |  |
| `images` | string[] | yes |  |
| `sellerUsername` | string | no |  |
| `sellerDisplayName` | string | no |  |
| `listedAt` | string | no |  |

```json
{
  "slug": "string",
  "title": "string",
  "description": "string",
  "descriptionBlocks": [
    {}
  ],
  "priceCents": 0,
  "compareAtCents": 0,
  "currency": "string",
  "status": "string",
  "available": true,
  "quantityAvailable": 0,
  "condition": "string",
  "brand": "string",
  "size": "string",
  "color": [
    "string"
  ],
  "categoryMain": "string",
  "categorySub": "string",
  "images": [
    "string"
  ],
  "sellerUsername": "string",
  "sellerDisplayName": "string",
  "listedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/buyer/catalog/listings/{slug}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/catalog/listings/{slug}', {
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
    "https://crossly.net/api/v1/buyer/catalog/listings/{slug}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/catalog/listings/{slug}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/catalog/listings/{slug}');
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

uri = URI('https://crossly.net/api/v1/buyer/catalog/listings/{slug}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/catalog/listings/{slug}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Shipping services and prices to a destination.

**`GET https://crossly.net/api/v1/buyer/catalog/listings/{slug}/shipping`** — Shipping services and prices to a destination.

Lists every shipping service the seller offers to `country` (default: the seller’s own country) with its price for `quantity` units and its delivery window in business days (handling included). `zip` is required for a domestic quote; `state` is optional. `shipsToCountry: false` means the seller does not ship there (`noShipMessage` says why); `partial: true` means a ZIP or postcode could change the answer. Pass a service `id` as `shippingServiceId` to POST /api/v1/buyer/checkout, or in `shippingServiceBySeller` to POST /api/v1/buyer/cart/quote. A seller on "buyer pays: calculated" prices each allowed carrier service from the live label rate for this parcel plus their handling fee (rates cached 15 minutes): those services carry `carrier` and `carrierService`, and `calculatedAtCheckout: true` means a ZIP is needed first.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `zip` | query | string | no |  |
| `state` | query | string | no |  |
| `country` | query | string | no |  |
| `quantity` | query | integer | no |  |
| `slug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cents` | number | no |  |
| `kind` | string | no |  |
| `quantity` | number | yes |  |
| `carrier` | string | no |  |
| `service` | string | no |  |
| `cached` | boolean | yes |  |
| `freeShippingThresholdCents` | number | no |  |
| `destinationCountry` | string | no |  |
| `shipsToCountry` | boolean | yes |  |
| `noShipReason` | string | no |  |
| `noShipMessage` | string | no | Why it doesn't ship here, as the buyer should read it; null when it does. |
| `rule` | object | no | The seller's ship-to rule that decided a refusal; null when none did. |
| `partial` | boolean | yes | True when a fuller address (ZIP / postcode) could change the answer. |
| `services` | GetBuyerCatalogListingShippingResponseServices[] | yes |  |
| `services.id` | string | yes |  |
| `services.name` | string | yes |  |
| `services.cents` | number | yes |  |
| `services.scope` | string | yes |  |
| `services.costType` | string | yes |  |
| `services.minDays` | number | no |  |
| `services.maxDays` | number | no |  |
| `services.carrier` | string | no | Buyer pays: calculated: the carrier and service token the label is bought with, and the handling fee inside `cents`. |
| `services.carrierService` | string | no |  |
| `services.handlingFeeCents` | number | no |  |
| `defaultServiceId` | string | no |  |
| `calculatedAtCheckout` | boolean | no | Buyer pays: calculated: no live label rate for this destination yet (give a ZIP); `cents` is null. |
| `international` | object | yes |  |
| `international.offered` | boolean | yes |  |
| `international.excludes` | string[] | yes |  |
| `international.importChargesNote` | boolean | yes |  |
| `importChargesNote` | boolean | yes |  |

```json
{
  "cents": 0,
  "kind": "string",
  "quantity": 0,
  "carrier": "string",
  "service": "string",
  "cached": true,
  "freeShippingThresholdCents": 0,
  "destinationCountry": "string",
  "shipsToCountry": true,
  "noShipReason": "string",
  "noShipMessage": "string",
  "rule": {},
  "partial": true,
  "services": [
    {
      "id": "string",
      "name": "string",
      "cents": 0,
      "scope": "string",
      "costType": "string",
      "minDays": 0,
      "maxDays": 0,
      "carrier": "string",
      "carrierService": "string",
      "handlingFeeCents": 0
    }
  ],
  "defaultServiceId": "string",
  "calculatedAtCheckout": true,
  "international": {
    "offered": true,
    "excludes": [
      "string"
    ],
    "importChargesNote": true
  },
  "importChargesNote": true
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
curl -X GET "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/shipping" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/catalog/listings/{slug}/shipping', {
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
    "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/shipping",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/shipping", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/catalog/listings/{slug}/shipping');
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

uri = URI('https://crossly.net/api/v1/buyer/catalog/listings/{slug}/shipping')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/catalog/listings/{slug}/shipping"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Is it still buyable, and at what price.

**`GET https://crossly.net/api/v1/buyer/catalog/listings/{slug}/availability`** — Is it still buyable, and at what price.

The cheapest endpoint here, and the one to poll if you are going to poll — a single indexed row, no joins beyond stock, and an ETag so an unchanged answer is a 304. If you want to be TOLD instead of asking, create a monitor.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `slug` | string | yes |  |
| `available` | boolean | yes |  |
| `quantityAvailable` | number | yes |  |
| `priceCents` | number | yes |  |
| `currency` | string | yes |  |
| `status` | string | yes |  |

```json
{
  "slug": "string",
  "available": true,
  "quantityAvailable": 0,
  "priceCents": 0,
  "currency": "string",
  "status": "string"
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
curl -X GET "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/availability" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/catalog/listings/{slug}/availability', {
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
    "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/availability",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/availability", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/catalog/listings/{slug}/availability');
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

uri = URI('https://crossly.net/api/v1/buyer/catalog/listings/{slug}/availability')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/catalog/listings/{slug}/availability"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Brands, categories and conditions that currently have stock.

**`GET https://crossly.net/api/v1/buyer/catalog/facets`** — Brands, categories and conditions that currently have stock.

The vocabulary the search filters accept. Counts are live, so a filter built from this will never return an empty page for a value that has since sold out.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `brands` | ValueCount[] | yes |  |
| `brands.value` | string | no |  |
| `brands.count` | number | yes |  |
| `conditions` | ValueCount[] | yes |  |
| `conditions.value` | string | no |  |
| `conditions.count` | number | yes |  |
| `categories` | ValueCount[] | yes |  |
| `categories.value` | string | no |  |
| `categories.count` | number | yes |  |

```json
{
  "brands": [
    {
      "value": "string",
      "count": 0
    }
  ],
  "conditions": [
    {
      "value": "string",
      "count": 0
    }
  ],
  "categories": [
    {
      "value": "string",
      "count": 0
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
curl -X GET "https://crossly.net/api/v1/buyer/catalog/facets" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/catalog/facets', {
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
    "https://crossly.net/api/v1/buyer/catalog/facets",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/catalog/facets", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/catalog/facets');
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

uri = URI('https://crossly.net/api/v1/buyer/catalog/facets')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/catalog/facets"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Display-only exchange rates (units per 1 USD).

**`GET https://crossly.net/api/v1/buyer/catalog/fx`** — Display-only exchange rates (units per 1 USD).

ECB daily reference rates rebased to US dollars: `rates.EUR = 0.92` means $1 ≈ €0.92. `asOf` is the ECB publication date (null until the first refresh). For showing an approximate price only — every Crossly price and charge is in USD, and the card issuer sets the final exchange rate.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `base` | string | yes |  |
| `asOf` | string | no | ECB publication date (YYYY-MM-DD) of the newest row, null when the table is empty. |
| `rates` | object | yes | Units of currency per 1 USD, upper-case keys; USD itself is omitted. |

```json
{
  "base": "string",
  "asOf": "string",
  "rates": {}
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
curl -X GET "https://crossly.net/api/v1/buyer/catalog/fx" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/catalog/fx', {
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
    "https://crossly.net/api/v1/buyer/catalog/fx",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/catalog/fx", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/catalog/fx');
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

uri = URI('https://crossly.net/api/v1/buyer/catalog/fx')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/catalog/fx"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Import duties, taxes and fees to a country (landed cost).

**`GET https://crossly.net/api/v1/buyer/listings/{slug}/landed-cost`** — Import duties, taxes and fees to a country (landed cost).

Quotes the import duties, import taxes and fees for this listing shipped to `country` (ISO 3166-1 alpha-2), using the cheapest shipping service the seller offers there. `status: included` means checkout charges them now and the parcel ships DDP — no bill at the door; `unavailable` means it ships DDU and `notice` says the carrier or customs may charge on delivery; `none` means the parcel does not cross a border. Amounts are US-dollar cents. Answers 503 with `missingEnv` when landed-cost quoting is not configured on this deployment.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `country` | query | string | yes |  |
| `postalCode` | query | string | no |  |
| `quantity` | query | integer | no |  |
| `slug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `slug` | string | yes |  |
| `destinationCountry` | string | yes |  |
| `postalCode` | string | no |  |
| `quantity` | number | yes |  |
| `currency` | string | yes |  |
| `shipsToCountry` | boolean | yes | False when the seller does not ship to the country (every amount is then 0). |
| `shippingCents` | number | no | The default (cheapest) shipping service's price, in cents. |
| `status` | string | yes | included: quoted and charged at checkout (DDP). unavailable: crosses a border, no quote (DDU). none: domestic. |
| `incoterm` | string | no |  |
| `dutiesCents` | number | yes |  |
| `taxesCents` | number | yes |  |
| `feesCents` | number | yes |  |
| `totalCents` | number | yes | duties + taxes + fees, in cents. |
| `notice` | string | no |  |

```json
{
  "slug": "string",
  "destinationCountry": "string",
  "postalCode": "string",
  "quantity": 0,
  "currency": "string",
  "shipsToCountry": true,
  "shippingCents": 0,
  "status": "none",
  "incoterm": "DDP",
  "dutiesCents": 0,
  "taxesCents": 0,
  "feesCents": 0,
  "totalCents": 0,
  "notice": "string"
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
curl -X GET "https://crossly.net/api/v1/buyer/listings/{slug}/landed-cost?country=<country>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/listings/{slug}/landed-cost?country=<country>', {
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
    "https://crossly.net/api/v1/buyer/listings/{slug}/landed-cost?country=<country>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/listings/{slug}/landed-cost?country=<country>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/listings/{slug}/landed-cost?country=<country>');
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

uri = URI('https://crossly.net/api/v1/buyer/listings/{slug}/landed-cost?country=<country>')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/listings/{slug}/landed-cost?country=<country>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Cheapest source for an item — Crossly first, then other retailers.

**`GET https://crossly.net/api/v1/buyer/anywhere`** — Cheapest source for an item — Crossly first, then other retailers.

Answers with a VERDICT, not a list: crossly_best, offsite_cheaper, offsite_only or no_match. Offsite offers come from licensed affiliate product feeds, are ranked CHEAPEST-FIRST — commission only ever breaks a sub-$1 tie — and only appear when they beat the price you passed in. `shippingUnknown: true` means a compared price omitted postage, so present the result as "before postage" rather than as a delivered total. Crossly wins ties within $1; beyond that the honest answer wins.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `verdict` | string | yes |  |
| `recommended` | string | no |  |
| `savingCents` | number | no |  |
| `shippingUnknown` | boolean | yes |  |
| `crossly` | object | no |  |
| `crossly.slug` | string | yes |  |
| `crossly.title` | string | yes |  |
| `crossly.priceCents` | number | yes |  |
| `crossly.currency` | string | yes |  |
| `crossly.condition` | string | no |  |
| `crossly.imageUrl` | string | no |  |
| `crossly.url` | string | yes |  |
| `offsite` | object | no |  |
| `offsite.storeId` | string | yes |  |
| `offsite.host` | string | yes | The retailer's hostname, e.g. `rei.com`. |
| `offsite.storeName` | string | yes |  |
| `offsite.title` | string | yes |  |
| `offsite.priceCents` | number | yes |  |
| `offsite.shippingCents` | number | no | Null = UNKNOWN, never free. |
| `offsite.currency` | string | yes |  |
| `offsite.condition` | string | no |  |
| `offsite.url` | string | yes |  |
| `offsite.imageUrl` | string | no |  |
| `offsite.buyerCashbackCents` | number | yes | What the buyer gets back, in cents, if they buy through us. Shown because a cashback figure the buyer cannot see is a figure they have no reason to believe. Derived from the store's rate, never stored per offer — rates change and a copied one goes stale silently. |
| `offsite.deliveredCents` | number | yes | Item + shipping when known; item alone otherwise. See `shippingUnknown`. |
| `offsite.shippingUnknown` | boolean | yes |  |
| `alternates` | CreateBuyerLockonConfirmResponseAlternates[] | yes |  |
| `alternates.storeId` | string | yes |  |
| `alternates.host` | string | yes | The retailer's hostname, e.g. `rei.com`. |
| `alternates.storeName` | string | yes |  |
| `alternates.title` | string | yes |  |
| `alternates.priceCents` | number | yes |  |
| `alternates.shippingCents` | number | no | Null = UNKNOWN, never free. |
| `alternates.currency` | string | yes |  |
| `alternates.condition` | string | no |  |
| `alternates.url` | string | yes |  |
| `alternates.imageUrl` | string | no |  |
| `alternates.buyerCashbackCents` | number | yes | What the buyer gets back, in cents, if they buy through us. Shown because a cashback figure the buyer cannot see is a figure they have no reason to believe. Derived from the store's rate, never stored per offer — rates change and a copied one goes stale silently. |
| `alternates.deliveredCents` | number | yes | Item + shipping when known; item alone otherwise. See `shippingUnknown`. |
| `alternates.shippingUnknown` | boolean | yes |  |

```json
{
  "verdict": "crossly_best",
  "recommended": "crossly",
  "savingCents": 0,
  "shippingUnknown": true,
  "crossly": {
    "slug": "string",
    "title": "string",
    "priceCents": 0,
    "currency": "string",
    "condition": "string",
    "imageUrl": "string",
    "url": "string"
  },
  "offsite": {
    "storeId": "string",
    "host": "string",
    "storeName": "string",
    "title": "string",
    "priceCents": 0,
    "shippingCents": 0,
    "currency": "string",
    "condition": "string",
    "url": "string",
    "imageUrl": "string",
    "buyerCashbackCents": 0,
    "deliveredCents": 0,
    "shippingUnknown": true
  },
  "alternates": [
    {
      "storeId": "string",
      "host": "string",
      "storeName": "string",
      "title": "string",
      "priceCents": 0,
      "shippingCents": 0,
      "currency": "string",
      "condition": "string",
      "url": "string",
      "imageUrl": "string",
      "buyerCashbackCents": 0,
      "deliveredCents": 0,
      "shippingUnknown": true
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
curl -X GET "https://crossly.net/api/v1/buyer/anywhere" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/anywhere', {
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
    "https://crossly.net/api/v1/buyer/anywhere",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/anywhere", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/anywhere');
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

uri = URI('https://crossly.net/api/v1/buyer/anywhere')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/anywhere"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Browse the way the shop does — buying format, returns, size, color, sold items, Best Match.

**`GET https://crossly.net/api/v1/buyer/catalog/browse`** — Browse the way the shop does — buying format, returns, size, color, sold items, Best Match.

Page-numbered and capped at 50 pages of up to 60, like the storefront. For walking the whole catalogue use /v1/buyer/catalog/search, which pages by cursor. Prices are integer CENTS (`minPriceCents=2500` is $25.00). `sold=true` returns recent sales of matching listings (last 90 days) with `soldPriceCents` and `soldAt`, instead of live stock.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `q` | query | string | no | Free text; every word must appear in the title or brand. |
| `format` | query | string | no | auction, buy_it_now, or offers (accepts offers). |
| `returns` | query | string | no | true = only listings that accept returns. |
| `sold` | query | string | no | true = recent sales instead of live listings. |
| `size` | query | string | no | Exact size, case-insensitive (M does not match XL). |
| `color` | query | string | no | Exact colour, case-insensitive. |
| `shipsTo` | query | string | no | ISO 3166-1 alpha-2 destination (e.g. GB): only listings whose seller ships there, decided as checkout decides it (the listing's shipping policy and its own restricted countries). An embargoed destination matches nothing. Omitted, or `any`, means no destination filter — the storefront grid defaults to the buyer's country, this endpoint does not. |
| `sort` | query | string | no | Default best_match with q, newest without. |
| `minPriceCents` | query | integer | no | Lowest price, in cents. |
| `maxPriceCents` | query | integer | no | Highest price, in cents. |
| `page` | query | integer | no | 1-indexed page. |
| `limit` | query | integer | no | Rows per page. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListBuyerCatalogBrowseItem[] | yes | The rows. |
| `data.slug` | string | yes |  |
| `data.title` | string | yes |  |
| `data.priceCents` | number | yes |  |
| `data.compareAtCents` | number | no | MSRP / "was" price for the strike-through. Null when there is no real markdown — a fabricated compare-at is worse than none. |
| `data.thumbnail` | string | no |  |
| `data.sellerDisplayName` | string | no |  |
| `data.sellerAvatarUrl` | string | no | Shop logo. Null is normal — the tile draws a generated fallback. |
| `data.sellerHandle` | string | no | Storefront handle, so a tile can link to the shop. |
| `data.brand` | string | no |  |
| `data.condition` | string | no |  |
| `data.promoted` | boolean | yes |  |
| `data.viewCount` | number | yes |  |
| `data.watcherCount` | number | yes |  |
| `data.soldCount` | number | yes |  |
| `data.salePriceCents` | number | no | The seller's running sale, applied: what checkout will charge. Null when none. |
| `data.saleEndsAt` | string | no | When that sale ends — the tile's countdown. |
| `data.aiMedia` | boolean | yes | The listing's photos/video include AI-generated media (or the seller declared it) — the tile's AI tag. |
| `data.aiMediaDetected` | boolean | yes | The AI tag is there only because Crossly's detector flagged an image (0507). |
| `data.shipsFromCountry` | string | yes | ISO alpha-2 the seller ships from (storefront ship-from, default US) — the tile's "Ships from {country}" chip when it isn't the buyer's. |
| `data.soldAt` | string | no | ISO timestamp of the sale. |
| `data.soldPriceCents` | number | no | Per-unit item price the buyer paid. Also in `priceCents`, so a plain product tile shows the sold price. |
| `data.soldQuantity` | number | no | Units in this sale. |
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
      "slug": "string",
      "title": "string",
      "priceCents": 0,
      "compareAtCents": 0,
      "thumbnail": "string",
      "sellerDisplayName": "string",
      "sellerAvatarUrl": "string",
      "sellerHandle": "string",
      "brand": "string",
      "condition": "string",
      "promoted": true,
      "viewCount": 0,
      "watcherCount": 0,
      "soldCount": 0,
      "salePriceCents": 0,
      "saleEndsAt": "string",
      "aiMedia": true,
      "aiMediaDetected": true,
      "shipsFromCountry": "string",
      "soldAt": "string",
      "soldPriceCents": 0,
      "soldQuantity": 0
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
curl -X GET "https://crossly.net/api/v1/buyer/catalog/browse" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/catalog/browse', {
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
    "https://crossly.net/api/v1/buyer/catalog/browse",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/catalog/browse", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/catalog/browse');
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

uri = URI('https://crossly.net/api/v1/buyer/catalog/browse')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/catalog/browse"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Find a seller by shop handle or shop name.

**`GET https://crossly.net/api/v1/buyer/catalog/sellers`** — Find a seller by shop handle or shop name.

Only shops that have listed on Crossly. Exact matches first, then prefix, then by live listing count.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `q` | query | string | yes | At least two characters of a handle or shop name. |
| `limit` | query | integer | no | How many shops to return. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListBuyerCatalogSellersItem[] | yes | The rows. |
| `data.username` | string | yes |  |
| `data.displayName` | string | yes |  |
| `data.isVerified` | boolean | yes |  |
| `data.activeListings` | number | yes |  |
| `data.totalItemsSold` | number | yes |  |
| `data.avatarUrl` | string | no |  |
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
      "username": "string",
      "displayName": "string",
      "isVerified": true,
      "activeListings": 0,
      "totalItemsSold": 0,
      "avatarUrl": "string"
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
curl -X GET "https://crossly.net/api/v1/buyer/catalog/sellers?q=<q>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/catalog/sellers?q=<q>', {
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
    "https://crossly.net/api/v1/buyer/catalog/sellers?q=<q>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/catalog/sellers?q=<q>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/catalog/sellers?q=<q>');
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

uri = URI('https://crossly.net/api/v1/buyer/catalog/sellers?q=<q>')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/catalog/sellers?q=<q>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## What THIS listing has sold for, newest first (last 50), with the median.

**`GET https://crossly.net/api/v1/buyer/catalog/listings/{slug}/sold-history`** — What THIS listing has sold for, newest first (last 50), with the median.

This listing only — never "similar items", which would mean matching other listings by resemblance. Prices are per unit, in cents, excluding shipping and tax.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes | The listing slug. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListBuyerCatalogListingSoldHistoryItem[] | yes | The rows. |
| `data.priceCents` | number | yes | Per-unit item price the buyer paid, in cents — excludes shipping and tax. |
| `data.quantity` | number | yes |  |
| `data.soldAt` | string | yes |  |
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
      "priceCents": 0,
      "quantity": 0,
      "soldAt": "string"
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
curl -X GET "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/sold-history" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/catalog/listings/{slug}/sold-history', {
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
    "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/sold-history",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/sold-history", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/catalog/listings/{slug}/sold-history');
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

uri = URI('https://crossly.net/api/v1/buyer/catalog/listings/{slug}/sold-history')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/catalog/listings/{slug}/sold-history"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Identify a physical item and find the cheapest place to buy it.

**`POST https://crossly.net/api/v1/buyer/scan`** — Identify a physical item and find the cheapest place to buy it.

Send a barcode identifier OR a photo. A BARCODE establishes identity, so the response carries a full price verdict across Crossly and other retailers. A PHOTO establishes resemblance only: you get visual matches from the Crossly catalogue, and a price verdict ONLY if the matched listing carries a real identifier. When it does not, `comparable` is false and there is no verdict — a price comparison built on a visual guess is a claim about a different product. Most second-hand items have no identifier by nature, so this is expected rather than a failure.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `verdict` | string | yes |  |
| `recommended` | string | no |  |
| `crossly` | object | no |  |
| `crossly.slug` | string | yes |  |
| `crossly.title` | string | yes |  |
| `crossly.priceCents` | number | yes |  |
| `crossly.currency` | string | yes |  |
| `crossly.condition` | string | no |  |
| `crossly.imageUrl` | string | no |  |
| `crossly.url` | string | yes |  |
| `offsite` | object | no |  |
| `offsite.storeId` | string | yes |  |
| `offsite.host` | string | yes | The retailer's hostname, e.g. `rei.com`. |
| `offsite.storeName` | string | yes |  |
| `offsite.title` | string | yes |  |
| `offsite.priceCents` | number | yes |  |
| `offsite.shippingCents` | number | no | Null = UNKNOWN, never free. |
| `offsite.currency` | string | yes |  |
| `offsite.condition` | string | no |  |
| `offsite.url` | string | yes |  |
| `offsite.imageUrl` | string | no |  |
| `offsite.buyerCashbackCents` | number | yes | What the buyer gets back, in cents, if they buy through us. Shown because a cashback figure the buyer cannot see is a figure they have no reason to believe. Derived from the store's rate, never stored per offer — rates change and a copied one goes stale silently. |
| `offsite.deliveredCents` | number | yes | Item + shipping when known; item alone otherwise. See `shippingUnknown`. |
| `offsite.shippingUnknown` | boolean | yes |  |
| `alternates` | CreateBuyerLockonConfirmResponseAlternates[] | yes |  |
| `alternates.storeId` | string | yes |  |
| `alternates.host` | string | yes | The retailer's hostname, e.g. `rei.com`. |
| `alternates.storeName` | string | yes |  |
| `alternates.title` | string | yes |  |
| `alternates.priceCents` | number | yes |  |
| `alternates.shippingCents` | number | no | Null = UNKNOWN, never free. |
| `alternates.currency` | string | yes |  |
| `alternates.condition` | string | no |  |
| `alternates.url` | string | yes |  |
| `alternates.imageUrl` | string | no |  |
| `alternates.buyerCashbackCents` | number | yes | What the buyer gets back, in cents, if they buy through us. Shown because a cashback figure the buyer cannot see is a figure they have no reason to believe. Derived from the store's rate, never stored per offer — rates change and a copied one goes stale silently. |
| `alternates.deliveredCents` | number | yes | Item + shipping when known; item alone otherwise. See `shippingUnknown`. |
| `alternates.shippingUnknown` | boolean | yes |  |
| `savingCents` | number | no |  |
| `shippingUnknown` | boolean | yes |  |
| `coupon` | object | no | A code worth trying at the recommended retailer, with the cashback already on `offsite.buyerCashbackCents`. `hud.coupon.measured` says whether the saving figure rests on real outcomes. Render the two differently: an unmeasured code is worth offering and its saving is not a number we have. |
| `coupon.code` | string | yes |  |
| `coupon.title` | string | no |  |
| `coupon.estimatedSavingCents` | number | no | Median MEASURED saving across recent successes, in cents. Null when the code has never been measured — shown as "code available" rather than as a number, because an invented figure is the one thing that turns a helpful overlay into a liar. |
| `coupon.minSpendCents` | number | no |  |
| `coupon.recentSuccesses` | number | yes | So a claim is checkable rather than asserted. |
| `coupon.recentAttempts` | number | yes |  |
| `matchMethod` | string | yes |  |
| `comparable` | boolean | yes |  |
| `confidence` | number | yes |  |
| `identifier` | object | yes |  |
| `identifier.ns` | string | yes |  |
| `identifier.value` | string | yes |  |
| `visualMatches` | object[] | yes |  |

```json
{
  "verdict": "crossly_best",
  "recommended": "crossly",
  "crossly": {
    "slug": "string",
    "title": "string",
    "priceCents": 0,
    "currency": "string",
    "condition": "string",
    "imageUrl": "string",
    "url": "string"
  },
  "offsite": {
    "storeId": "string",
    "host": "string",
    "storeName": "string",
    "title": "string",
    "priceCents": 0,
    "shippingCents": 0,
    "currency": "string",
    "condition": "string",
    "url": "string",
    "imageUrl": "string",
    "buyerCashbackCents": 0,
    "deliveredCents": 0,
    "shippingUnknown": true
  },
  "alternates": [
    {
      "storeId": "string",
      "host": "string",
      "storeName": "string",
      "title": "string",
      "priceCents": 0,
      "shippingCents": 0,
      "currency": "string",
      "condition": "string",
      "url": "string",
      "imageUrl": "string",
      "buyerCashbackCents": 0,
      "deliveredCents": 0,
      "shippingUnknown": true
    }
  ],
  "savingCents": 0,
  "shippingUnknown": true,
  "coupon": {
    "code": "string",
    "title": "string",
    "estimatedSavingCents": 0,
    "minSpendCents": 0,
    "recentSuccesses": 0,
    "recentAttempts": 0
  },
  "matchMethod": "string",
  "comparable": true,
  "confidence": 0,
  "identifier": {
    "ns": "gtin",
    "value": "string"
  },
  "visualMatches": [
    {}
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
curl -X POST "https://crossly.net/api/v1/buyer/scan" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/scan', {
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
    "https://crossly.net/api/v1/buyer/scan",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/scan", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/scan');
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

uri = URI('https://crossly.net/api/v1/buyer/scan')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/scan"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Your scanning trips, newest first.

**`GET https://crossly.net/api/v1/buyer/scan/sessions`** — Your scanning trips, newest first.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListBuyerScanSessionsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.device` | string | yes |  |
| `data.label` | string | no |  |
| `data.startedAt` | string | yes |  |
| `data.endedAt` | string | no |  |
| `data.captureCount` | number | yes |  |
| `data.live` | boolean | yes |  |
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
      "device": "string",
      "label": "string",
      "startedAt": "string",
      "endedAt": "string",
      "captureCount": 0,
      "live": true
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
curl -X GET "https://crossly.net/api/v1/buyer/scan/sessions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/scan/sessions', {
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
    "https://crossly.net/api/v1/buyer/scan/sessions",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/scan/sessions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/scan/sessions');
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

uri = URI('https://crossly.net/api/v1/buyer/scan/sessions')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/scan/sessions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Open a Live Shop session.

**`POST https://crossly.net/api/v1/buyer/scan/sessions`** — Open a Live Shop session.

Call this when the glasses connect, then pass the returned id as `sessionId` on each scan. Opening a session CLOSES any other live one — a person is in one shop at a time, and two live sessions split a trip across both.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `device` | string | yes |  |
| `label` | string | no |  |
| `startedAt` | string | yes |  |
| `captureCount` | number | yes |  |

```json
{
  "id": "string",
  "device": "string",
  "label": "string",
  "startedAt": "string",
  "captureCount": 0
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
curl -X POST "https://crossly.net/api/v1/buyer/scan/sessions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/scan/sessions', {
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
    "https://crossly.net/api/v1/buyer/scan/sessions",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/scan/sessions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/scan/sessions');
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

uri = URI('https://crossly.net/api/v1/buyer/scan/sessions')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/scan/sessions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Close a Live Shop session.

**`POST https://crossly.net/api/v1/buyer/scan/sessions/{id}/end`** — Close a Live Shop session.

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
| `device` | string | yes |  |
| `label` | string | no |  |
| `startedAt` | string | yes |  |
| `endedAt` | string | no |  |
| `captureCount` | number | yes |  |

```json
{
  "id": "string",
  "device": "string",
  "label": "string",
  "startedAt": "string",
  "endedAt": "string",
  "captureCount": 0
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
curl -X POST "https://crossly.net/api/v1/buyer/scan/sessions/{id}/end" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/scan/sessions/{id}/end', {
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
    "https://crossly.net/api/v1/buyer/scan/sessions/{id}/end",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/scan/sessions/{id}/end", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/scan/sessions/{id}/end');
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

uri = URI('https://crossly.net/api/v1/buyer/scan/sessions/{id}/end')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/scan/sessions/{id}/end"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## One trip and everything it found.

**`GET https://crossly.net/api/v1/buyer/scan/sessions/{id}`** — One trip and everything it found.

Verdicts are returned EXACTLY as they were given at the time, not re-priced. A history screen that silently refreshes old prices shows a saving that was never actually on offer.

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
| `device` | string | yes |  |
| `label` | string | no |  |
| `startedAt` | string | yes |  |
| `endedAt` | string | no |  |
| `live` | boolean | yes |  |
| `captureCount` | number | yes |  |
| `savedCents` | number | yes | Sum of measured savings. Unmeasured captures contribute 0, not null. |
| `captures` | GetBuyerScanSessionResponseCaptures[] | yes |  |
| `captures.id` | string | yes |  |
| `captures.matchMethod` | string | yes |  |
| `captures.identifier` | object | no |  |
| `captures.identifier.ns` | string | yes |  |
| `captures.identifier.value` | string | yes |  |
| `captures.verdict` | string | yes |  |
| `captures.displayLine` | string | no |  |
| `captures.savingCents` | number | no |  |
| `captures.createdAt` | string | yes |  |

```json
{
  "id": "string",
  "device": "string",
  "label": "string",
  "startedAt": "string",
  "endedAt": "string",
  "live": true,
  "captureCount": 0,
  "savedCents": 0,
  "captures": [
    {
      "id": "string",
      "matchMethod": "string",
      "identifier": {
        "ns": "string",
        "value": "string"
      },
      "verdict": "string",
      "displayLine": "string",
      "savingCents": 0,
      "createdAt": "string"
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
curl -X GET "https://crossly.net/api/v1/buyer/scan/sessions/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/scan/sessions/{id}', {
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
    "https://crossly.net/api/v1/buyer/scan/sessions/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/scan/sessions/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/scan/sessions/{id}');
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

uri = URI('https://crossly.net/api/v1/buyer/scan/sessions/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/scan/sessions/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Identify a held object and return a HUD-ready answer.

**`POST https://crossly.net/api/v1/buyer/identify`** — Identify a held object and return a HUD-ready answer.

The gesture endpoint for Live Shop. Runs a cost ladder: a decoded BARCODE resolves in ~50ms for nothing; failing that, self-hosted CLIP matches the catalogue; failing that, a vision model names it (the only rung that costs anything, capped per buyer per day). `hud` is pre-formatted for a 600×600 lens — one headline, one subline, up to three fact chips and exactly ONE action, because a pinch cannot choose between buttons. A vision label is WORDS, never an identity: it names the thing so the buyer can search, and never drives a price comparison.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `tier` | string | yes |  |
| `confidence` | number | yes |  |
| `identifier` | object | no |  |
| `identifier.ns` | string | yes |  |
| `identifier.value` | string | yes |  |
| `visionLabel` | string | no |  |
| `visionQuotaExhausted` | boolean | yes | Surfaced rather than hidden: "we could not look harder" and "we looked and found nothing" are different answers, and a client that cannot tell them apart shows the wrong message on both. |
| `visualMatches` | CreateBuyerIdentifyResponseVisualMatches[] | yes |  |
| `visualMatches.slug` | string | yes |  |
| `visualMatches.title` | string | yes |  |
| `visualMatches.priceCents` | number | yes |  |
| `visualMatches.imageUrl` | string | no |  |
| `visualMatches.score` | number | yes | Cosine similarity. Higher is closer. |
| `candidates` | CreateBuyerLockonConfirmResponseCandidates[] | yes | Retailer products whose PHOTO matches the buyer's, for an object that showed us no barcode and no tag — which is most objects. Returned as candidates rather than folded into `identifier` because a visual match is a resemblance, and `docs/IDENTIFIER-FIRST.md` permits that only where it is never asserted as an identity. Confirm one (`hud.confirm`) and re-run the comparison through `POST /v1/buyer/anywhere` with its identifier to get a price verdict that is actually about the item in their hand. |
| `candidates.identifierNs` | string | yes | Where it came from, so a confirmation can be validated. |
| `candidates.identifierValue` | string | yes |  |
| `candidates.title` | string | yes |  |
| `candidates.imageUrl` | string | no |  |
| `candidates.priceCents` | number | no |  |
| `candidates.storeName` | string | no |  |
| `verdict` | string | yes |  |
| `crossly` | object | no |  |
| `crossly.slug` | string | yes |  |
| `crossly.title` | string | yes |  |
| `crossly.priceCents` | number | yes |  |
| `crossly.currency` | string | yes |  |
| `crossly.condition` | string | no |  |
| `crossly.imageUrl` | string | no |  |
| `crossly.url` | string | yes |  |
| `offsite` | object | no |  |
| `offsite.storeId` | string | yes |  |
| `offsite.host` | string | yes | The retailer's hostname, e.g. `rei.com`. |
| `offsite.storeName` | string | yes |  |
| `offsite.title` | string | yes |  |
| `offsite.priceCents` | number | yes |  |
| `offsite.shippingCents` | number | no | Null = UNKNOWN, never free. |
| `offsite.currency` | string | yes |  |
| `offsite.condition` | string | no |  |
| `offsite.url` | string | yes |  |
| `offsite.imageUrl` | string | no |  |
| `offsite.buyerCashbackCents` | number | yes | What the buyer gets back, in cents, if they buy through us. Shown because a cashback figure the buyer cannot see is a figure they have no reason to believe. Derived from the store's rate, never stored per offer — rates change and a copied one goes stale silently. |
| `offsite.deliveredCents` | number | yes | Item + shipping when known; item alone otherwise. See `shippingUnknown`. |
| `offsite.shippingUnknown` | boolean | yes |  |
| `alternates` | CreateBuyerLockonConfirmResponseAlternates[] | yes |  |
| `alternates.storeId` | string | yes |  |
| `alternates.host` | string | yes | The retailer's hostname, e.g. `rei.com`. |
| `alternates.storeName` | string | yes |  |
| `alternates.title` | string | yes |  |
| `alternates.priceCents` | number | yes |  |
| `alternates.shippingCents` | number | no | Null = UNKNOWN, never free. |
| `alternates.currency` | string | yes |  |
| `alternates.condition` | string | no |  |
| `alternates.url` | string | yes |  |
| `alternates.imageUrl` | string | no |  |
| `alternates.buyerCashbackCents` | number | yes | What the buyer gets back, in cents, if they buy through us. Shown because a cashback figure the buyer cannot see is a figure they have no reason to believe. Derived from the store's rate, never stored per offer — rates change and a copied one goes stale silently. |
| `alternates.deliveredCents` | number | yes | Item + shipping when known; item alone otherwise. See `shippingUnknown`. |
| `alternates.shippingUnknown` | boolean | yes |  |
| `savingCents` | number | no |  |
| `shippingUnknown` | boolean | yes |  |
| `coupon` | object | no | A code worth trying at the recommended retailer, with the cashback already on `offsite.buyerCashbackCents`. `hud.coupon.measured` says whether the saving figure rests on real outcomes. Render the two differently: an unmeasured code is worth offering and its saving is not a number we have. |
| `coupon.code` | string | yes |  |
| `coupon.title` | string | no |  |
| `coupon.estimatedSavingCents` | number | no | Median MEASURED saving across recent successes, in cents. Null when the code has never been measured — shown as "code available" rather than as a number, because an invented figure is the one thing that turns a helpful overlay into a liar. |
| `coupon.minSpendCents` | number | no |  |
| `coupon.recentSuccesses` | number | yes | So a claim is checkable rather than asserted. |
| `coupon.recentAttempts` | number | yes |  |
| `hud` | object | yes |  |
| `hud.headline` | string | yes |  |
| `hud.subline` | string | no |  |
| `hud.facts` | CreateBuyerLockonConfirmResponseHudFacts[] | yes |  |
| `hud.facts.label` | string | yes |  |
| `hud.facts.value` | string | yes |  |
| `hud.facts.tone` | string | no | `good` is a saving or a strong signal; `warn` is a reason to hesitate. |
| `hud.action` | object | yes |  |
| `hud.action.kind` | string | yes |  |
| `hud.action.label` | string | yes |  |
| `hud.action.url` | string | no | Where a pinch goes. Null for `save` and `confirm`, which navigate nowhere. |
| `hud.tone` | string | yes | `win` earned a saving, `info` found something, `none` found nothing. |
| `hud.imageUrl` | string | no | Image for the lens card, when there is a match worth showing. |
| `hud.coupon` | object | no | A code to try at the retailer, when there is one worth trying. Separate from the fact chips because it is the one thing on this card the buyer has to CARRY somewhere — chips are read and forgotten, a code is copied. Null unless the recommendation is a retailer and a live code clears the offer's minimum spend. |
| `hud.coupon.code` | string | yes |  |
| `hud.coupon.savingLabel` | string | yes | "saves about $12" when measured, "code available" when not. Never a lie. |
| `hud.coupon.measured` | boolean | yes | True when `savingLabel` rests on real measured outcomes. |
| `hud.confirm` | object | no | The product a pinch would be confirming, when the action is `confirm`. Carried separately from the action because the client needs the IDENTIFIER to act on it — a confirm re-runs the price comparison against this identifier, and a label would only send it back through text search. Null for every other action, so a client cannot confirm something we never offered. |
| `hud.confirm.identifierNs` | string | yes | Where it came from, so a confirmation can be validated. |
| `hud.confirm.identifierValue` | string | yes |  |
| `hud.confirm.title` | string | yes |  |
| `hud.confirm.imageUrl` | string | no |  |
| `hud.confirm.priceCents` | number | no |  |
| `hud.confirm.storeName` | string | no |  |

```json
{
  "tier": "identifier",
  "confidence": 0,
  "identifier": {
    "ns": "gtin",
    "value": "string"
  },
  "visionLabel": "string",
  "visionQuotaExhausted": true,
  "visualMatches": [
    {
      "slug": "string",
      "title": "string",
      "priceCents": 0,
      "imageUrl": "string",
      "score": 0
    }
  ],
  "candidates": [
    {
      "identifierNs": "string",
      "identifierValue": "string",
      "title": "string",
      "imageUrl": "string",
      "priceCents": 0,
      "storeName": "string"
    }
  ],
  "verdict": "crossly_best",
  "crossly": {
    "slug": "string",
    "title": "string",
    "priceCents": 0,
    "currency": "string",
    "condition": "string",
    "imageUrl": "string",
    "url": "string"
  },
  "offsite": {
    "storeId": "string",
    "host": "string",
    "storeName": "string",
    "title": "string",
    "priceCents": 0,
    "shippingCents": 0,
    "currency": "string",
    "condition": "string",
    "url": "string",
    "imageUrl": "string",
    "buyerCashbackCents": 0,
    "deliveredCents": 0,
    "shippingUnknown": true
  },
  "alternates": [
    {
      "storeId": "string",
      "host": "string",
      "storeName": "string",
      "title": "string",
      "priceCents": 0,
      "shippingCents": 0,
      "currency": "string",
      "condition": "string",
      "url": "string",
      "imageUrl": "string",
      "buyerCashbackCents": 0,
      "deliveredCents": 0,
      "shippingUnknown": true
    }
  ],
  "savingCents": 0,
  "shippingUnknown": true,
  "coupon": {
    "code": "string",
    "title": "string",
    "estimatedSavingCents": 0,
    "minSpendCents": 0,
    "recentSuccesses": 0,
    "recentAttempts": 0
  },
  "hud": {
    "headline": "string",
    "subline": "string",
    "facts": [
      {
        "label": "string",
        "value": "string",
        "tone": "warn"
      }
    ],
    "action": {
      "kind": "none",
      "label": "string",
      "url": "string"
    },
    "tone": "none",
    "imageUrl": "string",
    "coupon": {
      "code": "string",
      "savingLabel": "string",
      "measured": true
    },
    "confirm": {
      "identifierNs": "string",
      "identifierValue": "string",
      "title": "string",
      "imageUrl": "string",
      "priceCents": 0,
      "storeName": "string"
    }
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
curl -X POST "https://crossly.net/api/v1/buyer/identify" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/identify', {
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
    "https://crossly.net/api/v1/buyer/identify",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/identify", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/identify');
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

uri = URI('https://crossly.net/api/v1/buyer/identify')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/identify"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Lock on to an object the buyer is holding.

**`POST https://crossly.net/api/v1/buyer/lockons`** — Lock on to an object the buyer is holding.

Open this when on-device tracking acquires an object, then post observations to it as the buyer turns the thing over. The answer improves as evidence arrives — the style code inside a shoe settles what the front of it could not.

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
curl -X POST "https://crossly.net/api/v1/buyer/lockons" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/lockons', {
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
    "https://crossly.net/api/v1/buyer/lockons",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/lockons", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/lockons');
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

uri = URI('https://crossly.net/api/v1/buyer/lockons')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/lockons"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Add what this frame revealed, and get the current best answer.

**`POST https://crossly.net/api/v1/buyer/lockons/{id}/observe`** — Add what this frame revealed, and get the current best answer.

Send only what you LEARNED: a decoded barcode, newly-read OCR text, or a frame when neither settled it. Do not post every frame — tracking and decoding happen on-device for free, and this endpoint is for evidence, not video. Evidence is RANKED (confirmed > barcode > ocr > visual), so a late weak reading can never overwrite a strong early one. When text evidence finds several products, `candidates` comes back for the buyer to pick from — a vision label is words, and only a human confirmation turns it into an identity we will price against.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `lockonId` | string | yes |  |
| `status` | string | yes |  |
| `identifier` | object | no |  |
| `identifier.ns` | string | yes |  |
| `identifier.value` | string | yes |  |
| `identitySource` | string | no | How we know. `confirmed` means a human picked it. |
| `candidates` | CreateBuyerLockonConfirmResponseCandidates[] | yes | Present when we could not settle it alone. Show them; a pinch on one is the cheapest, strongest disambiguation available. |
| `candidates.identifierNs` | string | yes | Where it came from, so a confirmation can be validated. |
| `candidates.identifierValue` | string | yes |  |
| `candidates.title` | string | yes |  |
| `candidates.imageUrl` | string | no |  |
| `candidates.priceCents` | number | no |  |
| `candidates.storeName` | string | no |  |
| `observationCount` | number | yes |  |
| `visionCalls` | number | yes |  |
| `visionQuotaExhausted` | boolean | yes |  |
| `verdict` | string | yes |  |
| `crossly` | object | no |  |
| `crossly.slug` | string | yes |  |
| `crossly.title` | string | yes |  |
| `crossly.priceCents` | number | yes |  |
| `crossly.currency` | string | yes |  |
| `crossly.condition` | string | no |  |
| `crossly.imageUrl` | string | no |  |
| `crossly.url` | string | yes |  |
| `offsite` | object | no |  |
| `offsite.storeId` | string | yes |  |
| `offsite.host` | string | yes | The retailer's hostname, e.g. `rei.com`. |
| `offsite.storeName` | string | yes |  |
| `offsite.title` | string | yes |  |
| `offsite.priceCents` | number | yes |  |
| `offsite.shippingCents` | number | no | Null = UNKNOWN, never free. |
| `offsite.currency` | string | yes |  |
| `offsite.condition` | string | no |  |
| `offsite.url` | string | yes |  |
| `offsite.imageUrl` | string | no |  |
| `offsite.buyerCashbackCents` | number | yes | What the buyer gets back, in cents, if they buy through us. Shown because a cashback figure the buyer cannot see is a figure they have no reason to believe. Derived from the store's rate, never stored per offer — rates change and a copied one goes stale silently. |
| `offsite.deliveredCents` | number | yes | Item + shipping when known; item alone otherwise. See `shippingUnknown`. |
| `offsite.shippingUnknown` | boolean | yes |  |
| `alternates` | CreateBuyerLockonConfirmResponseAlternates[] | yes |  |
| `alternates.storeId` | string | yes |  |
| `alternates.host` | string | yes | The retailer's hostname, e.g. `rei.com`. |
| `alternates.storeName` | string | yes |  |
| `alternates.title` | string | yes |  |
| `alternates.priceCents` | number | yes |  |
| `alternates.shippingCents` | number | no | Null = UNKNOWN, never free. |
| `alternates.currency` | string | yes |  |
| `alternates.condition` | string | no |  |
| `alternates.url` | string | yes |  |
| `alternates.imageUrl` | string | no |  |
| `alternates.buyerCashbackCents` | number | yes | What the buyer gets back, in cents, if they buy through us. Shown because a cashback figure the buyer cannot see is a figure they have no reason to believe. Derived from the store's rate, never stored per offer — rates change and a copied one goes stale silently. |
| `alternates.deliveredCents` | number | yes | Item + shipping when known; item alone otherwise. See `shippingUnknown`. |
| `alternates.shippingUnknown` | boolean | yes |  |
| `savingCents` | number | no |  |
| `shippingUnknown` | boolean | yes |  |
| `coupon` | object | no | A code worth trying at the recommended retailer, with the cashback already on `offsite.buyerCashbackCents`. `hud.coupon.measured` says whether the saving figure rests on real outcomes. Render the two differently: an unmeasured code is worth offering and its saving is not a number we have. |
| `coupon.code` | string | yes |  |
| `coupon.title` | string | no |  |
| `coupon.estimatedSavingCents` | number | no | Median MEASURED saving across recent successes, in cents. Null when the code has never been measured — shown as "code available" rather than as a number, because an invented figure is the one thing that turns a helpful overlay into a liar. |
| `coupon.minSpendCents` | number | no |  |
| `coupon.recentSuccesses` | number | yes | So a claim is checkable rather than asserted. |
| `coupon.recentAttempts` | number | yes |  |
| `hud` | object | yes |  |
| `hud.headline` | string | yes |  |
| `hud.subline` | string | no |  |
| `hud.facts` | CreateBuyerLockonConfirmResponseHudFacts[] | yes |  |
| `hud.facts.label` | string | yes |  |
| `hud.facts.value` | string | yes |  |
| `hud.facts.tone` | string | no | `good` is a saving or a strong signal; `warn` is a reason to hesitate. |
| `hud.action` | object | yes |  |
| `hud.action.kind` | string | yes |  |
| `hud.action.label` | string | yes |  |
| `hud.action.url` | string | no | Where a pinch goes. Null for `save` and `confirm`, which navigate nowhere. |
| `hud.tone` | string | yes | `win` earned a saving, `info` found something, `none` found nothing. |
| `hud.imageUrl` | string | no | Image for the lens card, when there is a match worth showing. |
| `hud.coupon` | object | no | A code to try at the retailer, when there is one worth trying. Separate from the fact chips because it is the one thing on this card the buyer has to CARRY somewhere — chips are read and forgotten, a code is copied. Null unless the recommendation is a retailer and a live code clears the offer's minimum spend. |
| `hud.coupon.code` | string | yes |  |
| `hud.coupon.savingLabel` | string | yes | "saves about $12" when measured, "code available" when not. Never a lie. |
| `hud.coupon.measured` | boolean | yes | True when `savingLabel` rests on real measured outcomes. |
| `hud.confirm` | object | no | The product a pinch would be confirming, when the action is `confirm`. Carried separately from the action because the client needs the IDENTIFIER to act on it — a confirm re-runs the price comparison against this identifier, and a label would only send it back through text search. Null for every other action, so a client cannot confirm something we never offered. |
| `hud.confirm.identifierNs` | string | yes | Where it came from, so a confirmation can be validated. |
| `hud.confirm.identifierValue` | string | yes |  |
| `hud.confirm.title` | string | yes |  |
| `hud.confirm.imageUrl` | string | no |  |
| `hud.confirm.priceCents` | number | no |  |
| `hud.confirm.storeName` | string | no |  |

```json
{
  "lockonId": "string",
  "status": "string",
  "identifier": {
    "ns": "gtin",
    "value": "string"
  },
  "identitySource": "confirmed",
  "candidates": [
    {
      "identifierNs": "string",
      "identifierValue": "string",
      "title": "string",
      "imageUrl": "string",
      "priceCents": 0,
      "storeName": "string"
    }
  ],
  "observationCount": 0,
  "visionCalls": 0,
  "visionQuotaExhausted": true,
  "verdict": "crossly_best",
  "crossly": {
    "slug": "string",
    "title": "string",
    "priceCents": 0,
    "currency": "string",
    "condition": "string",
    "imageUrl": "string",
    "url": "string"
  },
  "offsite": {
    "storeId": "string",
    "host": "string",
    "storeName": "string",
    "title": "string",
    "priceCents": 0,
    "shippingCents": 0,
    "currency": "string",
    "condition": "string",
    "url": "string",
    "imageUrl": "string",
    "buyerCashbackCents": 0,
    "deliveredCents": 0,
    "shippingUnknown": true
  },
  "alternates": [
    {
      "storeId": "string",
      "host": "string",
      "storeName": "string",
      "title": "string",
      "priceCents": 0,
      "shippingCents": 0,
      "currency": "string",
      "condition": "string",
      "url": "string",
      "imageUrl": "string",
      "buyerCashbackCents": 0,
      "deliveredCents": 0,
      "shippingUnknown": true
    }
  ],
  "savingCents": 0,
  "shippingUnknown": true,
  "coupon": {
    "code": "string",
    "title": "string",
    "estimatedSavingCents": 0,
    "minSpendCents": 0,
    "recentSuccesses": 0,
    "recentAttempts": 0
  },
  "hud": {
    "headline": "string",
    "subline": "string",
    "facts": [
      {
        "label": "string",
        "value": "string",
        "tone": "warn"
      }
    ],
    "action": {
      "kind": "none",
      "label": "string",
      "url": "string"
    },
    "tone": "none",
    "imageUrl": "string",
    "coupon": {
      "code": "string",
      "savingLabel": "string",
      "measured": true
    },
    "confirm": {
      "identifierNs": "string",
      "identifierValue": "string",
      "title": "string",
      "imageUrl": "string",
      "priceCents": 0,
      "storeName": "string"
    }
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
curl -X POST "https://crossly.net/api/v1/buyer/lockons/{id}/observe" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/lockons/{id}/observe', {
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
    "https://crossly.net/api/v1/buyer/lockons/{id}/observe",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/lockons/{id}/observe", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/lockons/{id}/observe');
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

uri = URI('https://crossly.net/api/v1/buyer/lockons/{id}/observe')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/lockons/{id}/observe"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## The buyer picked one of the candidates.

**`POST https://crossly.net/api/v1/buyer/lockons/{id}/confirm`** — The buyer picked one of the candidates.

Promotes a text match to a CONFIRMED identity — the strongest evidence in the system, because a person holding the object said yes. Validated against the candidates we actually offered, so it cannot be claimed about an arbitrary product.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/buyer/lockons/{id}/observe`.

```json
{
  "lockonId": "string",
  "status": "string",
  "identifier": {
    "ns": "gtin",
    "value": "string"
  },
  "identitySource": "confirmed",
  "candidates": [
    {
      "identifierNs": "string",
      "identifierValue": "string",
      "title": "string",
      "imageUrl": "string",
      "priceCents": 0,
      "storeName": "string"
    }
  ],
  "observationCount": 0,
  "visionCalls": 0,
  "visionQuotaExhausted": true,
  "verdict": "crossly_best",
  "crossly": {
    "slug": "string",
    "title": "string",
    "priceCents": 0,
    "currency": "string",
    "condition": "string",
    "imageUrl": "string",
    "url": "string"
  },
  "offsite": {
    "storeId": "string",
    "host": "string",
    "storeName": "string",
    "title": "string",
    "priceCents": 0,
    "shippingCents": 0,
    "currency": "string",
    "condition": "string",
    "url": "string",
    "imageUrl": "string",
    "buyerCashbackCents": 0,
    "deliveredCents": 0,
    "shippingUnknown": true
  },
  "alternates": [
    {
      "storeId": "string",
      "host": "string",
      "storeName": "string",
      "title": "string",
      "priceCents": 0,
      "shippingCents": 0,
      "currency": "string",
      "condition": "string",
      "url": "string",
      "imageUrl": "string",
      "buyerCashbackCents": 0,
      "deliveredCents": 0,
      "shippingUnknown": true
    }
  ],
  "savingCents": 0,
  "shippingUnknown": true,
  "coupon": {
    "code": "string",
    "title": "string",
    "estimatedSavingCents": 0,
    "minSpendCents": 0,
    "recentSuccesses": 0,
    "recentAttempts": 0
  },
  "hud": {
    "headline": "string",
    "subline": "string",
    "facts": [
      {
        "label": "string",
        "value": "string",
        "tone": "warn"
      }
    ],
    "action": {
      "kind": "none",
      "label": "string",
      "url": "string"
    },
    "tone": "none",
    "imageUrl": "string",
    "coupon": {
      "code": "string",
      "savingLabel": "string",
      "measured": true
    },
    "confirm": {
      "identifierNs": "string",
      "identifierValue": "string",
      "title": "string",
      "imageUrl": "string",
      "priceCents": 0,
      "storeName": "string"
    }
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
curl -X POST "https://crossly.net/api/v1/buyer/lockons/{id}/confirm" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/lockons/{id}/confirm', {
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
    "https://crossly.net/api/v1/buyer/lockons/{id}/confirm",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/lockons/{id}/confirm", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/lockons/{id}/confirm');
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

uri = URI('https://crossly.net/api/v1/buyer/lockons/{id}/confirm')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/lockons/{id}/confirm"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-buyer-catalog](https://crossly.net/shop/docs/ref-buyer-catalog). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
