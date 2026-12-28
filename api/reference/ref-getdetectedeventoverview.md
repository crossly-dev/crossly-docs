<!-- Synced from https://crossly.net/docs/ref-getdetectedeventoverview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What Crossly does today in each situation for the store, computed from the store's real rules the way the engine decides: per situation its topic, title, the outcome in words, the rule ref that decides it, whether it differs from the recommended default, and narrower rules (one marketplace, account or app) that decide it differently there. Also the headline situations per topic, the starting point (hands_on / balanced / hands_off / custom), how many rules are your own and how many events wait for you. The store is X-Storefront-Id (omitted: the default store).

> Read this page on crossly.net: **[crossly.net/docs/ref-getdetectedeventoverview](https://crossly.net/docs/ref-getdetectedeventoverview)**, the always-current version.

## What Crossly does today in each situation for the store, computed from the store's real rules the way the engine decides: per situation its topic, title, the outcome in words, the rule ref that decides it, whether it differs from the recommended default, and narrower rules (one marketplace, account or app) that decide it differently there. Also the headline situations per topic, the starting point (hands_on / balanced / hands_off / custom), how many rules are your own and how many events wait for you. The store is X-Storefront-Id (omitted: the default store).

**`GET https://crossly.net/api/v1/detected-events/overview`** — What Crossly does today in each situation for the store, computed from the store's real rules the way the engine decides: per situation its topic, title, the outcome in words, the rule ref that decides it, whether it differs from the recommended default, and narrower rules (one marketplace, account or app) that decide it differently there. Also the headline situations per topic, the starting point (hands_on / balanced / hands_off / custom), how many rules are your own and how many events wait for you. The store is X-Storefront-Id (omitted: the default store).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.situations` | GetDetectedEventOverviewResponseDataSituations[] | yes |  |
| `data.situations.key` | string | yes |  |
| `data.situations.topic` | string | yes | One of: `sales` \| `listings` \| `orders` \| `account` \| `buyers`. |
| `data.situations.title` | string | yes |  |
| `data.situations.common` | boolean | yes | A headline row of its Overview card. |
| `data.situations.readOnly` | boolean | yes |  |
| `data.situations.sentence` | string | yes | What happens, in words (the deciding rule's actions). |
| `data.situations.ruleRef` | string | yes | The rule page this row opens (stored id, or default.<key>). |
| `data.situations.changed` | boolean | yes | The deciding rule is not the shipped default (a seller rule, or an edited copy). |
| `data.situations.overrides` | object[] | yes | Narrower rules (one marketplace / account / app / tag / item) that decide this situation there. |
| `data.headlines` | object | yes | Headline keys per topic card, in order. |
| `data.headlines.sales` | string[] | yes |  |
| `data.headlines.listings` | string[] | yes |  |
| `data.headlines.orders` | string[] | yes |  |
| `data.headlines.account` | string[] | yes |  |
| `data.headlines.buyers` | string[] | yes |  |
| `data.startingPoint` | string | yes | One of: `custom` \| `hands_on` \| `balanced` \| `hands_off`. |
| `data.ownRules` | number | yes | The store's own (non-default) rules. |
| `data.needsYou` | number | yes | Events waiting on the seller (asked, not answered). |
| `data.tuned` | number | yes | Defaults Crossly re-tuned in the last default upgrade (30 days; the Overview's "We tuned N defaults" line). |

```json
{
  "data": {
    "situations": [
      {
        "key": "string",
        "topic": "sales",
        "title": "string",
        "common": true,
        "readOnly": true,
        "sentence": "string",
        "ruleRef": "string",
        "changed": true,
        "overrides": [
          {}
        ]
      }
    ],
    "headlines": {
      "sales": [
        "string"
      ],
      "listings": [
        "string"
      ],
      "orders": [
        "string"
      ],
      "account": [
        "string"
      ],
      "buyers": [
        "string"
      ]
    },
    "startingPoint": "custom",
    "ownRules": 0,
    "needsYou": 0,
    "tuned": 0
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
curl -X GET "https://crossly.net/api/v1/detected-events/overview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/overview', {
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
    "https://crossly.net/api/v1/detected-events/overview",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/detected-events/overview", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/overview');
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

uri = URI('https://crossly.net/api/v1/detected-events/overview')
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/overview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getdetectedeventoverview](https://crossly.net/docs/ref-getdetectedeventoverview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
