<!-- Synced from https://crossly.net/docs/ref-listwebhooktypes.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# List webhook types (json, slack, discord, teams, telegram, google_chat, mattermost, basecamp, zapier) with their fields and hosts.

> Read this page on crossly.net: **[crossly.net/docs/ref-listwebhooktypes](https://crossly.net/docs/ref-listwebhooktypes)**, the always-current version.

## List webhook types (json, slack, discord, teams, telegram, google_chat, mattermost, basecamp, zapier) with their fields and hosts.

**`GET https://crossly.net/api/v1/webhooks/types`** — List webhook types (json, slack, discord, teams, telegram, google_chat, mattermost, basecamp, zapier) with their fields and hosts.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWebhookTypesItem[] | yes | The rows. |
| `data.id` | string | yes | One of: `json` \| `teams` \| `telegram` \| `discord` \| `slack` \| `google_chat` \| `mattermost` \| `basecamp` \| `zapier`. |
| `data.label` | string | yes |  |
| `data.blurb` | string | yes |  |
| `data.signs` | boolean | yes | Signed with Crossly-Signature (HMAC SHA-256). Chat types are not: their URL is the secret. |
| `data.body` | string | yes | 'event' = the raw JSON envelope; 'message' = a chat message built from a title + text. One of: `message` \| `event`. |
| `data.hosts` | string[] | no | The host a pasted URL must be on (null = any https URL, private networks refused by the delivery guard). |
| `data.pathPattern` | string | no | The URL path a pasted address must match, as a RegExp source (kept a string so the meta serializes). |
| `data.urlError` | string | no | What to tell the seller when the address is not of this type (default: names the hosts). |
| `data.fields` | ListWebhookTypesItemFields[] | yes |  |
| `data.fields.key` | string | yes | One of: `url` \| `username` \| `channel` \| `chatId` \| `botToken`. |
| `data.fields.label` | string | yes |  |
| `data.fields.secret` | boolean | no | Stored encrypted (destination_secret_enc) and never echoed back. |
| `data.fields.required` | boolean | yes |  |
| `data.fields.placeholder` | string | no |  |
| `data.fields.hint` | string | no | One line under the field: where to find the value. |
| `data.helpUrl` | string | no |  |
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
      "id": "json",
      "label": "string",
      "blurb": "string",
      "signs": true,
      "body": "message",
      "hosts": [
        "string"
      ],
      "pathPattern": "string",
      "urlError": "string",
      "fields": [
        {
          "key": "url",
          "label": "string",
          "secret": true,
          "required": true,
          "placeholder": "string",
          "hint": "string"
        }
      ],
      "helpUrl": "string"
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
curl -X GET "https://crossly.net/api/v1/webhooks/types" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/webhooks/types', {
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
    "https://crossly.net/api/v1/webhooks/types",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/webhooks/types", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/webhooks/types');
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

uri = URI('https://crossly.net/api/v1/webhooks/types')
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
    .uri(URI.create("https://crossly.net/api/v1/webhooks/types"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listwebhooktypes](https://crossly.net/docs/ref-listwebhooktypes). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
