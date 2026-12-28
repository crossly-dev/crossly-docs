<!-- Synced from https://crossly.net/docs/ref-getvaultmarkethallloan.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your Hall of Grails desk: this week's exhibition, the rules (maxLive loans, shownPerHolder per exhibition, repPoints per exhibition shown), reputation (exhibitions finished), your loans (status active, ending or ended; onShowNow, showingUntil, exhibitions, the next exhibition it fits, the Lent to the Hall badge) and the vault units you could lend (canLend, or the blocker in words, and the next exhibition each fits). Display only.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarkethallloan](https://crossly.net/docs/ref-getvaultmarkethallloan)**, the always-current version.

## Your Hall of Grails desk: this week's exhibition, the rules (maxLive loans, shownPerHolder per exhibition, repPoints per exhibition shown), reputation (exhibitions finished), your loans (status active, ending or ended; onShowNow, showingUntil, exhibitions, the next exhibition it fits, the Lent to the Hall badge) and the vault units you could lend (canLend, or the blocker in words, and the next exhibition each fits). Display only.

**`GET https://crossly.net/api/v1/vault-markets/hall/loans`** — Your Hall of Grails desk: this week's exhibition, the rules (maxLive loans, shownPerHolder per exhibition, repPoints per exhibition shown), reputation (exhibitions finished), your loans (status active, ending or ended; onShowNow, showingUntil, exhibitions, the next exhibition it fits, the Lent to the Hall badge) and the vault units you could lend (canLend, or the blocker in words, and the next exhibition each fits). Display only.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `exhibition` | object | yes |  |
| `exhibition.key` | string | yes |  |
| `exhibition.title` | string | yes |  |
| `exhibition.categorySlug` | string | yes |  |
| `exhibition.endsAt` | string | yes |  |
| `exhibition.next` | string | yes |  |
| `rules` | object | yes |  |
| `rules.maxLive` | number | yes |  |
| `rules.shownPerHolder` | number | yes |  |
| `rules.repPoints` | number | yes |  |
| `rules.text` | string | yes |  |
| `reputation` | object | yes |  |
| `reputation.exhibitionsFinished` | number | yes |  |
| `reputation.pointsEach` | number | yes |  |
| `loans` | GetVaultMarketHallLoanResponseLoans[] | yes |  |
| `loans.id` | string | yes |  |
| `loans.vaultItemId` | string | yes |  |
| `loans.skuId` | string | yes |  |
| `loans.name` | string | yes |  |
| `loans.imageUrl` | string | no |  |
| `loans.grade` | string | no |  |
| `loans.credit` | string | yes | One of: `name` \| `anonymous`. |
| `loans.status` | string | yes | One of: `active` \| `ended` \| `ending`. |
| `loans.endedReason` | string | no | One of: `opted_out` \| `unit_left`. |
| `loans.since` | string | yes |  |
| `loans.endedAt` | string | no |  |
| `loans.onShowNow` | boolean | yes |  |
| `loans.showingUntil` | string | no |  |
| `loans.exhibitions` | number | yes |  |
| `loans.next` | object | yes |  |
| `loans.next.week` | number | yes |  |
| `loans.next.key` | string | yes |  |
| `loans.next.title` | string | yes |  |
| `loans.next.startsAt` | string | yes |  |
| `loans.next.endsAt` | string | yes |  |
| `loans.next.current` | boolean | yes | This week's exhibition. |
| `loans.badge` | object | no |  |
| `loans.badge.label` | string | yes |  |
| `loans.badge.detail` | string | yes | One plain sentence under the badge. |
| `loans.badge.onShowNow` | boolean | yes |  |
| `loans.badge.exhibitions` | number | yes |  |
| `eligible` | GetVaultMarketHallLoanResponseEligible[] | yes |  |
| `eligible.vaultItemId` | string | yes |  |
| `eligible.skuId` | string | yes |  |
| `eligible.name` | string | yes |  |
| `eligible.imageUrl` | string | no |  |
| `eligible.grade` | string | no |  |
| `eligible.canLend` | boolean | yes |  |
| `eligible.blocker` | string | no |  |
| `eligible.next` | object | yes |  |
| `eligible.next.week` | number | yes |  |
| `eligible.next.key` | string | yes |  |
| `eligible.next.title` | string | yes |  |
| `eligible.next.startsAt` | string | yes |  |
| `eligible.next.endsAt` | string | yes |  |
| `eligible.next.current` | boolean | yes | This week's exhibition. |

```json
{
  "exhibition": {
    "key": "string",
    "title": "string",
    "categorySlug": "string",
    "endsAt": "string",
    "next": "string"
  },
  "rules": {
    "maxLive": 0,
    "shownPerHolder": 0,
    "repPoints": 0,
    "text": "string"
  },
  "reputation": {
    "exhibitionsFinished": 0,
    "pointsEach": 0
  },
  "loans": [
    {
      "id": "string",
      "vaultItemId": "string",
      "skuId": "string",
      "name": "string",
      "imageUrl": "string",
      "grade": "string",
      "credit": "name",
      "status": "active",
      "endedReason": "opted_out",
      "since": "string",
      "endedAt": "string",
      "onShowNow": true,
      "showingUntil": "string",
      "exhibitions": 0,
      "next": {
        "week": 0,
        "key": "string",
        "title": "string",
        "startsAt": "string",
        "endsAt": "string",
        "current": true
      },
      "badge": {
        "label": "string",
        "detail": "string",
        "onShowNow": true,
        "exhibitions": 0
      }
    }
  ],
  "eligible": [
    {
      "vaultItemId": "string",
      "skuId": "string",
      "name": "string",
      "imageUrl": "string",
      "grade": "string",
      "canLend": true,
      "blocker": "string",
      "next": {
        "week": 0,
        "key": "string",
        "title": "string",
        "startsAt": "string",
        "endsAt": "string",
        "current": true
      }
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
curl -X GET "https://crossly.net/api/v1/vault-markets/hall/loans" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/hall/loans', {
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
    "https://crossly.net/api/v1/vault-markets/hall/loans",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/hall/loans", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/hall/loans');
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

uri = URI('https://crossly.net/api/v1/vault-markets/hall/loans')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/hall/loans"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarkethallloan](https://crossly.net/docs/ref-getvaultmarkethallloan). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
