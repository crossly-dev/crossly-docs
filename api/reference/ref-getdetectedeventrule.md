<!-- Synced from https://crossly.net/docs/ref-getdetectedeventrule.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One detection rule by its ref: a stored rule's id, or default.<key> for a situation (the store's effective rule for it: your edit when there is one, else the shipped default). Returns the rule, the situation it decides (topic, title, why it is the default), the choice cards offered for that situation (each a complete rule body, the recommended one first) and which card the rule is (custom when none). A retired key (order.notify, account) opens the key it was split into. 404 when the ref names nothing.

> Read this page on crossly.net: **[crossly.net/docs/ref-getdetectedeventrule](https://crossly.net/docs/ref-getdetectedeventrule)**, the always-current version.

## One detection rule by its ref: a stored rule's id, or default.<key> for a situation (the store's effective rule for it: your edit when there is one, else the shipped default). Returns the rule, the situation it decides (topic, title, why it is the default), the choice cards offered for that situation (each a complete rule body, the recommended one first) and which card the rule is (custom when none). A retired key (order.notify, account) opens the key it was split into. 404 when the ref names nothing.

**`GET https://crossly.net/api/v1/detected-events/rules/{ref}`** — One detection rule by its ref: a stored rule's id, or default.<key> for a situation (the store's effective rule for it: your edit when there is one, else the shipped default). Returns the rule, the situation it decides (topic, title, why it is the default), the choice cards offered for that situation (each a complete rule body, the recommended one first) and which card the rule is (custom when none). A retired key (order.notify, account) opens the key it was split into. 404 when the ref names nothing.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `ref` | path | string | yes | A stored rule id (uuid), or default.<key> for a situation default (default:<key> also works). |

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
| `data.rule.target` | object | no |  |
| `data.rule.candidatePool` | object | no |  |
| `data.rule.source` | string | no | One of: `default` \| `legacy` \| `seller`. |
| `data.rule.defaultKey` | string | no | Default rules: the default this rule restores on "reset". |
| `data.rule.meta` | object | no | Client-owned passthrough (the grid's `meta.grid` split state); stored with the rule, ignored by the resolver. |
| `data.ref` | string | yes |  |
| `data.situation` | object | no | The situation the rule decides (its default key, else the first one it covers); null for none. |
| `data.situation.key` | string | yes |  |
| `data.situation.topic` | string | yes |  |
| `data.situation.topicLabel` | string | yes |  |
| `data.situation.title` | string | yes |  |
| `data.situation.common` | boolean | yes |  |
| `data.situation.readOnly` | boolean | yes |  |
| `data.situation.why` | string | no |  |
| `data.situation.ruleRef` | string | yes |  |
| `data.situation.choices` | GetDetectedEventRuleResponseDataSituationChoices[] | yes |  |
| `data.choice` | string | yes | The choice card the rule's body is, 'custom' when none (or the rule has no situation). |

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
        ],
        "storefronts": [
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
      "target": {
        "pick": "string",
        "margin": 0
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
    "ref": "string",
    "situation": {
      "key": "string",
      "topic": "string",
      "topicLabel": "string",
      "title": "string",
      "common": true,
      "readOnly": true,
      "why": "string",
      "ruleRef": "string",
      "choices": [
        {
          "id": "string",
          "label": "string",
          "description": "string",
          "recommended": true,
          "body": {}
        }
      ]
    },
    "choice": "string"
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
curl -X GET "https://crossly.net/api/v1/detected-events/rules/{ref}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/detected-events/rules/{ref}', {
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
    "https://crossly.net/api/v1/detected-events/rules/{ref}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/detected-events/rules/{ref}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/detected-events/rules/{ref}');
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

uri = URI('https://crossly.net/api/v1/detected-events/rules/{ref}')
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
    .uri(URI.create("https://crossly.net/api/v1/detected-events/rules/{ref}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getdetectedeventrule](https://crossly.net/docs/ref-getdetectedeventrule). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
