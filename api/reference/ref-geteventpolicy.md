<!-- Synced from https://crossly.net/docs/ref-geteventpolicy.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What Crossly does with each detected marketplace event (sale, listing ended, offer, cancellation, label, shipped, delivered, refund, return, payout, message), per who owns the item (crossly, imported, app_managed, other_tool, untracked). Each matrix cell lists the allowed actions and the effective one, with the scope it comes from (app > platform > global > default). Pass platform (or appId) to see the matrix as that platform's (or app's) items see it. Also returns the rules, platforms and connected apps.

> Read this page on crossly.net: **[crossly.net/docs/ref-geteventpolicy](https://crossly.net/docs/ref-geteventpolicy)**, the always-current version.

## What Crossly does with each detected marketplace event (sale, listing ended, offer, cancellation, label, shipped, delivered, refund, return, payout, message), per who owns the item (crossly, imported, app_managed, other_tool, untracked). Each matrix cell lists the allowed actions and the effective one, with the scope it comes from (app > platform > global > default). Pass platform (or appId) to see the matrix as that platform's (or app's) items see it. Also returns the rules, platforms and connected apps.

**`GET https://crossly.net/api/v1/event-policies`** — What Crossly does with each detected marketplace event (sale, listing ended, offer, cancellation, label, shipped, delivered, refund, return, payout, message), per who owns the item (crossly, imported, app_managed, other_tool, untracked). Each matrix cell lists the allowed actions and the effective one, with the scope it comes from (app > platform > global > default). Pass platform (or appId) to see the matrix as that platform's (or app's) items see it. Also returns the rules, platforms and connected apps.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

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
| `data.matrix.event` | string | yes | One of: `message` \| `sale` \| `refunded` \| `offer` \| `order_cancelled` \| `return_opened` \| `label_ready` \| `shipped` \| `delivered` \| `payout_sent` \| `listing_ended`. |
| `data.matrix.ownership` | string | yes | One of: `imported` \| `crossly` \| `other_tool` \| `app_managed` \| `untracked`. |
| `data.matrix.allowed` | GetEventPolicyResponseDataMatrixAllowedItem[] | yes |  |
| `data.matrix.effective` | object | yes |  |
| `data.rules` | GetEventPolicyResponseDataRules[] | yes |  |
| `data.rules.id` | string | yes |  |
| `data.rules.scope` | string | yes | One of: `platform` \| `app` \| `global`. |
| `data.rules.scopeValue` | string | no | Platform id (scope `platform`) or OAuth app id (scope `app`); null for `global`. |
| `data.rules.event` | string | yes | One of: `message` \| `sale` \| `refunded` \| `offer` \| `order_cancelled` \| `return_opened` \| `label_ready` \| `shipped` \| `delivered` \| `payout_sent` \| `listing_ended`. |
| `data.rules.ownership` | string | yes | One of: `imported` \| `crossly` \| `other_tool` \| `app_managed` \| `untracked`. |
| `data.rules.action` | string | yes | One of: `ignore` \| `record` \| `notify` \| `review` \| `mark_ended` \| `import` \| `record_and_delist` \| `import_and_record` \| `mark_ended_and_delist` \| `apply` \| `apply_and_restock`. |
| `data.rules.updatedAt` | string | yes |  |
| `data.platforms` | GetEventPolicyResponseDataPlatforms[] | yes |  |
| `data.platforms.id` | string | yes |  |
| `data.platforms.name` | string | yes |  |
| `data.platforms.kind` | string | yes | One of: `cookie` \| `api` \| `crossly`. |
| `data.platforms.canImportSingle` | boolean | yes |  |
| `data.apps` | ListIntegrationQuickbookTaxCodesItem[] | yes |  |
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
        "kind": "cookie",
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

---

<sub>Source: [https://crossly.net/docs/ref-geteventpolicy](https://crossly.net/docs/ref-geteventpolicy). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
